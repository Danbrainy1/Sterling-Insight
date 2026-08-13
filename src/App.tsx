import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import BlueprintHub from "./components/BlueprintHub";
import AIEcosystem from "./components/AIEcosystem";
import InteractivePortal from "./components/InteractivePortal";
import Neural3DCanvas from "./components/Neural3DCanvas";
import { UserRole } from "./types";
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Sun,
  Moon,
  Search,
  ShoppingBag,
  Briefcase,
  Bookmark,
  Calendar,
  ShieldCheck,
  Users,
  ChevronDown,
  UserCheck,
  Cpu,
  Globe,
  Activity,
  ArrowRight,
  TrendingUp,
  Database,
  Lock,
  Zap,
  Menu,
  X,
  Command,
  Grid,
  ChevronRight,
  SlidersHorizontal,
  BrainCircuit,
  Bot
} from "lucide-react";

// Image Assets
import futuristicHeroImg from "./assets/images/futuristic_hero_1786575556998.jpg";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("marketplace");
  const [userRole, setUserRole] = useState<UserRole>("Student");
  const [globalSearchQuery, setGlobalSearchQuery] = useState("");
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [show3dHero, setShow3dHero] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  // Keyboard shortcut Cmd+K or Ctrl+K to open Search Modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Theme switcher state with localStorage persistence (Default Deep Blue dark theme)
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("sterling_theme");
      if (saved === "light" || saved === "dark") return saved;
    }
    return "dark";
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("sterling_theme", theme);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const navItems = [
    { id: "marketplace", label: "Marketplace", icon: <ShoppingBag className="w-4 h-4" /> },
    { id: "services", label: "Services", icon: <Briefcase className="w-4 h-4" /> },
    { id: "lms", label: "Courses", icon: <GraduationCap className="w-4 h-4" /> },
    { id: "booking", label: "Consultations", icon: <Calendar className="w-4 h-4" /> },
    { id: "integrity", label: "Plagiarism & AI Scan", icon: <ShieldCheck className="w-4 h-4" /> },
    { id: "matching", label: "Scholarships", icon: <Bookmark className="w-4 h-4" /> },
    { id: "collab", label: "Collaboration", icon: <Users className="w-4 h-4" /> },
    { id: "ai", label: "AI Neural Copilot", icon: <Sparkles className="w-4 h-4" />, highlight: true },
    { id: "blueprints", label: "Architecture Specs", icon: <BookOpen className="w-4 h-4" /> }
  ];

  return (
    <div
      className={`min-h-screen font-sans text-sm selection:bg-[#0047AB]/40 transition-colors duration-300 flex flex-col relative futuristic-grid pb-16 lg:pb-0 ${
        theme === "dark"
          ? "bg-[#0B1F3A] text-white"
          : "bg-[#F8FAFC] text-[#0B1F3A]"
      }`}
    >
      {/* Sleek Floating Glass Navbar */}
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-2xl transition-all duration-300 ${
          theme === "dark"
            ? "bg-[#0B1F3A]/90 border-[rgba(184,190,199,0.2)] text-white shadow-xl shadow-black/40"
            : "bg-white/95 border-slate-200 text-[#0B1F3A] shadow-md shadow-slate-200/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo Container with Holographic 3D Effect */}
            <motion.div
              whileHover={{ scale: 1.02, rotateY: 4 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="flex items-center gap-3 shrink-0 cursor-pointer"
              onClick={() => setActiveTab("marketplace")}
            >
              <div className="relative group">
                <div className="w-10 h-10 bg-gradient-to-tr from-[#0047AB] via-[#0066FF] to-[#0B1F3A] rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-lg glow-cobalt border border-[#B8BEC7]/40">
                  <BrainCircuit className="w-5 h-5 text-white animate-pulse" />
                </div>
                <div className="absolute -inset-1 bg-[#0047AB] rounded-xl blur-md opacity-0 group-hover:opacity-60 transition duration-300 -z-10" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-base tracking-tight block font-display text-white">
                    STERLING<span className="text-[#0047AB] dark:text-[#38BDF8]">.AI</span>
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#0047AB]/20 text-[#38BDF8] border border-[#0047AB]/40 flex items-center gap-1">
                    <Zap className="w-2.5 h-2.5 text-[#38BDF8] animate-pulse" />
                    QUANTUM v3.0
                  </span>
                </div>
                <span className="text-[11px] text-[#B8BEC7] font-medium tracking-wide block -mt-0.5">
                  Neural Academic & Research Platform
                </span>
              </div>
            </motion.div>

            {/* Quick Search Bar with Command Shortcut */}
            <div className="flex-1 max-w-sm hidden md:block">
              <button
                onClick={() => setSearchModalOpen(true)}
                className={`w-full text-xs px-3.5 py-2 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                  theme === "dark"
                    ? "bg-[#0F2747]/90 border-[rgba(184,190,199,0.2)] text-[#B8BEC7] hover:border-[#0047AB] hover:text-white"
                    : "bg-[#F1F5F9] border-slate-300 text-slate-600 hover:border-[#0047AB] hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-[#B8BEC7]" />
                  <span>{globalSearchQuery || "Search 1,420+ publications, courses, tools..."}</span>
                </div>
                <kbd className="px-2 py-0.5 rounded bg-[#0B1F3A] text-[10px] font-mono font-bold text-[#B8BEC7] border border-[rgba(184,190,199,0.3)]">
                  ⌘K
                </kbd>
              </button>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Mobile Search Button */}
              <button
                onClick={() => setSearchModalOpen(true)}
                className="p-2.5 rounded-xl border md:hidden text-white border-[rgba(184,190,199,0.3)] bg-[#0F2747]"
                aria-label="Search"
              >
                <Search className="w-4 h-4 text-[#38BDF8]" />
              </button>

              {/* Role Dropdown Switcher */}
              <div className="relative">
                <button
                  onClick={() => setRoleMenuOpen(!roleMenuOpen)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    theme === "dark"
                      ? "bg-[#0F2747] border-[rgba(184,190,199,0.25)] text-white hover:bg-[#13325B]"
                      : "bg-[#F1F5F9] border-slate-300 text-[#0B1F3A] hover:bg-slate-200"
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5 text-[#0047AB] dark:text-[#38BDF8]" />
                  <span className="hidden sm:inline text-[#B8BEC7]">Role:</span>
                  <span className="text-[#0047AB] dark:text-[#38BDF8] font-extrabold">{userRole}</span>
                  <ChevronDown className="w-3 h-3 text-[#B8BEC7] ml-0.5" />
                </button>

                {roleMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`absolute right-0 mt-2 w-52 rounded-2xl border shadow-2xl py-2 z-50 text-xs backdrop-blur-xl ${
                      theme === "dark"
                        ? "bg-[#0F2747] border-[rgba(184,190,199,0.3)] text-white"
                        : "bg-white border-slate-300 text-[#0B1F3A]"
                    }`}
                  >
                    <div className="px-3.5 py-1.5 text-[10px] font-mono text-[#B8BEC7] border-b border-[rgba(184,190,199,0.2)] font-bold uppercase tracking-wider flex items-center justify-between">
                      <span>SIMULATED ROLE</span>
                      <Cpu className="w-3 h-3 text-[#0047AB]" />
                    </div>
                    {(["Student", "Researcher", "Consultant", "Super Admin"] as UserRole[]).map((r) => (
                      <button
                        key={r}
                        onClick={() => {
                          setUserRole(r);
                          setRoleMenuOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 font-medium transition-colors cursor-pointer flex items-center justify-between ${
                          userRole === r
                            ? "bg-[#0047AB]/20 text-[#38BDF8] font-bold"
                            : "hover:bg-[#0B1F3A]/60"
                        }`}
                      >
                        <span>{r}</span>
                        {userRole === r && <span className="w-2 h-2 rounded-full bg-[#0047AB] glow-cobalt" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Light and Dark Mode Toggle Button */}
              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  theme === "dark"
                    ? "bg-[#0F2747] hover:bg-[#13325B] text-amber-300 border-[rgba(184,190,199,0.25)] glow-cobalt"
                    : "bg-[#F1F5F9] hover:bg-slate-200 text-[#0B1F3A] border-slate-300"
                }`}
              >
                {theme === "dark" ? (
                  <Moon className="w-4 h-4 text-amber-300 shrink-0" />
                ) : (
                  <Sun className="w-4 h-4 text-amber-500 shrink-0" />
                )}
                <span className="hidden sm:inline">{theme === "dark" ? "Dark" : "Light"}</span>
              </button>

              {/* Mobile Drawer Hamburger Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl border lg:hidden text-white border-[rgba(184,190,199,0.3)] bg-[#0F2747]"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Desktop Horizontal Navigation Tabs Bar */}
          <nav className="hidden lg:flex items-center gap-2 overflow-x-auto no-scrollbar py-2.5 border-t border-[rgba(184,190,199,0.15)]">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <motion.button
                  key={item.id}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer relative ${
                    isActive
                      ? "bg-gradient-to-r from-[#0047AB] to-[#0066FF] text-white shadow-lg glow-cobalt border border-[#38BDF8]/40"
                      : item.highlight
                      ? "bg-[#0047AB]/20 text-[#38BDF8] hover:bg-[#0047AB]/30 border border-[#0047AB]/40"
                      : "text-[#B8BEC7] hover:text-white hover:bg-[#0F2747] border border-transparent"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.highlight && !isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0047AB] animate-ping" />
                  )}
                </motion.button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile Drawer Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className={`fixed inset-0 z-50 lg:hidden flex flex-col p-6 backdrop-blur-2xl ${
              theme === "dark" ? "bg-[#071327]/95 text-white" : "bg-white/95 text-[#0b1e3d]"
            }`}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-[#1e3a8a]">
              <div className="flex items-center gap-2 font-black font-display text-base">
                <div className="w-8 h-8 rounded-lg bg-[#1d4ed8] text-white flex items-center justify-center">S</div>
                <span>STERLING NAVIGATION</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-xl border border-slate-200 dark:border-[#1e3a8a]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-6 space-y-2">
              <div className="text-[10px] font-mono font-bold uppercase text-[#94a3b8] px-3 pb-2">
                MODULE DIRECTORY
              </div>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-2xl font-bold text-xs flex items-center justify-between cursor-pointer ${
                    activeTab === item.id
                      ? "bg-[#1d4ed8] text-white shadow-md glow-cobalt"
                      : "bg-slate-100 dark:bg-[#0b1e3d] text-slate-800 dark:text-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-60" />
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-[#1e3a8a] text-center text-xs text-[#94a3b8]">
              Sterling Quantum Academic Portal v3.0
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Command Search Modal */}
      <AnimatePresence>
        {searchModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-start justify-center p-4 pt-16 sm:pt-24"
            onClick={() => setSearchModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -20 }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-2xl rounded-3xl border shadow-2xl p-6 space-y-4 overflow-hidden ${
                theme === "dark"
                  ? "bg-[#0b1e3d] border-[#1e3a8a] text-white"
                  : "bg-white border-[#cbd5e1] text-[#0b1e3d]"
              }`}
            >
              <div className="flex items-center gap-3 border-b border-slate-200 dark:border-[#1e3a8a] pb-3">
                <Search className="w-5 h-5 text-[#1d4ed8]" />
                <input
                  type="text"
                  autoFocus
                  value={globalSearchQuery}
                  onChange={(e) => setGlobalSearchQuery(e.target.value)}
                  placeholder="Type to search papers, tools, advisors, scholarships..."
                  className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-slate-400"
                />
                <button
                  onClick={() => setSearchModalOpen(false)}
                  className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-[#112a52]"
                >
                  <X className="w-4 h-4 text-slate-400" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="text-[10px] font-mono font-bold uppercase text-slate-400">
                  QUICK NAVIGATION
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setSearchModalOpen(false);
                      }}
                      className="p-3 rounded-xl border border-slate-200 dark:border-[#1e3a8a] hover:border-[#1d4ed8] text-left flex items-center justify-between hover:bg-[#1d4ed8]/10 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 text-xs font-bold">
                        {item.icon}
                        <span>{item.label}</span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Futuristic Banner Ticker */}
      <div className="bg-gradient-to-r from-[#0b1e3d] via-[#1d4ed8] to-[#0b1e3d] text-white py-1.5 px-4 border-b border-[#1e3a8a]/50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="font-mono text-[11px] text-cyan-200 uppercase tracking-wider font-bold">
              STATUS:
            </span>
            <span className="text-slate-100 font-semibold text-[11px]">
              All Services Operational • Quantum Encryption Active
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono text-xs shrink-0">
            <button
              onClick={() => setShow3dHero(!show3dHero)}
              className="text-[#60a5fa] hover:text-white underline font-bold transition-colors cursor-pointer flex items-center gap-1 text-[11px]"
            >
              <Activity className="w-3.5 h-3.5" />
              {show3dHero ? "Hide Hero" : "Show Hero"}
            </button>
            <span className="text-[#cbd5e1]/40">|</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1 text-[11px]">
              <Globe className="w-3.5 h-3.5" />
              GLOBAL GRID ONLINE
            </span>
          </div>
        </div>
      </div>

      {/* Main Workspace Canvas */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1 flex flex-col gap-8">
        {/* Interactive 3D Motion Hero Banner */}
        <AnimatePresence>
          {show3dHero && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="relative rounded-3xl overflow-hidden border border-[#cbd5e1] dark:border-[#1e3a8a] shadow-2xl glow-cobalt group holographic-card"
            >
              {/* Futuristic Background Image with Overlay */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={futuristicHeroImg}
                  alt="Futuristic Quantum AI Research Network"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-35 dark:opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0b1e3d] via-[#0b1e3d]/85 to-transparent z-10" />
                <div className="absolute inset-0 futuristic-grid opacity-30 z-10" />
              </div>

              {/* 3D Content Container */}
              <div className="relative z-20 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-8">
                {/* Left Text Column */}
                <div className="max-w-xl text-white space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1d4ed8]/30 border border-[#60a5fa]/40 text-cyan-300 text-xs font-mono font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                    <span>QUANTUM ACADEMIC SUITE</span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display leading-tight text-white">
                    Empowering <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-200 to-white">Global Scholars</span> with AI Research Tools
                  </h1>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-lg">
                    An integrated academic platform combining peer-reviewed research, specialist AI copilots, automated plagiarism audits, and expert consultations.
                  </p>

                  {/* Interactive Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveTab("ai")}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] hover:from-[#1e40af] hover:to-[#1d4ed8] text-white font-bold text-xs flex items-center gap-2 shadow-lg glow-cobalt cursor-pointer border border-blue-400/30"
                    >
                      <Sparkles className="w-4 h-4 text-cyan-300" />
                      <span>Launch AI Copilot</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveTab("blueprints")}
                      className="px-4 py-2 rounded-xl bg-[#0b1e3d]/80 hover:bg-[#112a52] text-slate-100 font-bold text-xs flex items-center gap-2 border border-[#334155] cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 text-[#60a5fa]" />
                      <span>Architecture Specs</span>
                    </motion.button>
                  </div>
                </div>

                {/* Right 3D Motion Metric Grid */}
                <div className="grid grid-cols-2 gap-3 shrink-0 w-full lg:w-auto">
                  <motion.div
                    whileHover={{ y: -4, rotateX: 3 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="p-3.5 rounded-2xl bg-[#0b1e3d]/90 border border-[#1e3a8a] text-white backdrop-blur-md space-y-1"
                  >
                    <div className="flex items-center justify-between text-[#60a5fa]">
                      <Database className="w-4 h-4" />
                      <span className="text-[10px] font-mono bg-blue-900/50 px-1.5 py-0.5 rounded text-cyan-300">LIVE</span>
                    </div>
                    <div className="text-lg font-black font-display text-white">1,420+</div>
                    <div className="text-[11px] text-slate-300 font-medium">Verified Papers</div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -4, rotateX: 3 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="p-3.5 rounded-2xl bg-[#0b1e3d]/90 border border-[#1e3a8a] text-white backdrop-blur-md space-y-1"
                  >
                    <div className="flex items-center justify-between text-cyan-400">
                      <Cpu className="w-4 h-4" />
                      <span className="text-[10px] font-mono bg-cyan-950/60 px-1.5 py-0.5 rounded text-cyan-300">AI 2.5</span>
                    </div>
                    <div className="text-lg font-black font-display text-white">99.8%</div>
                    <div className="text-[11px] text-slate-300 font-medium">Originality Engine</div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -4, rotateX: -3 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="p-3.5 rounded-2xl bg-[#0b1e3d]/90 border border-[#1e3a8a] text-white backdrop-blur-md space-y-1"
                  >
                    <div className="flex items-center justify-between text-indigo-400">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-[10px] font-mono bg-indigo-950/60 px-1.5 py-0.5 rounded text-indigo-300">+24%</span>
                    </div>
                    <div className="text-lg font-black font-display text-white">$1.2M+</div>
                    <div className="text-[11px] text-slate-300 font-medium">Grants Matched</div>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -4, rotateX: -3 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="p-3.5 rounded-2xl bg-[#0b1e3d]/90 border border-[#1e3a8a] text-white backdrop-blur-md space-y-1"
                  >
                    <div className="flex items-center justify-between text-emerald-400">
                      <ShieldCheck className="w-4 h-4" />
                      <span className="text-[10px] font-mono bg-emerald-950/60 px-1.5 py-0.5 rounded text-emerald-300">SECURE</span>
                    </div>
                    <div className="text-lg font-black font-display text-white">256-Bit</div>
                    <div className="text-[11px] text-slate-300 font-medium">Escrow Protection</div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* View Transition Canvas Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.99, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.99, y: -10 }}
            transition={{ duration: 0.25 }}
            className="flex-1 flex flex-col"
          >
            {activeTab === "ai" ? (
              <AIEcosystem />
            ) : activeTab === "blueprints" ? (
              <BlueprintHub />
            ) : (
              <InteractivePortal
                externalModule={activeTab}
                onModuleChange={setActiveTab}
                externalRole={userRole}
                onRoleChange={setUserRole}
                globalSearchQuery={globalSearchQuery}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t backdrop-blur-xl bg-white/90 dark:bg-[#0b1e3d]/95 border-slate-200 dark:border-[#1e3a8a] px-2 py-1.5 flex items-center justify-around shadow-lg">
        {[
          { id: "marketplace", label: "Market", icon: <ShoppingBag className="w-4 h-4" /> },
          { id: "services", label: "Services", icon: <Briefcase className="w-4 h-4" /> },
          { id: "ai", label: "AI Copilot", icon: <Sparkles className="w-4 h-4" />, highlight: true },
          { id: "integrity", label: "Plagiarism", icon: <ShieldCheck className="w-4 h-4" /> },
          { id: "menu", label: "Menu", icon: <Grid className="w-4 h-4" />, isMenuTrigger: true }
        ].map((btn) => {
          const isActive = activeTab === btn.id;
          return (
            <button
              key={btn.id}
              onClick={() => {
                if (btn.isMenuTrigger) {
                  setMobileMenuOpen(true);
                } else {
                  setActiveTab(btn.id);
                }
              }}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl text-[10px] font-bold transition-all ${
                isActive
                  ? "text-[#1d4ed8] dark:text-[#60a5fa]"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <div className={`p-1 rounded-lg ${isActive ? "bg-[#1d4ed8]/10 dark:bg-[#1e3a8a]" : ""}`}>
                {btn.icon}
              </div>
              <span className="mt-0.5">{btn.label}</span>
            </button>
          );
        })}
      </div>

      {/* Comprehensive Multi-Column Footer in Deep Blue & Silver Ash */}
      <footer
        className={`border-t transition-colors backdrop-blur-md mt-12 ${
          theme === "dark"
            ? "border-[#1e3a8a] bg-[#071327] text-slate-300"
            : "border-[#cbd5e1] bg-[#0b1e3d] text-slate-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Main 4-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-[#1e3a8a]/60">
            {/* Column 1: Brand & Identity (2 Cols Wide on Large Screens) */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-to-tr from-[#1d4ed8] to-[#2563eb] rounded-xl flex items-center justify-center text-white font-black text-lg shadow-md border border-blue-400/30 glow-cobalt">
                  S
                </div>
                <div>
                  <span className="font-extrabold text-base tracking-tight block text-white font-display">
                    STERLING INSIGHT
                  </span>
                  <span className="text-xs text-[#cbd5e1] font-medium block">
                    Academic & Neural Research Suite
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
                Sterling Insight is an integrated academic platform designed for researchers, postgraduate scholars, and institutions. Empowering global scholarship through peer-reviewed research, AI assistance, and academic collaboration.
              </p>

              {/* Compliance & Security Badges */}
              <div className="pt-2 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="px-2.5 py-1 rounded-lg bg-[#112a52] border border-[#1e3a8a] text-cyan-300 flex items-center gap-1.5 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  ISO 27001 AUDITED
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#112a52] border border-[#1e3a8a] text-cyan-300 flex items-center gap-1.5 font-bold">
                  <Lock className="w-3.5 h-3.5 text-blue-400" />
                  256-BIT ENCRYPTION
                </span>
              </div>
            </div>

            {/* Column 2: Academic Modules */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-extrabold text-white uppercase tracking-wider text-cyan-300">
                Platform Modules
              </h4>
              <ul className="space-y-2 text-xs font-medium">
                {navItems.slice(0, 5).map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveTab(item.id)}
                      className="text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 hover:translate-x-0.5 transform duration-150"
                    >
                      <ChevronDown className="w-3 h-3 text-[#1d4ed8] -rotate-90 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: AI & System Specs */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-extrabold text-white uppercase tracking-wider text-cyan-300">
                Intelligence & Tools
              </h4>
              <ul className="space-y-2 text-xs font-medium">
                {navItems.slice(5).map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveTab(item.id)}
                      className="text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 hover:translate-x-0.5 transform duration-150"
                    >
                      <ChevronDown className="w-3 h-3 text-[#1d4ed8] -rotate-90 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Research Newsletter & Contact */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-extrabold text-white uppercase tracking-wider text-cyan-300">
                Research Digests
              </h4>
              <p className="text-xs text-slate-300">
                Subscribe to receive weekly peer-review updates, call for papers, and scholarship listings.
              </p>
              <form onSubmit={(e) => { e.preventDefault(); alert("Thank you for subscribing to Sterling Research Digests!"); }} className="space-y-2">
                <input
                  type="email"
                  placeholder="scholar@university.edu"
                  required
                  className="w-full text-xs px-3 py-2 rounded-xl bg-[#071327] border border-[#1e3a8a] text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563eb]"
                />
                <button
                  type="submit"
                  className="w-full py-2 px-3 rounded-xl bg-[#1d4ed8] hover:bg-[#2563eb] text-white font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>Subscribe</span>
                  <Zap className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
            <div>
              © 2026 Sterling Insight Inc. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
              <span>•</span>
              <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
              <span>•</span>
              <span className="hover:text-white transition-colors cursor-pointer">Security Standards</span>
              <span>•</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                12ms Cloud Latency
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
