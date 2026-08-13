import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Brain,
  Sparkles,
  Send,
  Trash2,
  Cpu,
  BookmarkCheck,
  FileSpreadsheet,
  GraduationCap,
  PenTool,
  Bot,
  User,
  Zap,
  ShieldCheck,
  Flame,
  Activity,
  Database
} from "lucide-react";
import { getSupabaseClient } from "../lib/supabase";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

interface Agent {
  id: string;
  name: string;
  title: string;
  icon: React.ReactNode;
  systemInstruction: string;
  placeholder: string;
  color: string;
  tagline: string;
  suggestions: string[];
}

interface AIEcosystemProps {
  theme?: string;
  searchQuery?: string;
}

export default function AIEcosystem({ theme = "dark", searchQuery = "" }: AIEcosystemProps) {
  const [selectedAgent, setSelectedAgent] = useState("research");
  const [messages, setMessages] = useState<Record<string, Message[]>>({
    research: [
      {
        id: "r1",
        sender: "ai",
        text: "Greetings scholar. I am your 3D Quantum AI Research Assistant. Select a suggestion below or submit a research query, and I will assist you in formulating statistical hypotheses, identifying econometric models, or outlining thesis methodologies.",
        timestamp: "Just Now"
      }
    ],
    admission: [
      {
        id: "ad1",
        sender: "ai",
        text: "Welcome. I am the AI Admission Assistant. Paste your personal statements, study plans, or university essay prompts for structural criteria matching and narrative optimization.",
        timestamp: "Just Now"
      }
    ],
    scholarship: [
      {
        id: "s1",
        sender: "ai",
        text: "Hello! I am the AI Scholarship Assistant. I analyze grant eligibility matrices, draft fellowship motivation statements, and review international award applications.",
        timestamp: "Just Now"
      }
    ],
    writing: [
      {
        id: "w1",
        sender: "ai",
        text: "Hello scholar. I am your AI Academic Writing Assistant. Share your abstracts or draft paragraphs and I will elevate their grammatical syntax, flow, and scholarly vocabulary.",
        timestamp: "Just Now"
      }
    ],
    dataset: [
      {
        id: "d1",
        sender: "ai",
        text: "Welcome. I am your AI Dataset Analysis Assistant. Describe your data variables or paste statistical outputs (like SPSS regression summaries or R diagnostics) and I will generate empirical interpretations.",
        timestamp: "Just Now"
      }
    ]
  });

  const [inputVal, setInputVal] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const agents: Record<string, Agent> = {
    research: {
      id: "research",
      name: "AI Research Assistant",
      title: "Research Methodology & Hypothesis Architect",
      icon: <Brain className="w-5 h-5 text-[#1d4ed8]" />,
      tagline: "Formulate quantitative structures, propose regression variables, and draft literature gaps.",
      color: "border-[#1d4ed8] bg-[#1d4ed8]/10 text-[#1d4ed8]",
      placeholder: "Ask me to formulate a hypothesis, structure a methodology, or find literature gaps...",
      suggestions: [
        "Suggest research topics on fintech & credit access in West Africa",
        "Formulate null & alternative hypotheses for hybrid learning efficacy",
        "Provide a structural outline for a Master's Thesis Literature Review"
      ],
      systemInstruction: "You are an elite academic solution architect and methodology expert. Guide the user in drafting research topics, defining problem statements, selecting statistical frameworks (SPSS, AMOS, SmartPLS), and formulating hypotheses. Always speak with deep scholarly authority, structured bullet-points, and precise scientific vocabulary."
    },
    admission: {
      id: "admission",
      name: "AI Admission Assistant",
      title: "Admissions Statement Auditor",
      icon: <GraduationCap className="w-5 h-5 text-[#2563eb]" />,
      tagline: "Optimize personal statements, Statement of Purpose (SOP) structures, and study intent reviews.",
      color: "border-[#2563eb] bg-[#2563eb]/10 text-[#2563eb]",
      placeholder: "Paste your Statement of Purpose (SOP) draft for an audit review...",
      suggestions: [
        "Audit my Master's SOP structure to make it highly persuasive",
        "Generate a strong study plan outline for a Chinese Government Scholarship admission",
        "Draft an inquiry email to a potential PhD supervisor in Computer Science"
      ],
      systemInstruction: "You are a professional Admissions Consultant guiding students to gain entry into competitive universities globally. Audit statements of purpose (SOPs), CVs, and letters of intent. Check for clarity, alignment with academic values, professional narrative arcs, and structure."
    },
    scholarship: {
      id: "scholarship",
      name: "AI Scholarship Assistant",
      title: "Fellowship & Grant Strategist",
      icon: <BookmarkCheck className="w-5 h-5 text-indigo-500" />,
      tagline: "Draft fellowship pitches, eligibility matching checklists, and application support documentation.",
      color: "border-indigo-500 bg-indigo-500/10 text-indigo-500",
      placeholder: "Ask me how to align your application with scholarship foundations...",
      suggestions: [
        "Draft a motivation letter for the Commonwealth Shared Scholarship",
        "Check typical eligibility requirements for Mastercard Foundation programs",
        "Create a checklist of required documents for Erasmus Mundus applications"
      ],
      systemInstruction: "You are a world-class Scholarship Advisor. Assist the user in drafting motivation letters, checking application eligibility checklists, and tailoring statements of interest to match specific award criteria."
    },
    writing: {
      id: "writing",
      name: "AI Academic Writing Assistant",
      title: "Journal Manuscript & Abstract Polisher",
      icon: <PenTool className="w-5 h-5 text-cyan-500" />,
      tagline: "Elevate grammatical syntax, refine scholarly vocabulary, and format abstract drafts.",
      color: "border-cyan-500 bg-cyan-500/10 text-cyan-500",
      placeholder: "Paste a draft paragraph to polish into a formal Q1-journal style...",
      suggestions: [
        "Elevate this text: 'We did a survey and found out that citizens don't trust local banks.'",
        "Format a standard structural abstract for a scientific paper",
        "Draft a response to journal reviewers asking to clarify the limitations of our study"
      ],
      systemInstruction: "You are a senior academic editor for high-impact scientific journals. Polish, rephrase, and review academic text to conform to academic style guides (APA, Harvard, IEEE, MLA). Enhance prose cohesion while preserving original arguments."
    },
    dataset: {
      id: "dataset",
      name: "AI Dataset Analysis Assistant",
      title: "Empirical Interpretation Engine",
      icon: <FileSpreadsheet className="w-5 h-5 text-[#1d4ed8]" />,
      tagline: "Translate statistical calculations (R-Square, ANOVA, Regression) into descriptive insight.",
      color: "border-[#1d4ed8] bg-[#1d4ed8]/10 text-[#1d4ed8]",
      placeholder: "Describe your variables or paste a statistical regression output...",
      suggestions: [
        "Explain SPSS regression statistics: R-Square = 0.72, Beta = 0.45, p-value = 0.001",
        "How should I structure the results section for an ANOVA test?",
        "Interpret a Pearson Correlation coefficient of -0.68 (p < 0.05)"
      ],
      systemInstruction: "You are an expert Applied Statistician and quantitative researcher. Help the user interpret SPSS, R, STATA, EViews, and Python data outputs. Write publication-ready statistical interpretations, explaining coefficients, p-values, model fits (R-squared), and significance thresholds."
    }
  };

  const currentAgent = agents[selectedAgent];

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, selectedAgent]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputVal;
    if (!textToSend.trim() || isLoading) return;

    setErrorMsg(null);
    setInputVal("");

    const userMsg: Message = {
      id: `m-usr-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => ({
      ...prev,
      [selectedAgent]: [...prev[selectedAgent], userMsg]
    }));

    setIsLoading(true);

    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gemini-3.5-flash",
          prompt: textToSend,
          systemInstruction: currentAgent.systemInstruction
        })
      });

      if (!response.ok) {
        throw new Error("Could not fetch Gemini response. Check server connection or API secrets.");
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      const aiMsg: Message = {
        id: `m-ai-${Date.now()}`,
        sender: "ai",
        text: data.text || "No response received.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };

      setMessages((prev) => ({
        ...prev,
        [selectedAgent]: [...prev[selectedAgent], aiMsg]
      }));

      // Async sync with Supabase chat logs if configured
      const client = getSupabaseClient();
      if (client) {
        try {
          await client.from('ai_chat_logs').insert([
            { agent_id: selectedAgent, sender_role: 'user', content: textToSend },
            { agent_id: selectedAgent, sender_role: 'assistant', content: aiMsg.text }
          ]);
        } catch (dbErr) {
          console.warn('Supabase chat log notice:', dbErr);
        }
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "An unexpected connection error occurred.");
      const errResponseMsg: Message = {
        id: `m-err-${Date.now()}`,
        sender: "ai",
        text: `⚠️ Connection Error: ${err.message || "Failed to query the AI Model. Please verify GEMINI_API_KEY under Settings > Secrets."}`,
        timestamp: "Just Now"
      };
      setMessages((prev) => ({
        ...prev,
        [selectedAgent]: [...prev[selectedAgent], errResponseMsg]
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages((prev) => ({
      ...prev,
      [selectedAgent]: [
        {
          id: `clr-${Date.now()}`,
          sender: "ai",
          text: `Chat session reset. Ask a new query to your ${currentAgent.name}.`,
          timestamp: "Just Now"
        }
      ]
    }));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-3xl overflow-hidden flex flex-col lg:flex-row h-[620px] shadow-xl glow-cobalt"
    >
      {/* Left Directory Sidebar - Cobalt Blue and Deep Navy */}
      <div className="w-full lg:w-72 shrink-0 bg-[#f8fafc] dark:bg-[#071327] p-4 border-b lg:border-b-0 lg:border-r border-[#e2e8f0] dark:border-[#1e3a8a] flex flex-col justify-between">
        <div className="space-y-4">
          <div className="pb-2 border-b border-[#e2e8f0] dark:border-[#1e3a8a]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-[#1d4ed8] dark:text-[#60a5fa] font-bold uppercase tracking-wider flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-[#1d4ed8] dark:text-[#60a5fa] animate-pulse" />
                QUANTUM AGENTS
              </span>
              <span className="text-[9px] font-mono bg-[#1d4ed8]/10 text-[#1d4ed8] dark:bg-[#1e3a8a] dark:text-[#60a5fa] px-2 py-0.5 rounded-full font-bold">
                5 ACTIVE
              </span>
            </div>
            <h3 className="font-extrabold text-sm text-[#0b1e3d] dark:text-white mt-1">
              Specialist AI Copilots
            </h3>
            <p className="text-[11px] text-[#64748b] dark:text-slate-400 mt-0.5">
              Select an agent tuned with specialized academic prompts.
            </p>
          </div>

          <div className="space-y-1.5">
            {Object.values(agents).map((agent) => {
              const isSelected = agent.id === selectedAgent;
              return (
                <motion.button
                  key={agent.id}
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setSelectedAgent(agent.id);
                    setErrorMsg(null);
                  }}
                  className={`w-full text-left p-2.5 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                    isSelected
                      ? "bg-white dark:bg-[#112a52] border-[#1d4ed8] dark:border-[#2563eb] shadow-md text-[#0b1e3d] dark:text-white font-semibold glow-cobalt"
                      : "bg-transparent border-transparent text-[#64748b] dark:text-slate-300 hover:bg-[#e2e8f0]/50 dark:hover:bg-[#112a52]/50"
                  }`}
                >
                  <span className={`p-2 rounded-xl shrink-0 transition-colors ${
                    isSelected ? "bg-[#1d4ed8] text-white shadow-xs" : "bg-[#cbd5e1]/30 dark:bg-[#1e3a8a]/50 text-[#1d4ed8] dark:text-[#60a5fa]"
                  }`}>
                    {agent.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-bold truncate ${isSelected ? "text-[#1d4ed8] dark:text-[#60a5fa]" : "text-[#0b1e3d] dark:text-slate-200"}`}>
                      {agent.name}
                    </p>
                    <span className="text-[10px] text-[#64748b] dark:text-slate-400 block truncate">
                      {agent.title}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="pt-3 border-t border-[#e2e8f0] dark:border-[#1e3a8a] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa] shrink-0" />
            <div className="min-w-0">
              <span className="text-[9px] text-[#64748b] dark:text-slate-400 block font-mono uppercase tracking-wide">MODEL PIPELINE</span>
              <span className="text-[10px] text-[#1d4ed8] dark:text-[#60a5fa] font-bold font-mono">Gemini 3.5 Flash</span>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        </div>
      </div>

      {/* Right Main Chat Area */}
      <div className="flex-1 flex flex-col bg-[#f8fafc] dark:bg-[#071327] justify-between">
        {/* Chat Stream Header */}
        <div className="px-5 py-3.5 border-b border-[#e2e8f0] dark:border-[#1e3a8a] bg-white dark:bg-[#0b1e3d] flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#1d4ed8]/10 border border-[#1d4ed8]/20">
              {currentAgent.icon}
            </div>
            <div>
              <h4 className="font-extrabold text-xs text-[#0b1e3d] dark:text-white flex items-center gap-2">
                {currentAgent.name}
                <span className="text-[9px] font-mono bg-[#1d4ed8]/10 text-[#1d4ed8] dark:bg-[#1e3a8a] dark:text-[#60a5fa] px-2 py-0.5 rounded-full font-bold">
                  VERIFIED AGENT
                </span>
              </h4>
              <p className="text-[11px] text-[#64748b] dark:text-slate-400 truncate max-w-md">
                {currentAgent.tagline}
              </p>
            </div>
          </div>
          <button
            onClick={handleClearChat}
            title="Clear Chat History"
            className="p-2 rounded-xl hover:bg-[#f1f5f9] dark:hover:bg-[#112a52] text-[#94a3b8] hover:text-rose-500 transition-all cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Message Feed Container */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 max-h-[440px] scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-300">
          <AnimatePresence>
            {messages[selectedAgent].map((msg) => {
              const isAI = msg.sender === "ai";
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex gap-3 max-w-[88%] ${isAI ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                >
                  <div className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold shadow-xs ${
                    isAI
                      ? "bg-[#1d4ed8] text-white border border-[#60a5fa]/30 glow-cobalt"
                      : "bg-[#cbd5e1] dark:bg-[#334155] text-[#0b1e3d] dark:text-white"
                  }`}>
                    {isAI ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>
                  <div className={`p-4 rounded-2xl text-xs leading-relaxed space-y-2 shadow-xs ${
                    isAI
                      ? "bg-white dark:bg-[#0b1e3d] border border-[#e2e8f0] dark:border-[#1e3a8a] text-[#0b1e3d] dark:text-slate-100"
                      : "bg-[#1d4ed8] text-white font-medium shadow-md"
                  }`}>
                    <div className="whitespace-pre-wrap font-sans text-xs">
                      {msg.text.split("\n\n").map((chunk, i) => {
                        if (chunk.startsWith("- ") || chunk.startsWith("* ")) {
                          return (
                            <ul key={i} className="list-disc pl-4 space-y-1 my-1">
                              {chunk.split("\n").map((li, j) => (
                                <li key={j}>{li.replace(/^[-*]\s*/, "")}</li>
                              ))}
                            </ul>
                          );
                        }
                        return <p key={i}>{chunk}</p>;
                      })}
                    </div>
                    <span className={`text-[9px] block text-right font-mono ${isAI ? "text-[#94a3b8]" : "text-blue-100"}`}>
                      {msg.timestamp}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {isLoading && (
            <div className="flex gap-3 max-w-[85%] mr-auto">
              <div className="w-8 h-8 rounded-xl bg-[#1d4ed8] text-white flex items-center justify-center animate-spin">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="bg-white dark:bg-[#0b1e3d] border border-[#e2e8f0] dark:border-[#1e3a8a] text-[#64748b] dark:text-slate-300 p-4 rounded-2xl text-xs flex items-center gap-2">
                <span>Formulating response with Gemini 3.5...</span>
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-[#1d4ed8] rounded-full animate-bounce delay-100" />
                  <span className="w-1.5 h-1.5 bg-[#1d4ed8] rounded-full animate-bounce delay-200" />
                  <span className="w-1.5 h-1.5 bg-[#1d4ed8] rounded-full animate-bounce delay-300" />
                </span>
              </div>
            </div>
          )}

          <div ref={scrollRef} />
        </div>

        {/* Input Footer */}
        <div className="p-4 border-t border-[#e2e8f0] dark:border-[#1e3a8a] bg-white dark:bg-[#0b1e3d] space-y-3">
          {/* Quick Suggestions Pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {currentAgent.suggestions.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(sug)}
                className="text-[11px] font-semibold bg-[#f1f5f9] dark:bg-[#112a52] border border-[#cbd5e1] dark:border-[#1e3a8a] hover:bg-[#e2e8f0] dark:hover:bg-[#1e3a8a] text-[#0b1e3d] dark:text-slate-200 px-3 py-1.5 rounded-full whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                💡 {sug}
              </button>
            ))}
          </div>

          {/* User Input Field */}
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder={currentAgent.placeholder}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              disabled={isLoading}
              className="w-full bg-[#f8fafc] dark:bg-[#071327] border border-[#cbd5e1] dark:border-[#334155] rounded-xl pl-4 pr-12 py-3 text-xs text-[#0b1e3d] dark:text-white focus:outline-none focus:border-[#1d4ed8] dark:focus:border-[#2563eb] disabled:opacity-50 transition-colors"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputVal.trim() || isLoading}
              className="absolute right-2 p-2 bg-[#1d4ed8] hover:bg-[#1e40af] text-white disabled:opacity-40 rounded-lg transition-colors flex items-center justify-center cursor-pointer shadow-xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
