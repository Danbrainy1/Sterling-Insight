import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import BlueprintHub from "./components/BlueprintHub";
import AIEcosystem from "./components/AIEcosystem";
import InteractivePortal from "./components/InteractivePortal";
import AuthModal from "./components/AuthModal";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";
import { UserRole, UserAccount, AuthModalMode } from "./types";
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
  Grid,
  ChevronRight,
  BrainCircuit,
  User,
  LogOut,
  LayoutDashboard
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

  // Authentication & User Account State
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("sterling_user_session");
      if (saved) {
        try { return JSON.parse(saved); } catch (e) {}
      }
    }
    return null;
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>("login");

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (currentUser) {
        localStorage.setItem("sterling_user_session", JSON.stringify(currentUser));
        setUserRole(currentUser.role);
      } else {
        localStorage.removeItem("sterling_user_session");
      }
    }
  }, [currentUser]);

  const handleLogout = () => {
    setCurrentUser(null);
    if (activeTab === "dashboard" || activeTab === "admin") {
      setActiveTab("marketplace");
    }
  };

  const handleOpenAuth = (mode: AuthModalMode) => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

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
    { id: "ai", label: "AI Copilot", icon: <Sparkles className="w-4 h-4" />, highlight: true },
    ...(currentUser ? [{ id: "dashboard", label: "My Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> }] : []),
    ...(currentUser?.isAdmin || userRole === "Super Admin" ? [{ id: "admin", label: "Admin Center", icon: <ShieldCheck className="w-4 h-4 text-amber-300" /> }] : []),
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
      {/* Sleek Header Navbar */}
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-2xl transition-all duration-300 ${
          theme === "dark"
            ? "bg-[#0B1F3A]/90 border-[rgba(184,190,199,0.2)] text-white shadow-xl shadow-black/40"
            : "bg-white/95 border-slate-200 text-[#0B1F3A] shadow-md shadow-slate-200/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 gap-3 sm:gap-4">
            {/* Logo Container */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="flex items-center gap-3 shrink-0 cursor-pointer"
              onClick={() => setActiveTab("marketplace")}
            >
              <div className="relative group">
                <div className="w-10 h-10 bg-gradient-to-tr from-[#0047AB] via-[#0066FF] to-[#0B1F3A] rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-lg glow-cobalt border border-[#B8BEC7]/40">
                  <BrainCircuit className="w-5 h-5 text-white" />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-base tracking-tight block font-display text-white">
                    STERLING<span className="text-[#0047AB] dark:text-[#38BDF8]">.INSIGHT</span>
                  </span>
                </div>
                <span className="text-[11px] text-[#B8BEC7] font-medium tracking-wide block -mt-0.5">
                  Academic Peer-Review & Research Hub
                </span>
              </div>
            </motion.div>

            {/* Quick Search Bar */}
            <div className="flex-1 max-w-xs xl:max-w-sm hidden md:block">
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
                  <span className="truncate">{globalSearchQuery || "Search publications, courses, tools..."}</span>
                </div>
                <kbd className="px-2 py-0.5 rounded bg-[#0B1F3A] text-[10px] font-mono font-bold text-[#B8BEC7] border border-[rgba(184,190,199,0.3)] shrink-0">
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

              {/* Account / Login & Register Actions */}
              {currentUser ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab("dashboard")}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0047AB] hover:bg-[#0055D4] text-white text-xs font-bold transition-all shadow-md cursor-pointer"
                  >
                    <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px] font-black">
                      {currentUser.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden sm:inline max-w-[100px] truncate">{currentUser.name}</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleOpenAuth("login")}
                    className="px-3 py-2 rounded-xl bg-[#0F2747] hover:bg-[#13325B] text-white border border-[rgba(184,190,199,0.25)] text-xs font-bold transition-all cursor-pointer"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => handleOpenAuth("register")}
                    className="hidden sm:flex px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#0047AB] to-[#0066FF] hover:from-[#003888] hover:to-[#0047AB] text-white text-xs font-bold transition-all shadow-md cursor-pointer"
                  >
                    Register
                  </button>
                </div>
              )}

              {/* Admin Portal Quick Button */}
              <button
                onClick={() => {
                  if (currentUser?.isAdmin) {
                    setActiveTab("admin");
                  } else {
                    handleOpenAuth("admin_login");
                  }
                }}
                className="px-2.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                title="Admin Control Center"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden xl:inline">Admin</span>
              </button>

              {/* Light/Dark Toggle */}
              <button
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
                className={`p-2 sm:px-3 sm:py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  theme === "dark"
                    ? "bg-[#0F2747] hover:bg-[#13325B] text-amber-300 border-[rgba(184,190,199,0.25)]"
                    : "bg-[#F1F5F9] hover:bg-slate-200 text-[#0B1F3A] border-slate-300"
                }`}
              >
                {theme === "dark" ? <Moon className="w-4 h-4 text-amber-300 shrink-0" /> : <Sun className="w-4 h-4 text-amber-500 shrink-0" />}
              </button>

              {/* Mobile Drawer Button */}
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
                </motion.button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Auth Modal Component */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
        onSuccessLogin={(user) => {
          setCurrentUser(user);
          setUserRole(user.role);
          if (user.isAdmin) {
            setActiveTab("admin");
          } else {
            setActiveTab("dashboard");
          }
        }}
      />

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
                <div className="w-8 h-8 rounded-lg bg-[#0047AB] text-white flex items-center justify-center">S</div>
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
                      ? "bg-[#0047AB] text-white shadow-md"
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
              Sterling Academic Research Hub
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
                  ? "bg-[#0F2747] border-[rgba(184,190,199,0.3)] text-white"
                  : "bg-white border-[#cbd5e1] text-[#0b1e3d]"
              }`}
            >
              <div className="flex items-center gap-3 border-b border-slate-200 dark:border-[rgba(184,190,199,0.2)] pb-3">
                <Search className="w-5 h-5 text-[#0047AB]" />
                <input
                  type="text"
                  autoFocus
                  value={globalSearchQuery}
                  onChange={(e) => setGlobalSearchQuery(e.target.value)}
                  placeholder="Search publications, courses, advisors, scholarships..."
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
                      className="p-3 rounded-xl border border-slate-200 dark:border-[rgba(184,190,199,0.2)] hover:border-[#0047AB] text-left flex items-center justify-between hover:bg-[#0047AB]/10 transition-colors"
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

      {/* Main Workspace Canvas */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 flex flex-col gap-8">
        {/* Hero Banner */}
        <AnimatePresence>
          {show3dHero && activeTab !== "dashboard" && activeTab !== "admin" && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="relative rounded-3xl overflow-hidden border border-[rgba(184,190,199,0.25)] shadow-2xl glow-cobalt group"
            >
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={futuristicHeroImg}
                  alt="Academic Research Portal"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-30 dark:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A] via-[#0B1F3A]/90 to-transparent z-10" />
              </div>

              {/* Banner Content */}
              <div className="relative z-20 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="max-w-xl text-white space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0047AB]/30 border border-[#38BDF8]/40 text-[#38BDF8] text-xs font-mono font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>ACADEMIC RESEARCH PLATFORM</span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display leading-tight text-white">
                    Empowering Global Scholars with Verified Peer-Review & AI Research
                  </h1>

                  <p className="text-xs sm:text-sm text-[#B8BEC7] leading-relaxed max-w-lg">
                    Access 1,420+ peer-reviewed publications, consult top academic advisors, run automated plagiarism scans, and collaborate on groundbreaking research.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      onClick={() => setActiveTab("ai")}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0047AB] to-[#0066FF] hover:from-[#003888] hover:to-[#0047AB] text-white font-bold text-xs flex items-center gap-2 shadow-lg glow-cobalt cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-[#38BDF8]" />
                      <span>Launch AI Research Assistant</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleOpenAuth("register")}
                      className="px-4 py-2 rounded-xl bg-[#0F2747] hover:bg-[#13325B] text-white font-bold text-xs flex items-center gap-2 border border-[rgba(184,190,199,0.3)] cursor-pointer"
                    >
                      <User className="w-4 h-4 text-[#38BDF8]" />
                      <span>Create Free Scholar Account</span>
                    </button>
                  </div>
                </div>

                {/* Metric Cards */}
                <div className="grid grid-cols-2 gap-3 shrink-0 w-full lg:w-auto">
                  <div className="p-3.5 rounded-2xl bg-[#0F2747]/90 border border-[rgba(184,190,199,0.25)] text-white backdrop-blur-md space-y-1">
                    <div className="flex items-center justify-between text-[#38BDF8]">
                      <Database className="w-4 h-4" />
                      <span className="text-[10px] font-mono bg-[#0047AB]/30 px-1.5 py-0.5 rounded text-[#38BDF8]">VERIFIED</span>
                    </div>
                    <div className="text-lg font-black font-display text-white">1,420+</div>
                    <div className="text-[11px] text-[#B8BEC7]">Peer-Reviewed Papers</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#0F2747]/90 border border-[rgba(184,190,199,0.25)] text-white backdrop-blur-md space-y-1">
                    <div className="flex items-center justify-between text-[#38BDF8]">
                      <Cpu className="w-4 h-4" />
                      <span className="text-[10px] font-mono bg-[#0047AB]/30 px-1.5 py-0.5 rounded text-[#38BDF8]">ENGINE</span>
                    </div>
                    <div className="text-lg font-black font-display text-white">99.8%</div>
                    <div className="text-[11px] text-[#B8BEC7]">Plagiarism Detection</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#0F2747]/90 border border-[rgba(184,190,199,0.25)] text-white backdrop-blur-md space-y-1">
                    <div className="flex items-center justify-between text-indigo-400">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-[10px] font-mono bg-indigo-950/60 px-1.5 py-0.5 rounded text-indigo-300">MATCHED</span>
                    </div>
                    <div className="text-lg font-black font-display text-white">$1.2M+</div>
                    <div className="text-[11px] text-[#B8BEC7]">Scholarships Granted</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#0F2747]/90 border border-[rgba(184,190,199,0.25)] text-white backdrop-blur-md space-y-1">
                    <div className="flex items-center justify-between text-emerald-400">
                      <ShieldCheck className="w-4 h-4" />
                      <span className="text-[10px] font-mono bg-emerald-950/60 px-1.5 py-0.5 rounded text-emerald-300">ESCROW</span>
                    </div>
                    <div className="text-lg font-black font-display text-white">100%</div>
                    <div className="text-[11px] text-[#B8BEC7]">Consultation Guarantee</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* View Canvas Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.99, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.99, y: -10 }}
            transition={{ duration: 0.25 }}
            className="flex-1 flex flex-col"
          >
            {activeTab === "dashboard" && currentUser ? (
              <UserDashboard
                user={currentUser}
                onLogout={handleLogout}
                onNavigateToTab={setActiveTab}
              />
            ) : activeTab === "admin" ? (
              <AdminDashboard
                currentUser={currentUser || {
                  id: "usr-admin-01",
                  name: "Sterling System Administrator",
                  email: "admin@sterling.ai",
                  role: "Super Admin",
                  institution: "Sterling Network HQ",
                  isAdmin: true,
                  joinedDate: "2024-01-01",
                  savedItemIds: [],
                  bookedConsultationIds: [],
                  enrolledCourseIds: [],
                  status: "active"
                }}
                onNavigateToTab={setActiveTab}
              />
            ) : activeTab === "ai" ? (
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
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t backdrop-blur-xl bg-[#0B1F3A]/95 border-[rgba(184,190,199,0.2)] px-2 py-1.5 flex items-center justify-around shadow-lg">
        {[
          { id: "marketplace", label: "Market", icon: <ShoppingBag className="w-4 h-4" /> },
          { id: "services", label: "Services", icon: <Briefcase className="w-4 h-4" /> },
          { id: "ai", label: "AI Copilot", icon: <Sparkles className="w-4 h-4" />, highlight: true },
          { id: "integrity", label: "Plagiarism", icon: <ShieldCheck className="w-4 h-4" /> },
          ...(currentUser ? [{ id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> }] : []),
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
                  ? "text-[#38BDF8]"
                  : "text-[#B8BEC7]"
              }`}
            >
              <div className={`p-1 rounded-lg ${isActive ? "bg-[#0047AB]/20 text-[#38BDF8]" : ""}`}>
                {btn.icon}
              </div>
              <span className="mt-0.5">{btn.label}</span>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <footer className="border-t border-[rgba(184,190,199,0.2)] bg-[#071327] text-[#B8BEC7] backdrop-blur-md mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-[rgba(184,190,199,0.15)]">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-to-tr from-[#0047AB] to-[#0066FF] rounded-xl flex items-center justify-center text-white font-black text-lg shadow-md border border-[#38BDF8]/30">
                  S
                </div>
                <div>
                  <span className="font-extrabold text-base tracking-tight block text-white font-display">
                    STERLING INSIGHT
                  </span>
                  <span className="text-xs text-[#B8BEC7] font-medium block">
                    Academic Research & Peer Review Suite
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#B8BEC7] leading-relaxed max-w-sm">
                Sterling Insight is an integrated academic research platform connecting researchers, students, and institutions with peer-reviewed publications, expert consultation, and automated plagiarism audits.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono font-extrabold text-white uppercase tracking-wider">
                Platform Modules
              </h4>
              <ul className="space-y-2 text-xs font-medium">
                {navItems.slice(0, 5).map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveTab(item.id)}
                      className="text-[#B8BEC7] hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      <ChevronDown className="w-3 h-3 text-[#0047AB] -rotate-90 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono font-extrabold text-white uppercase tracking-wider">
                Account & Admin
              </h4>
              <ul className="space-y-2 text-xs font-medium">
                <li>
                  <button
                    onClick={() => handleOpenAuth("login")}
                    className="text-[#B8BEC7] hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <ChevronDown className="w-3 h-3 text-[#0047AB] -rotate-90 shrink-0" />
                    <span>Scholar Login</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleOpenAuth("register")}
                    className="text-[#B8BEC7] hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <ChevronDown className="w-3 h-3 text-[#0047AB] -rotate-90 shrink-0" />
                    <span>Create Account</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleOpenAuth("admin_login")}
                    className="text-amber-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 font-bold"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                    <span>Admin Portal (Preset: admin@sterling.ai)</span>
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono font-extrabold text-white uppercase tracking-wider">
                Research Digests
              </h4>
              <p className="text-xs text-[#B8BEC7]">
                Subscribe for weekly peer-review digests and scholarship alerts.
              </p>
              <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed to Sterling Research Digest!"); }} className="space-y-2">
                <input
                  type="email"
                  placeholder="scholar@university.edu"
                  required
                  className="w-full text-xs px-3 py-2 rounded-xl bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] text-white placeholder:text-[#B8BEC7]/60 focus:outline-none focus:border-[#0047AB]"
                />
                <button
                  type="submit"
                  className="w-full py-2 px-3 rounded-xl bg-[#0047AB] hover:bg-[#0055D4] text-white font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>Subscribe</span>
                </button>
              </form>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8BEC7] font-mono">
            <div>© 2026 Sterling Insight Inc. All rights reserved.</div>
            <div className="flex items-center gap-4">
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Supabase Sync Ready
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
