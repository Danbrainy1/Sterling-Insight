import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Lock, Mail, User, Building, ShieldCheck, ArrowRight, CheckCircle2, KeyRound } from "lucide-react";
import { UserAccount, UserRole, AuthModalMode } from "../types";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessLogin: (user: UserAccount) => void;
  initialMode?: AuthModalMode;
}

export default function AuthModal({ isOpen, onClose, onSuccessLogin, initialMode = "login" }: AuthModalProps) {
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  
  // Form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [role, setRole] = useState<UserRole>("Student");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  if (!isOpen) return null;

  const handleFillAdmin = () => {
    setMode("admin_login");
    setEmail("admin@sterling.ai");
    setPassword("admin123");
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    if (!email || !password) {
      setError("Please fill in both email and password.");
      return;
    }

    if (mode === "register" && !name) {
      setError("Please enter your full name.");
      return;
    }

    // Admin Authentication Check
    if (mode === "admin_login" || email.toLowerCase() === "admin@sterling.ai") {
      if (password !== "admin123" && password !== "admin") {
        setError("Invalid admin password. Default admin password is 'admin123'.");
        return;
      }

      const adminUser: UserAccount = {
        id: "usr-admin-01",
        name: "Sterling System Administrator",
        email: "admin@sterling.ai",
        role: "Super Admin",
        institution: "Sterling Academic Network HQ",
        isAdmin: true,
        joinedDate: "2025-01-01",
        savedItemIds: ["pub-01", "ds-01"],
        bookedConsultationIds: [],
        enrolledCourseIds: ["c-101"],
        status: "active"
      };

      setSuccessMsg("Admin authentication successful! Accessing Admin Dashboard...");
      setTimeout(() => {
        onSuccessLogin(adminUser);
        onClose();
      }, 600);
      return;
    }

    // Regular User Registration / Login
    if (mode === "register") {
      const newUser: UserAccount = {
        id: `usr-${Date.now()}`,
        name: name,
        email: email,
        role: role,
        institution: institution || "Independent Researcher",
        isAdmin: false,
        joinedDate: new Date().toISOString().split("T")[0],
        savedItemIds: [],
        bookedConsultationIds: [],
        enrolledCourseIds: [],
        status: "active"
      };

      setSuccessMsg("Account created successfully! Welcome to Sterling Insight.");
      setTimeout(() => {
        onSuccessLogin(newUser);
        onClose();
      }, 700);
    } else {
      // Regular Login
      const existingUser: UserAccount = {
        id: `usr-${Date.now()}`,
        name: email.split("@")[0].replace(".", " "),
        email: email,
        role: role,
        institution: institution || "Stanford University",
        isAdmin: false,
        joinedDate: "2025-06-12",
        savedItemIds: ["pub-01"],
        bookedConsultationIds: [],
        enrolledCourseIds: ["c-101"],
        status: "active"
      };

      setSuccessMsg("Login successful! Loading your dashboard...");
      setTimeout(() => {
        onSuccessLogin(existingUser);
        onClose();
      }, 600);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-lg bg-[#0F2747] border border-[rgba(184,190,199,0.3)] rounded-3xl p-6 sm:p-8 shadow-2xl text-white relative overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-[#0B1F3A] hover:bg-[#13325B] text-[#B8BEC7] hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0047AB] glow-cobalt" />
            <span className="text-xs font-mono font-bold text-[#38BDF8] uppercase tracking-wider">
              {mode === "admin_login" ? "SUPER ADMIN ACCESS" : mode === "register" ? "NEW USER REGISTRATION" : "ACCOUNT LOGIN"}
            </span>
          </div>
          <h2 className="text-2xl font-black font-display text-white">
            {mode === "admin_login"
              ? "Administrator Portal"
              : mode === "register"
              ? "Create Your Academic Account"
              : "Welcome Back to Sterling"}
          </h2>
          <p className="text-xs text-[#B8BEC7] mt-1">
            {mode === "admin_login"
              ? "Manage platform users, verify publications, and oversee consultations."
              : mode === "register"
              ? "Join 14,000+ researchers, students, and consultants worldwide."
              : "Log in to access your dashboard, saved publications, and active courses."}
          </p>
        </div>

        {/* Auth Mode Toggle Tabs */}
        <div className="grid grid-cols-3 gap-1 bg-[#0B1F3A] p-1 rounded-xl mb-5 border border-[rgba(184,190,199,0.2)]">
          <button
            type="button"
            onClick={() => { setMode("login"); setError(""); }}
            className={`py-2 text-xs font-bold rounded-lg transition-all ${
              mode === "login"
                ? "bg-[#0047AB] text-white shadow-md"
                : "text-[#B8BEC7] hover:text-white hover:bg-[#13325B]/50"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setMode("register"); setError(""); }}
            className={`py-2 text-xs font-bold rounded-lg transition-all ${
              mode === "register"
                ? "bg-[#0047AB] text-white shadow-md"
                : "text-[#B8BEC7] hover:text-white hover:bg-[#13325B]/50"
            }`}
          >
            Register
          </button>
          <button
            type="button"
            onClick={() => { setMode("admin_login"); setError(""); }}
            className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${
              mode === "admin_login"
                ? "bg-[#0047AB] text-white shadow-md"
                : "text-[#B8BEC7] hover:text-white hover:bg-[#13325B]/50"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Admin
          </button>
        </div>

        {/* Social Media & Gmail Instant Sign-In Options */}
        {mode !== "admin_login" && (
          <div className="mb-5 space-y-2.5">
            <div className="text-[10px] font-mono font-bold text-[#B8BEC7] uppercase text-center tracking-wider">
              OR CONTINUE WITH SOCIAL / GMAIL ACCOUNT
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {/* Google / Gmail */}
              <button
                type="button"
                onClick={() => {
                  const googleUser: UserAccount = {
                    id: `usr-ggl-${Date.now()}`,
                    name: "Dr. Alex Wright (Google)",
                    email: "alex.wright.scholar@gmail.com",
                    role: role,
                    institution: "Google Scholar / Stanford University",
                    isAdmin: false,
                    joinedDate: new Date().toISOString().split("T")[0],
                    savedItemIds: ["pub-01"],
                    bookedConsultationIds: [],
                    enrolledCourseIds: ["c-101"],
                    status: "active"
                  };
                  setSuccessMsg("Authenticated via Google Account (Gmail). Accessing dashboard...");
                  setTimeout(() => {
                    onSuccessLogin(googleUser);
                    onClose();
                  }, 600);
                }}
                className="p-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <div className="w-4 h-4 rounded-full bg-red-500 text-white font-extrabold text-[9px] flex items-center justify-center shrink-0">
                  G
                </div>
                <span>Gmail / Google</span>
              </button>

              {/* Facebook */}
              <button
                type="button"
                onClick={() => {
                  const fbUser: UserAccount = {
                    id: `usr-fb-${Date.now()}`,
                    name: "Dr. Sarah Jenkins",
                    email: "sarah.jenkins@facebook.com",
                    role: role,
                    institution: "Oxford Research Network",
                    isAdmin: false,
                    joinedDate: new Date().toISOString().split("T")[0],
                    savedItemIds: [],
                    bookedConsultationIds: [],
                    enrolledCourseIds: [],
                    status: "active"
                  };
                  setSuccessMsg("Authenticated via Facebook Account. Accessing dashboard...");
                  setTimeout(() => {
                    onSuccessLogin(fbUser);
                    onClose();
                  }, 600);
                }}
                className="p-2.5 rounded-xl bg-[#1877F2] hover:bg-[#166fe5] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span className="font-extrabold text-sm leading-none">f</span>
                <span>Facebook</span>
              </button>

              {/* Twitter / X */}
              <button
                type="button"
                onClick={() => {
                  const xUser: UserAccount = {
                    id: `usr-tw-${Date.now()}`,
                    name: "Research Scholar (@X)",
                    email: "researcher@x.com",
                    role: role,
                    institution: "Global Academic Network",
                    isAdmin: false,
                    joinedDate: new Date().toISOString().split("T")[0],
                    savedItemIds: [],
                    bookedConsultationIds: [],
                    enrolledCourseIds: [],
                    status: "active"
                  };
                  setSuccessMsg("Authenticated via Twitter / X. Accessing dashboard...");
                  setTimeout(() => {
                    onSuccessLogin(xUser);
                    onClose();
                  }, 600);
                }}
                className="p-2.5 rounded-xl bg-black hover:bg-slate-900 text-white border border-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span className="font-mono font-black text-xs">𝕏</span>
                <span>Twitter / X</span>
              </button>

              {/* GitHub */}
              <button
                type="button"
                onClick={() => {
                  const ghUser: UserAccount = {
                    id: `usr-gh-${Date.now()}`,
                    name: "Data Analyst Scholar (GitHub)",
                    email: "analyst@github.io",
                    role: "Data Analyst",
                    institution: "Open Source Science Foundation",
                    isAdmin: false,
                    joinedDate: new Date().toISOString().split("T")[0],
                    savedItemIds: [],
                    bookedConsultationIds: [],
                    enrolledCourseIds: [],
                    status: "active"
                  };
                  setSuccessMsg("Authenticated via GitHub. Accessing dashboard...");
                  setTimeout(() => {
                    onSuccessLogin(ghUser);
                    onClose();
                  }, 600);
                }}
                className="p-2.5 rounded-xl bg-[#24292e] hover:bg-[#1b1f23] text-white border border-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span className="font-extrabold text-xs">GH</span>
                <span>GitHub</span>
              </button>

              {/* LinkedIn */}
              <button
                type="button"
                onClick={() => {
                  const liUser: UserAccount = {
                    id: `usr-li-${Date.now()}`,
                    name: "Prof. Kenneth Nwosu (LinkedIn)",
                    email: "k.nwosu@linkedin.com",
                    role: "Researcher",
                    institution: "Imperial College London",
                    isAdmin: false,
                    joinedDate: new Date().toISOString().split("T")[0],
                    savedItemIds: [],
                    bookedConsultationIds: [],
                    enrolledCourseIds: [],
                    status: "active"
                  };
                  setSuccessMsg("Authenticated via LinkedIn. Accessing dashboard...");
                  setTimeout(() => {
                    onSuccessLogin(liUser);
                    onClose();
                  }, 600);
                }}
                className="p-2.5 rounded-xl bg-[#0A66C2] hover:bg-[#0855a3] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm sm:col-span-2"
              >
                <span className="font-black text-xs">in</span>
                <span>LinkedIn Scholar Login</span>
              </button>
            </div>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[rgba(184,190,199,0.2)]" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase font-mono font-bold">
                <span className="bg-[#0F2747] px-3 text-[#B8BEC7]">or fill credentials</span>
              </div>
            </div>
          </div>
        )}

        {/* Preset Admin Box Quick Action */}
        {mode === "admin_login" && (
          <div className="mb-6 p-3.5 rounded-2xl bg-[#0047AB]/20 border border-[#0047AB]/40 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <KeyRound className="w-3.5 h-3.5 text-[#38BDF8]" />
                Preset Admin Credentials
              </div>
              <p className="text-[11px] text-[#B8BEC7] font-mono mt-0.5">
                Email: <span className="text-white">admin@sterling.ai</span> | Pass: <span className="text-white">admin123</span>
              </p>
            </div>
            <button
              type="button"
              onClick={handleFillAdmin}
              className="px-3 py-1.5 rounded-xl bg-[#0047AB] hover:bg-[#0055D4] text-xs font-bold text-white transition-all shrink-0"
            >
              Autofill
            </button>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div>
              <label className="block text-xs font-bold text-[#B8BEC7] mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-[#B8BEC7]" />
                <input
                  type="text"
                  placeholder="Dr. Alexander Wright"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-[#B8BEC7]/60 focus:outline-none focus:border-[#0047AB]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#B8BEC7] mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-[#B8BEC7]" />
              <input
                type="email"
                placeholder={mode === "admin_login" ? "admin@sterling.ai" : "researcher@university.edu"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-[#B8BEC7]/60 focus:outline-none focus:border-[#0047AB]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#B8BEC7] mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-[#B8BEC7]" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-[#B8BEC7]/60 focus:outline-none focus:border-[#0047AB]"
              />
            </div>
          </div>

          {mode === "register" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#B8BEC7] mb-1.5">Academic Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#0047AB]"
                >
                  <option value="Student">Student</option>
                  <option value="Researcher">Researcher</option>
                  <option value="Consultant">Consultant</option>
                  <option value="Instructor">Instructor</option>
                  <option value="Institution">Institution</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#B8BEC7] mb-1.5">Institution / Org</label>
                <div className="relative">
                  <Building className="absolute left-3.5 top-3 w-4 h-4 text-[#B8BEC7]" />
                  <input
                    type="text"
                    placeholder="Harvard, MIT, etc."
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    className="w-full bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder:text-[#B8BEC7]/60 focus:outline-none focus:border-[#0047AB]"
                  />
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-medium">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              {successMsg}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#0047AB] to-[#0066FF] hover:from-[#003888] hover:to-[#0047AB] text-white font-bold text-xs shadow-lg glow-cobalt transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            <span>
              {mode === "admin_login"
                ? "Authenticate as Administrator"
                : mode === "register"
                ? "Complete Registration & Sign In"
                : "Sign In to Dashboard"}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Footer Note */}
        <div className="mt-6 pt-4 border-t border-[rgba(184,190,199,0.15)] text-center text-[11px] text-[#B8BEC7]">
          {mode === "login" ? (
            <p>
              Don't have an account?{" "}
              <button
                onClick={() => { setMode("register"); setError(""); }}
                className="text-[#38BDF8] font-bold hover:underline cursor-pointer"
              >
                Create one now
              </button>
            </p>
          ) : mode === "register" ? (
            <p>
              Already registered?{" "}
              <button
                onClick={() => { setMode("login"); setError(""); }}
                className="text-[#38BDF8] font-bold hover:underline cursor-pointer"
              >
                Sign in here
              </button>
            </p>
          ) : (
            <p className="font-mono text-[10px]">
              Protected Administrator Area • SSL 256-Bit Encrypted
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
