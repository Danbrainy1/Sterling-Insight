import React, { useEffect, useRef } from "react";

interface Neural3DCanvasProps {
  className?: string;
  interactive?: boolean;
}

interface Node3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  color: string;
  pulseSpeed: number;
  pulsePhase: number;
}

export const Neural3DCanvas: React.FC<Neural3DCanvasProps> = ({
  className = "",
  interactive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; targetX: number; targetY: number }>({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || 400;
    };

    window.addEventListener("resize", handleResize);

    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const nodeCount = isMobile ? 35 : isReducedMotion ? 25 : 75;

    const nodes: Node3D[] = [];
    const focalLength = 300;
    const colors = ["#0047AB", "#0066FF", "#38BDF8", "#B8BEC7", "#FFFFFF"];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: (Math.random() - 0.5) * width * 1.2,
        y: (Math.random() - 0.5) * height * 1.2,
        z: Math.random() * 400 + 50,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        vz: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2.5 + 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        pulseSpeed: Math.random() * 0.03 + 0.01,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left - width / 2;
      const my = e.clientY - rect.top - height / 2;
      mouseRef.current.targetX = mx;
      mouseRef.current.targetY = my;
    };

    if (interactive) {
      window.addEventListener("mousemove", handleMouseMove);
    }

    let angleY = 0;
    let angleX = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse damping
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      angleY = (mouseRef.current.x / width) * 0.3;
      angleX = -(mouseRef.current.y / height) * 0.3;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const projectedNodes: { px: number; py: number; pz: number; node: Node3D; size: number }[] = [];

      // Update positions & 3D rotation projection
      nodes.forEach((node) => {
        if (!isReducedMotion) {
          node.x += node.vx;
          node.y += node.vy;
          node.z += node.vz;
          node.pulsePhase += node.pulseSpeed;

          // Boundary bouncing
          const maxDist = width * 0.7;
          if (Math.abs(node.x) > maxDist) node.vx *= -1;
          if (Math.abs(node.y) > height * 0.7) node.vy *= -1;
          if (node.z < 20 || node.z > 500) node.vz *= -1;
        }

        // Apply 3D rotation
        let x1 = node.x * cosY - node.z * sinY;
        let z1 = node.z * cosY + node.x * sinY;

        let y1 = node.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + node.y * sinX;

        const scale = focalLength / (focalLength + z2);
        const px = width / 2 + x1 * scale;
        const py = height / 2 + y1 * scale;
        const size = Math.max(0.5, node.radius * scale);

        projectedNodes.push({ px, py, pz: z2, node, size });
      });

      // Sort by Z for proper depth rendering
      projectedNodes.sort((a, b) => b.pz - a.pz);

      // Draw neural synapsis connections
      const maxConnDist = isMobile ? 80 : 130;
      ctx.lineWidth = 0.75;

      for (let i = 0; i < projectedNodes.length; i++) {
        for (let j = i + 1; j < projectedNodes.length; j++) {
          const p1 = projectedNodes[i];
          const p2 = projectedNodes[j];
          const dx = p1.px - p2.px;
          const dy = p1.py - p2.py;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxConnDist) {
            const alpha = (1 - dist / maxConnDist) * 0.35 * Math.min(1, 300 / (p1.pz + 50));
            ctx.beginPath();
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            
            // Gradient connection line
            const grad = ctx.createLinearGradient(p1.px, p1.py, p2.px, p2.py);
            grad.addColorStop(0, `rgba(0, 71, 171, ${alpha})`);
            grad.addColorStop(0.5, `rgba(56, 189, 248, ${alpha * 1.2})`);
            grad.addColorStop(1, `rgba(184, 190, 199, ${alpha})`);
            
            ctx.strokeStyle = grad;
            ctx.stroke();
          }
        }
      }

      // Draw nodes and glowing halos
      projectedNodes.forEach(({ px, py, pz, node, size }) => {
        const pulse = Math.sin(node.pulsePhase) * 0.3 + 1;
        const opacity = Math.min(1, Math.max(0.2, 1 - pz / 500));

        // Outer glow
        const glowRad = size * 3 * pulse;
        const radialGrad = ctx.createRadialGradient(px, py, 0, px, py, glowRad);
        radialGrad.addColorStop(0, `${node.color}${Math.floor(opacity * 180).toString(16).padStart(2, '0')}`);
        radialGrad.addColorStop(1, `rgba(11, 31, 58, 0)`);

        ctx.beginPath();
        ctx.arc(px, py, glowRad, 0, Math.PI * 2);
        ctx.fillStyle = radialGrad;
        ctx.fill();

        // Core node dot
        ctx.beginPath();
        ctx.arc(px, py, size * pulse, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowColor = "#0047AB";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      if (interactive) {
        window.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, [interactive]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none z-0 ${className}`}
    />
  );
};

export default Neural3DCanvas;
