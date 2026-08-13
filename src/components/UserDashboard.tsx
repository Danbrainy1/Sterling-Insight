import React, { useState } from "react";
import { motion } from "motion/react";
import {
  UserAccount,
  ResearchItem,
  Course,
  UserActivity
} from "../types";
import {
  User,
  GraduationCap,
  Calendar,
  Bookmark,
  ShieldCheck,
  Sparkles,
  BookOpen,
  FileText,
  Clock,
  ArrowUpRight,
  Settings,
  PlusCircle,
  ExternalLink,
  Award,
  CheckCircle2,
  TrendingUp,
  Download,
  Search,
  LogOut,
  Edit3
} from "lucide-react";

interface UserDashboardProps {
  user: UserAccount;
  onLogout: () => void;
  onNavigateToTab: (tabId: string) => void;
  savedItems?: ResearchItem[];
  enrolledCourses?: Course[];
}

export default function UserDashboard({
  user,
  onLogout,
  onNavigateToTab,
  savedItems = [],
  enrolledCourses = []
}: UserDashboardProps) {
  const [activeDashTab, setActiveDashTab] = useState<"overview" | "services" | "courses" | "consultations" | "settings">("overview");

  // Profile Edit State
  const [name, setName] = useState(user.name);
  const [institution, setInstitution] = useState(user.institution || "");
  const [bio, setBio] = useState(user.bio || "Academic researcher focused on multi-agent consensus algorithms and data-driven peer reviews.");
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Mock User Activities
  const recentActivities: UserActivity[] = [
    {
      id: "act-1",
      type: "consultation_booked",
      title: "Scheduled consultation with Dr. Aris Thorne",
      timestamp: "Today at 14:20",
      status: "completed"
    },
    {
      id: "act-2",
      type: "ai_scan_run",
      title: "Ran AI Integrity Scan on 'Quantum_Consensus_Draft.pdf'",
      timestamp: "Yesterday",
      status: "completed"
    },
    {
      id: "act-3",
      type: "course_enrolled",
      title: "Enrolled in 'Advanced Peer Review Methodology'",
      timestamp: "3 days ago",
      status: "in_progress"
    }
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    user.name = name;
    user.institution = institution;
    user.bio = bio;
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="w-full space-y-6">
      {/* Top Welcome Card */}
      <div className="w-full bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0047AB]/10 rounded-full blur-3xl -z-0 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-[#0047AB] to-[#0066FF] flex items-center justify-center text-white font-extrabold text-2xl sm:text-3xl shadow-xl border border-[#38BDF8]/30 shrink-0">
              {user.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black text-white font-display">
                  {user.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#0047AB]/20 text-[#38BDF8] border border-[#0047AB]/40 uppercase tracking-wide">
                  {user.role}
                </span>
                {user.isAdmin && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase tracking-wide">
                    Admin Privileges
                  </span>
                )}
              </div>

              <p className="text-xs text-[#B8BEC7] mt-1">
                {user.institution || "Sterling Academic Portal"} • Member since {user.joinedDate || "2025"}
              </p>
              <p className="text-xs text-[#B8BEC7]/80 mt-1 max-w-xl line-clamp-1">
                {user.bio}
              </p>
            </div>
          </div>

          {/* Quick Dashboard Action Controls */}
          <div className="flex items-center gap-2.5 w-full md:w-auto shrink-0 flex-wrap">
            <button
              onClick={() => onNavigateToTab("marketplace")}
              className="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-[#0047AB] hover:bg-[#0055D4] text-white font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Explore Research</span>
            </button>

            <button
              onClick={onLogout}
              className="px-3.5 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-rose-500/20 hover:text-rose-300 border border-[rgba(184,190,199,0.2)] text-[#B8BEC7] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-6 mt-6 border-t border-[rgba(184,190,199,0.15)]">
          {[
            { id: "overview", label: "Overview", icon: <TrendingUp className="w-4 h-4" /> },
            { id: "services", label: "Research Activities", icon: <FileText className="w-4 h-4" /> },
            { id: "courses", label: "My Courses", icon: <GraduationCap className="w-4 h-4" /> },
            { id: "consultations", label: "Consultations", icon: <Calendar className="w-4 h-4" /> },
            { id: "settings", label: "Account Settings", icon: <Settings className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveDashTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                activeDashTab === tab.id
                  ? "bg-[#0047AB] text-white shadow-md border border-[#38BDF8]/30"
                  : "text-[#B8BEC7] hover:text-white hover:bg-[#0B1F3A]"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* DASHBOARD TAB 1: OVERVIEW */}
      {activeDashTab === "overview" && (
        <div className="space-y-6">
          {/* KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-2xl p-5 shadow-lg">
              <div className="flex items-center justify-between text-[#B8BEC7]">
                <span className="text-xs font-bold uppercase tracking-wider">Saved Papers</span>
                <Bookmark className="w-4 h-4 text-[#38BDF8]" />
              </div>
              <p className="text-2xl font-black text-white mt-2 font-display">{savedItems.length || 3}</p>
              <span className="text-[11px] text-emerald-400 mt-1 block font-mono">In Your Workspace Repository</span>
            </div>

            <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-2xl p-5 shadow-lg">
              <div className="flex items-center justify-between text-[#B8BEC7]">
                <span className="text-xs font-bold uppercase tracking-wider">Active Courses</span>
                <GraduationCap className="w-4 h-4 text-[#38BDF8]" />
              </div>
              <p className="text-2xl font-black text-white mt-2 font-display">{enrolledCourses.length || 2}</p>
              <span className="text-[11px] text-[#38BDF8] mt-1 block font-mono">78% Avg Completion</span>
            </div>

            <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-2xl p-5 shadow-lg">
              <div className="flex items-center justify-between text-[#B8BEC7]">
                <span className="text-xs font-bold uppercase tracking-wider">Consultations</span>
                <Calendar className="w-4 h-4 text-[#38BDF8]" />
              </div>
              <p className="text-2xl font-black text-white mt-2 font-display">1 Scheduled</p>
              <span className="text-[11px] text-emerald-400 mt-1 block font-mono">Confirmed with Expert</span>
            </div>

            <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-2xl p-5 shadow-lg">
              <div className="flex items-center justify-between text-[#B8BEC7]">
                <span className="text-xs font-bold uppercase tracking-wider">AI Copilot Scans</span>
                <Sparkles className="w-4 h-4 text-[#38BDF8]" />
              </div>
              <p className="text-2xl font-black text-white mt-2 font-display">14 / 50</p>
              <span className="text-[11px] text-[#B8BEC7] mt-1 block font-mono">Monthly Research Credits</span>
            </div>
          </div>

          {/* Grid: Quick Launchers & Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Quick Activity Launchers */}
            <div className="lg:col-span-2 bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-3xl p-6 shadow-xl space-y-4">
              <h2 className="text-base font-extrabold text-white font-display flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#38BDF8]" />
                Research Activity Hub & Shortcuts
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => onNavigateToTab("integrity")}
                  className="p-4 rounded-2xl bg-[#0B1F3A] hover:bg-[#13325B] border border-[rgba(184,190,199,0.2)] text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-xl bg-[#0047AB]/20 text-[#38BDF8]">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#B8BEC7] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xs font-bold text-white mt-3">Plagiarism & AI Detector</h3>
                  <p className="text-[11px] text-[#B8BEC7] mt-1">Scan papers with instant academic integrity scoring.</p>
                </button>

                <button
                  onClick={() => onNavigateToTab("ai")}
                  className="p-4 rounded-2xl bg-[#0B1F3A] hover:bg-[#13325B] border border-[rgba(184,190,199,0.2)] text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-xl bg-[#0047AB]/20 text-[#38BDF8]">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#B8BEC7] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xs font-bold text-white mt-3">Neural AI Copilot</h3>
                  <p className="text-[11px] text-[#B8BEC7] mt-1">Literature reviews, citation analysis, and data synthesis.</p>
                </button>

                <button
                  onClick={() => onNavigateToTab("matching")}
                  className="p-4 rounded-2xl bg-[#0B1F3A] hover:bg-[#13325B] border border-[rgba(184,190,199,0.2)] text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-xl bg-[#0047AB]/20 text-[#38BDF8]">
                      <Award className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#B8BEC7] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xs font-bold text-white mt-3">Scholarship Finder</h3>
                  <p className="text-[11px] text-[#B8BEC7] mt-1">Match with international academic funding opportunities.</p>
                </button>

                <button
                  onClick={() => onNavigateToTab("booking")}
                  className="p-4 rounded-2xl bg-[#0B1F3A] hover:bg-[#13325B] border border-[rgba(184,190,199,0.2)] text-left transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-xl bg-[#0047AB]/20 text-[#38BDF8]">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#B8BEC7] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xs font-bold text-white mt-3">Advisor Consultation</h3>
                  <p className="text-[11px] text-[#B8BEC7] mt-1">Book 1-on-1 mentorship with verified professors.</p>
                </button>
              </div>
            </div>

            {/* Recent Activity Stream */}
            <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-3xl p-6 shadow-xl space-y-4">
              <h2 className="text-base font-extrabold text-white font-display flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#38BDF8]" />
                Recent Platform Activity
              </h2>

              <div className="space-y-3">
                {recentActivities.map((act) => (
                  <div
                    key={act.id}
                    className="p-3 rounded-xl bg-[#0B1F3A] border border-[rgba(184,190,199,0.15)] flex items-start gap-3"
                  >
                    <div className="p-1.5 rounded-lg bg-[#0047AB]/20 text-[#38BDF8] shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{act.title}</h4>
                      <span className="text-[10px] text-[#B8BEC7] font-mono block mt-0.5">{act.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DASHBOARD TAB 2: RESEARCH ACTIVITIES */}
      {activeDashTab === "services" && (
        <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4 border-b border-[rgba(184,190,199,0.2)] pb-4">
            <div>
              <h2 className="text-lg font-black text-white font-display">My Research Workspace & Papers</h2>
              <p className="text-xs text-[#B8BEC7]">Manage your saved papers, active peer-reviews, and escrow requests.</p>
            </div>
            <button
              onClick={() => onNavigateToTab("marketplace")}
              className="px-4 py-2 rounded-xl bg-[#0047AB] text-white text-xs font-bold hover:bg-[#0055D4] transition-all cursor-pointer"
            >
              Browse Repository
            </button>
          </div>

          <div className="space-y-3">
            {savedItems.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-[#0B1F3A] border border-[rgba(184,190,199,0.15)]">
                <FileText className="w-8 h-8 text-[#B8BEC7] mx-auto mb-2" />
                <p className="text-xs font-bold text-white">No papers saved yet</p>
                <p className="text-xs text-[#B8BEC7] mt-1">Explore the Marketplace to bookmark academic publications and datasets.</p>
              </div>
            ) : (
              savedItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-[#0B1F3A] border border-[rgba(184,190,199,0.2)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#0047AB]/20 text-[#38BDF8]">
                        {item.category}
                      </span>
                      <span className="text-xs text-[#B8BEC7]">{item.author}</span>
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-white mt-1">{item.title}</h3>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
                    <button className="flex-1 sm:flex-none px-3.5 py-1.5 rounded-xl bg-[#0047AB] text-white text-xs font-bold hover:bg-[#0055D4] flex items-center justify-center gap-1">
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* DASHBOARD TAB 3: COURSES */}
      {activeDashTab === "courses" && (
        <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4 border-b border-[rgba(184,190,199,0.2)] pb-4">
            <div>
              <h2 className="text-lg font-black text-white font-display">My Enrolled Courses & Certification</h2>
              <p className="text-xs text-[#B8BEC7]">Track lesson progression, submit quizzes, and earn verifiable credentials.</p>
            </div>
            <button
              onClick={() => onNavigateToTab("lms")}
              className="px-4 py-2 rounded-xl bg-[#0047AB] text-white text-xs font-bold hover:bg-[#0055D4] transition-all cursor-pointer"
            >
              Browse Course Catalog
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#0B1F3A] border border-[rgba(184,190,199,0.2)] space-y-3">
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                ACTIVE ENROLLMENT
              </span>
              <h3 className="text-sm font-bold text-white">Mastering Academic Research & Peer Review</h3>
              <p className="text-xs text-[#B8BEC7]">Methodology, double-blind review protocols, and DOI citation standards.</p>
              
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono text-[#B8BEC7]">
                  <span>Progress</span>
                  <span className="text-white font-bold">85%</span>
                </div>
                <div className="w-full bg-[#0F2747] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#0047AB] h-full rounded-full w-[85%]" />
                </div>
              </div>

              <button
                onClick={() => onNavigateToTab("lms")}
                className="w-full py-2 rounded-xl bg-[#0047AB] text-white text-xs font-bold hover:bg-[#0055D4] transition-all cursor-pointer"
              >
                Continue Lesson
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DASHBOARD TAB 4: CONSULTATIONS */}
      {activeDashTab === "consultations" && (
        <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4 border-b border-[rgba(184,190,199,0.2)] pb-4">
            <div>
              <h2 className="text-lg font-black text-white font-display">My Scheduled Advisor Sessions</h2>
              <p className="text-xs text-[#B8BEC7]">Join video meetings, view advisor feedback, and manage session slots.</p>
            </div>
            <button
              onClick={() => onNavigateToTab("booking")}
              className="px-4 py-2 rounded-xl bg-[#0047AB] text-white text-xs font-bold hover:bg-[#0055D4] transition-all cursor-pointer"
            >
              Book New Session
            </button>
          </div>

          <div className="p-5 rounded-2xl bg-[#0B1F3A] border border-[rgba(184,190,199,0.2)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                CONFIRMED
              </span>
              <h3 className="text-sm font-bold text-white mt-1">1-on-1 Thesis Review with Dr. Aris Thorne</h3>
              <p className="text-xs text-[#B8BEC7] mt-0.5">Tomorrow at 15:00 UTC • Google Meet Video Room</p>
            </div>
            <a
              href="https://meet.google.com"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-[#0047AB] hover:bg-[#0055D4] text-white text-xs font-bold flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Join Meeting Room</span>
            </a>
          </div>
        </div>
      )}

      {/* DASHBOARD TAB 5: SETTINGS */}
      {activeDashTab === "settings" && (
        <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <h2 className="text-lg font-black text-white font-display border-b border-[rgba(184,190,199,0.2)] pb-4">
            Account Profile & Academic Preferences
          </h2>

          <form onSubmit={handleSaveProfile} className="space-y-4 max-w-xl">
            <div>
              <label className="block text-xs font-bold text-[#B8BEC7] mb-1.5">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#0047AB]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#B8BEC7] mb-1.5">Institution / Affiliation</label>
              <input
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                className="w-full bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#0047AB]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#B8BEC7] mb-1.5">Bio & Research Focus</label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#0047AB]"
              />
            </div>

            {savedSuccess && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Profile updated successfully!
              </div>
            )}

            <button
              type="submit"
              className="py-2.5 px-6 rounded-xl bg-[#0047AB] hover:bg-[#0055D4] text-white font-bold text-xs transition-all cursor-pointer"
            >
              Save Profile Changes
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
