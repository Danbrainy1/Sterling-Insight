import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BLUEPRINT_SECTIONS } from "../data/blueprints";
import {
  Compass,
  Briefcase,
  FileText,
  Cpu,
  ShieldAlert,
  Users,
  Workflow,
  GitBranch,
  Network,
  Database,
  Share2,
  Code,
  Key,
  Lock,
  CreditCard,
  ShoppingBag,
  GraduationCap,
  Brain,
  ShieldCheck,
  Layers,
  Smartphone,
  Settings,
  BarChart3,
  Layout,
  Palette,
  Trophy,
  AppWindow,
  TrendingUp,
  Coins,
  Search,
  Copy,
  Check,
  BookOpen,
  ArrowRight,
  Zap
} from "lucide-react";

// Helper to match string icons to actual components
const getIcon = (iconName: string, className: string = "w-5 h-5") => {
  switch (iconName) {
    case "Compass": return <Compass className={className} />;
    case "Briefcase": return <Briefcase className={className} />;
    case "FileText": return <FileText className={className} />;
    case "Cpu": return <Cpu className={className} />;
    case "ShieldAlert": return <ShieldAlert className={className} />;
    case "Users": return <Users className={className} />;
    case "Workflow": return <Workflow className={className} />;
    case "GitBranch": return <GitBranch className={className} />;
    case "Network": return <Network className={className} />;
    case "Database": return <Database className={className} />;
    case "Share2": return <Share2 className={className} />;
    case "Code": return <Code className={className} />;
    case "Key": return <Key className={className} />;
    case "Lock": return <Lock className={className} />;
    case "CreditCard": return <CreditCard className={className} />;
    case "ShoppingBag": return <ShoppingBag className={className} />;
    case "GraduationCap": return <GraduationCap className={className} />;
    case "Brain": return <Brain className={className} />;
    case "ShieldCheck": return <ShieldCheck className={className} />;
    case "Layers": return <Layers className={className} />;
    case "Smartphone": return <Smartphone className={className} />;
    case "Settings": return <Settings className={className} />;
    case "BarChart3": return <BarChart3 className={className} />;
    case "Layout": return <Layout className={className} />;
    case "Palette": return <Palette className={className} />;
    case "Trophy": return <Trophy className={className} />;
    case "AppWindow": return <AppWindow className={className} />;
    case "TrendingUp": return <TrendingUp className={className} />;
    case "Coins": return <Coins className={className} />;
    default: return <BookOpen className={className} />;
  }
};

interface BlueprintHubProps {
  theme?: string;
}

