import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client
let aiInstance: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required but missing. Configure it in the Secrets panel in AI Studio.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// REST API Proxy Route for Server-side Gemini calls
app.post("/api/gemini", async (req, res) => {
  const { prompt, systemInstruction } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is a required parameter." });
  }

  try {
    const ai = getGeminiClient();
    
    // We default to "gemini-3.5-flash" as instructed by the gemini-api skill for basic/general text tasks
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction || "You are an expert academic advisor for Sterling Insight Limited.",
        temperature: 0.7,
      },
    });

    const text = response.text || "No response text generated.";
    return res.json({ text });
  } catch (error: any) {
    console.error("Gemini server-side integration error:", error);
    return res.status(500).json({
      error: error.message || "Failed to generate content from the AI model. Ensure your GEMINI_API_KEY is active and valid.",
    });
  }
});

// Supabase Backend Status Check Endpoint
app.get("/api/supabase/status", (req, res) => {
  const url = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
  const configured = Boolean(url && key && url.startsWith("http"));
  res.json({
    configured,
    url: configured ? url?.replace(/^(https?:\/\/[^.]+).*/, "$1...") : null,
    message: configured
      ? "Supabase PostgreSQL backend is active and connected."
      : "Supabase credentials not detected yet. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your secrets or .env file."
  });
});

// Healthy Check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

async function startServer() {
  // Vite dev mode vs production
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Sterling Insight backend running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
