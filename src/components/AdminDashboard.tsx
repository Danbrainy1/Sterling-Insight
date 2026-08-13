import React, { useState } from "react";
import { motion } from "motion/react";
import { UserAccount, UserRole, ResearchItem } from "../types";
import {
  ShieldCheck,
  Users,
  ShoppingBag,
  Database,
  DollarSign,
  Activity,
  CheckCircle2,
  XCircle,
  Search,
  Filter,
  UserCheck,
  Lock,
  RefreshCw,
  Sliders,
  DatabaseZap,
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  FileCheck,
  Award
} from "lucide-react";

interface AdminDashboardProps {
  currentUser: UserAccount;
  onNavigateToTab: (tabId: string) => void;
}

export default function AdminDashboard({ currentUser, onNavigateToTab }: AdminDashboardProps) {
  const [activeAdminTab, setActiveAdminTab] = useState<"overview" | "users" | "publications" | "escrow" | "system">("overview");

  // User Management State
  const [userList, setUserList] = useState<UserAccount[]>([
    {
      id: "usr-01",
      name: "Dr. Aris Thorne",
      email: "a.thorne@oxford.edu",
      role: "Consultant",
      institution: "Oxford University",
      isAdmin: false,
      joinedDate: "2024-11-10",
      savedItemIds: [],
      bookedConsultationIds: [],
      enrolledCourseIds: [],
      status: "active"
    },
    {
      id: "usr-02",
      name: "Elena Rostova",
      email: "e.rostova@mit.edu",
      role: "Researcher",
      institution: "MIT BioLab",
      isAdmin: false,
      joinedDate: "2025-01-15",
      savedItemIds: [],
      bookedConsultationIds: [],
      enrolledCourseIds: [],
      status: "active"
    },
    {
      id: "usr-03",
      name: "Marcus Vance",
      email: "marcus.vance@stanford.edu",
      role: "Student",
      institution: "Stanford University",
      isAdmin: false,
      joinedDate: "2025-02-01",
      savedItemIds: [],
      bookedConsultationIds: [],
      enrolledCourseIds: [],
      status: "active"
    },
    {
      id: "usr-04",
      name: "Sterling System Administrator",
      email: "admin@sterling.ai",
      role: "Super Admin",
      institution: "Sterling Academic Network HQ",
      isAdmin: true,
      joinedDate: "2024-01-01",
      savedItemIds: [],
      bookedConsultationIds: [],
      enrolledCourseIds: [],
      status: "active"
    }
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("All");

  // Publications Moderation State
  const [publications, setPublications] = useState<{ id: string; title: string; author: string; category: string; price: number; status: "Approved" | "Pending" | "Flagged" }[]>([
    { id: "pub-01", title: "Quantum Neural Networks in Academic Peer Review", author: "Dr. Aris Thorne", category: "Publications", price: 49.99, status: "Approved" },
    { id: "pub-02", title: "Autonomous LLM Agent Architectures for Bio-Informatics", author: "Prof. Elena Rostova", category: "Publications", price: 75.00, status: "Approved" },
    { id: "pub-03", title: "High-Throughput Genomic Sequence Data Analysis 2026", author: "Dr. Sarah Chen", category: "Datasets", price: 110.00, status: "Pending" }
  ]);

  const toggleUserStatus = (id: string) => {
    setUserList((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "active" ? "suspended" : "active" }
          : u
      )
    );
  };

  const toggleUserAdmin = (id: string) => {
    setUserList((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, isAdmin: !u.isAdmin } : u
      )
    );
  };

  const updatePubStatus = (id: string, newStatus: "Approved" | "Pending" | "Flagged") => {
    setPublications((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: newStatus } : p))
    );
  };

  const filteredUsers = userList.filter((u) => {
    const matchesQuery = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "All" || u.role === roleFilter;
    return matchesQuery && matchesRole;
  });

  return (
    <div className="w-full space-y-6">
      {/* Top Banner Header */}
      <div className="w-full bg-[#0F2747] border border-[rgba(184,190,199,0.3)] rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0047AB]/15 rounded-full blur-3xl -z-0 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-[#0047AB] via-[#0066FF] to-[#0B1F3A] flex items-center justify-center text-white font-black text-2xl shadow-xl border border-[#38BDF8]/40 shrink-0">
              <ShieldCheck className="w-8 h-8 text-[#38BDF8] animate-pulse" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-white font-display">
                  Platform Admin Dashboard
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase">
                  Super Admin
                </span>
              </div>
              <p className="text-xs text-[#B8BEC7] mt-1">
                Full administrative authority over users, research repository, advisor escrow, and Supabase backend.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#B8BEC7] bg-[#0B1F3A] p-3 rounded-2xl border border-[rgba(184,190,199,0.2)]">
            <DatabaseZap className="w-4 h-4 text-emerald-400" />
            <span>Supabase Tables: <strong className="text-emerald-400">Connected</strong></span>
          </div>
        </div>

        {/* Admin Navigation Sub-Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-6 mt-6 border-t border-[rgba(184,190,199,0.15)]">
          {[
            { id: "overview", label: "KPI Overview", icon: <TrendingUp className="w-4 h-4" /> },
            { id: "users", label: "User Directory & Roles", icon: <Users className="w-4 h-4" /> },
            { id: "publications", label: "Research Moderation", icon: <FileCheck className="w-4 h-4" /> },
            { id: "escrow", label: "Escrow & Payouts", icon: <DollarSign className="w-4 h-4" /> },
            { id: "system", label: "Database & Logs", icon: <Database className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveAdminTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                activeAdminTab === tab.id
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

      {/* ADMIN TAB 1: OVERVIEW */}
      {activeAdminTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-2xl p-5 shadow-lg">
              <div className="flex items-center justify-between text-[#B8BEC7]">
                <span className="text-xs font-bold uppercase tracking-wider">Total Users</span>
                <Users className="w-4 h-4 text-[#38BDF8]" />
              </div>
              <p className="text-2xl font-black text-white mt-2 font-display">1,420</p>
              <span className="text-[11px] text-emerald-400 mt-1 block font-mono">+12% this month</span>
            </div>

            <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-2xl p-5 shadow-lg">
              <div className="flex items-center justify-between text-[#B8BEC7]">
                <span className="text-xs font-bold uppercase tracking-wider">Approved Papers</span>
                <ShoppingBag className="w-4 h-4 text-[#38BDF8]" />
              </div>
              <p className="text-2xl font-black text-white mt-2 font-display">384</p>
              <span className="text-[11px] text-[#38BDF8] mt-1 block font-mono">1 Pending Review</span>
            </div>

            <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-2xl p-5 shadow-lg">
              <div className="flex items-center justify-between text-[#B8BEC7]">
                <span className="text-xs font-bold uppercase tracking-wider">Escrow Volume</span>
                <DollarSign className="w-4 h-4 text-[#38BDF8]" />
              </div>
              <p className="text-2xl font-black text-white mt-2 font-display">$18,450</p>
              <span className="text-[11px] text-emerald-400 mt-1 block font-mono">100% Funds Secured</span>
            </div>

            <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-2xl p-5 shadow-lg">
              <div className="flex items-center justify-between text-[#B8BEC7]">
                <span className="text-xs font-bold uppercase tracking-wider">System Health</span>
                <Activity className="w-4 h-4 text-[#38BDF8]" />
              </div>
              <p className="text-2xl font-black text-emerald-400 mt-2 font-display">99.9%</p>
              <span className="text-[11px] text-[#B8BEC7] mt-1 block font-mono">PostgreSQL Sync Active</span>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN TAB 2: USER DIRECTORY & ROLES */}
      {activeAdminTab === "users" && (
        <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[rgba(184,190,199,0.2)] pb-4">
            <div>
              <h2 className="text-lg font-black text-white font-display">User Account Directory</h2>
              <p className="text-xs text-[#B8BEC7]">Promote administrators, manage user statuses, and audit accounts.</p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#B8BEC7]" />
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#0047AB]"
                />
              </div>

              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="All">All Roles</option>
                <option value="Student">Student</option>
                <option value="Researcher">Researcher</option>
                <option value="Consultant">Consultant</option>
                <option value="Super Admin">Super Admin</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0B1F3A] text-[#B8BEC7] font-mono font-bold uppercase">
                <tr>
                  <th className="p-3 rounded-l-xl">User Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Institution</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 rounded-r-xl text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(184,190,199,0.1)]">
                {filteredUsers.map((usr) => (
                  <tr key={usr.id} className="hover:bg-[#0B1F3A]/50 transition-colors">
                    <td className="p-3 font-bold text-white flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#0047AB] flex items-center justify-center text-white text-xs font-bold">
                        {usr.name.charAt(0)}
                      </div>
                      {usr.name}
                    </td>
                    <td className="p-3 text-[#B8BEC7] font-mono">{usr.email}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#0047AB]/20 text-[#38BDF8]">
                        {usr.role}
                      </span>
                    </td>
                    <td className="p-3 text-[#B8BEC7]">{usr.institution || "N/A"}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        usr.status === "active" ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"
                      }`}>
                        {usr.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => toggleUserAdmin(usr.id)}
                        className="px-2.5 py-1 rounded bg-[#0B1F3A] hover:bg-[#13325B] text-white text-[11px] font-bold transition-colors border border-[rgba(184,190,199,0.2)]"
                      >
                        {usr.isAdmin ? "Remove Admin" : "Make Admin"}
                      </button>
                      <button
                        onClick={() => toggleUserStatus(usr.id)}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold transition-colors ${
                          usr.status === "active" ? "bg-rose-500/20 text-rose-300 hover:bg-rose-500/30" : "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                        }`}
                      >
                        {usr.status === "active" ? "Suspend" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ADMIN TAB 3: PUBLICATIONS MODERATION */}
      {activeAdminTab === "publications" && (
        <div className="bg-[#0F2747] border border-[rgba(184,190,199,0.25)] rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <h2 className="text-lg font-black text-white font-display border-b border-[rgba(184,190,199,0.2)] pb-4">
            Research Publications & Asset Moderation Queue
          </h2>

          <div className="space-y-3">
            {publications.map((pub) => (
              <div
                key={pub.id}
                className="p-4 rounded-2xl bg-[#0B1F3A] border border-[rgba(184,190,199,0.2)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#0047AB]/20 text-[#38BDF8]">
                      {pub.category}
                    </span>
                    <span className="text-xs text-[#B8BEC7]">Author: {pub.author}</span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-white mt-1">{pub.title}</h3>
                  <span className="text-xs font-mono text-emerald-400 mt-0.5 block">${pub.price}</span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold ${
                    pub.status === "Approved" ? "bg-emerald-500/20 text-emerald-400" : pub.status === "Pending" ? "bg-amber-500/20 text-amber-300" : "bg-rose-500/20 text-rose-400"
                  }`}>
                    {pub.status}
                  </span>

                  {pub.status !== "Approved" && (
                    <button
                      onClick={() => updatePubStatus(pub.id, "Approved")}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-bold"
                    >
                      Approve
                    </button>
                  )}

                  {pub.status !== "Flagged" && (
                    <button
                      onClick={() => updatePubStatus(pub.id, "Flagged")}
                      className="px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-bold"
                    >
                      Flag
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