export default function BlueprintHub({ theme = "dark" }: BlueprintHubProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSectionId, setSelectedSectionId] = useState("vision");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const list = new Set(BLUEPRINT_SECTIONS.map((s) => s.category));
    return ["All", ...Array.from(list)];
  }, []);

  const filteredSections = useMemo(() => {
    return BLUEPRINT_SECTIONS.filter((s) => {
      const matchesSearch =
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (s.codeBlock && s.codeBlock.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = selectedCategory === "All" || s.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const activeSection = useMemo(() => {
    return (
      BLUEPRINT_SECTIONS.find((s) => s.id === selectedSectionId) ||
      filteredSections[0] ||
      BLUEPRINT_SECTIONS[0]
    );
  }, [selectedSectionId, filteredSections]);

  const handleCopyCode = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col lg:flex-row gap-5 bg-white dark:bg-[#0b1e3d] p-5 min-h-[700px] text-[#0b1e3d] dark:text-slate-100 rounded-3xl border border-[#cbd5e1] dark:border-[#1e3a8a] shadow-xl glow-cobalt"
    >
      {/* Sidebar Navigation */}
      <div className="w-full lg:w-80 flex flex-col gap-4 shrink-0 bg-[#f8fafc] dark:bg-[#071327] p-4 rounded-2xl border border-[#e2e8f0] dark:border-[#1e3a8a]">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-[#1d4ed8] dark:text-[#60a5fa] font-bold uppercase tracking-wider flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-[#1d4ed8] dark:text-[#60a5fa] animate-pulse" />
              SYSTEM SPECS
            </span>
            <span className="text-[9px] font-mono bg-[#1d4ed8]/10 text-[#1d4ed8] dark:bg-[#1e3a8a] dark:text-[#60a5fa] px-2 py-0.5 rounded-full font-bold">
              30 SPECS
            </span>
          </div>
          <h3 className="font-extrabold text-base text-[#0b1e3d] dark:text-white mt-1 flex items-center gap-2">
            Architecture Specs
          </h3>
          <p className="text-xs text-[#64748b] dark:text-slate-400 mt-0.5">
            Implementation specs & technical schemas.
          </p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#94a3b8]" />
          <input
            type="text"
            placeholder="Search all 30 chapters..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] rounded-xl pl-9 pr-3 py-2 text-xs text-[#0b1e3d] dark:text-white focus:outline-none focus:border-[#1d4ed8] dark:focus:border-[#2563eb]"
          />
        </div>

        {/* Categories Selector */}
        <div className="flex flex-wrap gap-1 pb-2 border-b border-[#e2e8f0] dark:border-[#1e3a8a]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                const matched = BLUEPRINT_SECTIONS.find(
                  (s) => (cat === "All" || s.category === cat)
                );
                if (matched) setSelectedSectionId(matched.id);
              }}
              className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#1d4ed8] text-white border-[#1d4ed8] shadow-xs"
                  : "bg-white dark:bg-[#0b1e3d] text-[#64748b] dark:text-slate-300 border-[#cbd5e1] dark:border-[#1e3a8a] hover:bg-[#e2e8f0] dark:hover:bg-[#112a52]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Chapters List */}
        <div className="flex-1 overflow-y-auto max-h-[480px] lg:max-h-[550px] space-y-1.5 pr-1 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-300">
          {filteredSections.length > 0 ? (
            filteredSections.map((section) => {
              const isActive = section.id === activeSection.id;
              return (
                <motion.button
                  key={section.id}
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedSectionId(section.id)}
                  className={`w-full text-left flex items-start gap-3 p-2.5 rounded-xl border transition-all cursor-pointer group ${
                    isActive
                      ? "bg-white dark:bg-[#112a52] border-[#1d4ed8] dark:border-[#2563eb] text-[#0b1e3d] dark:text-white shadow-md font-semibold glow-cobalt"
                      : "bg-transparent border-transparent text-[#64748b] dark:text-slate-300 hover:bg-[#e2e8f0]/40 dark:hover:bg-[#112a52]/40"
                  }`}
                >
                  <span className={`shrink-0 p-1.5 rounded-lg transition-colors ${
                    isActive ? "bg-[#1d4ed8] text-white" : "bg-[#cbd5e1]/30 dark:bg-[#1e3a8a]/50 text-[#1d4ed8] dark:text-[#60a5fa]"
                  }`}>
                    {getIcon(section.icon, "w-4 h-4")}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-bold truncate ${isActive ? "text-[#1d4ed8] dark:text-[#60a5fa]" : "text-[#0b1e3d] dark:text-slate-200"}`}>
                      {section.title}
                    </p>
                    <span className="text-[10px] text-[#64748b] dark:text-slate-400 block truncate">
                      {section.category}
                    </span>
                  </div>
                </motion.button>
              );
            })
          ) : (
            <div className="text-center py-8">
              <p className="text-xs text-[#94a3b8]">No specs matched your query.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="text-xs text-[#1d4ed8] dark:text-[#60a5fa] underline mt-2 font-bold cursor-pointer"
              >
                Clear search filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Viewer */}
      <div className="flex-1 flex flex-col bg-[#f8fafc] dark:bg-[#071327] p-6 rounded-2xl border border-[#e2e8f0] dark:border-[#1e3a8a] shadow-xs min-w-0">
        {/* Header Details */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#e2e8f0] dark:border-[#1e3a8a] pb-4 mb-5 gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-mono font-bold text-[#1d4ed8] dark:text-[#60a5fa] bg-[#1d4ed8]/10 dark:bg-[#1e3a8a] px-2.5 py-0.5 rounded-full border border-[#1d4ed8]/20">
                {activeSection.category}
              </span>
              <span className="text-[10px] text-[#94a3b8] font-mono">
                SEC_ID: {activeSection.id.toUpperCase()}
              </span>
            </div>
            <h2 className="text-xl font-extrabold text-[#0b1e3d] dark:text-white">
              {activeSection.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => handleCopyCode(activeSection.content + "\n\n" + (activeSection.codeBlock || ""), activeSection.id)}
              className="flex items-center gap-1.5 text-xs font-bold bg-white dark:bg-[#0b1e3d] hover:bg-[#f1f5f9] dark:hover:bg-[#112a52] text-[#0b1e3d] dark:text-white border border-[#cbd5e1] dark:border-[#1e3a8a] px-3.5 py-2 rounded-xl transition-colors cursor-pointer shadow-xs"
            >
              {copiedId === activeSection.id ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  Copied Specs!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" />
                  Copy Specs
                </>
              )}
            </button>
          </div>
        </div>

        {/* Documentation Content */}
        <div className="flex-1 space-y-5 max-h-[580px] overflow-y-auto pr-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-300">
          <div className="prose prose-slate dark:prose-invert max-w-none text-xs text-[#0b1e3d] dark:text-slate-200 space-y-3 leading-relaxed font-sans">
            {activeSection.content.split("\n\n").map((para, idx) => {
              if (para.startsWith("### ")) {
                return (
                  <h3 key={idx} className="text-sm font-bold text-[#0b1e3d] dark:text-white tracking-tight mt-4 mb-1 border-l-3 border-[#1d4ed8] pl-2.5">
                    {para.replace("### ", "")}
                  </h3>
                );
              }
              if (para.startsWith("#### ")) {
                return (
                  <h4 key={idx} className="text-xs font-bold text-[#1d4ed8] dark:text-[#60a5fa] uppercase tracking-wider mt-3 mb-1">
                    {para.replace("#### ", "")}
                  </h4>
                );
              }
              if (para.startsWith("- **") || para.startsWith("* **")) {
                const listItems = para.split("\n");
                return (
                  <ul key={idx} className="list-disc pl-5 space-y-1.5 my-2">
                    {listItems.map((item, i) => {
                      const cleanItem = item.replace(/^[-*]\s*/, "");
                      const boldMatch = cleanItem.match(/^\*\*(.*?)\*\*:(.*)/);
                      if (boldMatch) {
                        return (
                          <li key={i} className="text-[#0b1e3d] dark:text-slate-200">
                            <strong className="text-[#0b1e3d] dark:text-white font-bold">{boldMatch[1]}:</strong>
                            {boldMatch[2]}
                          </li>
                        );
                      }
                      return <li key={i} className="text-[#0b1e3d] dark:text-slate-200">{cleanItem}</li>;
                    })}
                  </ul>
                );
              }
              if (para.startsWith("`") && para.endsWith("`")) {
                return (
                  <code key={idx} className="block bg-[#e2e8f0]/60 dark:bg-[#112a52] font-mono text-[11px] text-[#1d4ed8] dark:text-[#60a5fa] px-2.5 py-1 rounded-lg border border-[#cbd5e1] dark:border-[#1e3a8a] my-1">
                    {para.replace(/`/g, "")}
                  </code>
                );
              }
              return <p key={idx} className="text-[#0b1e3d] dark:text-slate-200 leading-relaxed">{para}</p>;
            })}
          </div>

          {/* Technical Schema Payload */}
          {activeSection.codeBlock && (
            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#64748b] dark:text-slate-400 flex items-center gap-2">
                  <Code className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" />
                  Technical Blueprint Payload (JSON/SQL Schema)
                </span>
                <button
                  onClick={() => handleCopyCode(activeSection.codeBlock || "", `code-${activeSection.id}`)}
                  className="text-xs font-mono text-[#1d4ed8] dark:text-[#60a5fa] hover:underline flex items-center gap-1 font-bold cursor-pointer"
                >
                  {copiedId === `code-${activeSection.id}` ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      Copied Schema
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Code
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 bg-[#071327] border border-[#1e3a8a] rounded-xl overflow-x-auto text-[11px] font-mono text-cyan-300 leading-relaxed shadow-inner">
                <code>{activeSection.codeBlock}</code>
              </pre>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="mt-5 pt-3 border-t border-[#e2e8f0] dark:border-[#1e3a8a] flex justify-between items-center text-xs text-[#94a3b8]">
          <span>Sterling Insight Ltd • Multi-Tenant Specs</span>
          {BLUEPRINT_SECTIONS.findIndex((s) => s.id === activeSection.id) < BLUEPRINT_SECTIONS.length - 1 && (
            <button
              onClick={() => {
                const currentIndex = BLUEPRINT_SECTIONS.findIndex((s) => s.id === activeSection.id);
                const nextSection = BLUEPRINT_SECTIONS[currentIndex + 1];
                setSelectedSectionId(nextSection.id);
              }}
              className="flex items-center gap-1.5 text-[#1d4ed8] dark:text-[#60a5fa] hover:underline font-extrabold cursor-pointer"
            >
              Next Chapter
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
