import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Send,
  User,
  Paperclip,
  CheckCheck,
  DollarSign,
  ShieldCheck,
  MessageSquare,
  Sparkles,
  FileText,
  Clock,
  Briefcase
} from "lucide-react";
import { UserAccount } from "../types";

export interface P2PContact {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  institution?: string;
  online: boolean;
  specialty?: string;
}

export interface P2PMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  isProposal?: boolean;
  proposalPrice?: number;
  proposalTitle?: string;
  isPaid?: boolean;
}

interface P2PChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialContact?: P2PContact | null;
  currentUser?: UserAccount | null;
  onOpenPayment: (price: number, title: string, providerName: string) => void;
}

const DEFAULT_CONTACTS: P2PContact[] = [
  {
    id: "c-01",
    name: "Dr. Alao Adebayo",
    role: "Senior Econometrician & SPSS Specialist",
    institution: "University of Lagos / LBS",
    online: true,
    specialty: "Data Analysis, Regression Modeling & Financial Time Series"
  },
  {
    id: "c-02",
    name: "Sasha Romanov, PhD",
    role: "Academic Writer & Research Proposal Specialist",
    institution: "Oxford Academic Network",
    online: true,
    specialty: "Systematic Literature Reviews & Thesis Composition"
  },
  {
    id: "c-03",
    name: "Dr. Chidi Okechukwu",
    role: "Biostatistician & Clinical Analyst",
    institution: "Imperial College London Alum",
    online: false,
    specialty: "R, Python, Survival Analysis & Medical Diagnostics"
  },
  {
    id: "c-04",
    name: "Prof. Elena Rostova",
    role: "Scholarship & Admissions Reviewer",
    institution: "Cambridge Scholar Hub",
    online: true,
    specialty: "SOP Audits, Research Grant Framing"
  }
];

export default function P2PChatModal({
  isOpen,
  onClose,
  initialContact,
  currentUser,
  onOpenPayment
}: P2PChatModalProps) {
  const [contacts] = useState<P2PContact[]>(DEFAULT_CONTACTS);
  const [activeContact, setActiveContact] = useState<P2PContact>(
    initialContact || DEFAULT_CONTACTS[0]
  );

  // Per-contact chat messages
  const [messagesMap, setMessagesMap] = useState<Record<string, P2PMessage[]>>({
    "c-01": [
      {
        id: "m-101",
        senderId: "c-01",
        senderName: "Dr. Alao Adebayo",
        text: "Hello! I reviewed your request regarding your Master's thesis dataset in SPSS and regression diagnostics. I can run the normality tests, VIF collinearity checks, and compile the APA tables for your research.",
        timestamp: "10:15 AM"
      },
      {
        id: "m-102",
        senderId: "c-01",
        senderName: "Dr. Alao Adebayo",
        text: "Here is a custom proposal for your SPSS Data Analysis milestone:",
        timestamp: "10:16 AM",
        isProposal: true,
        proposalTitle: "SPSS Quantitative Analysis & APA-7 Output Tables",
        proposalPrice: 85.00
      }
    ],
    "c-02": [
      {
        id: "m-201",
        senderId: "c-02",
        senderName: "Sasha Romanov, PhD",
        text: "Hi there! I assist students and researchers in structuring literature reviews and synthesizing complex academic studies. How can I support your project?",
        timestamp: "09:30 AM"
      }
    ]
  });

  const [inputMessage, setInputMessage] = useState("");
  const [showProposalForm, setShowProposalForm] = useState(false);
  const [proposalTitleInput, setProposalTitleInput] = useState("");
  const [proposalPriceInput, setProposalPriceInput] = useState("50");

  if (!isOpen) return null;

  const currentMessages = messagesMap[activeContact.id] || [
    {
      id: "init",
      senderId: activeContact.id,
      senderName: activeContact.name,
      text: `Hello! I am ${activeContact.name} (${activeContact.role}). Feel free to ask me questions about research collaboration, academic writing, or data analysis!`,
      timestamp: "Just now"
    }
  ];

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMsg: P2PMessage = {
      id: `msg-${Date.now()}`,
      senderId: currentUser?.id || "usr-me",
      senderName: currentUser?.name || "You (Scholar)",
      text: inputMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessagesMap((prev) => ({
      ...prev,
      [activeContact.id]: [...(prev[activeContact.id] || []), newMsg]
    }));

    setInputMessage("");

    // Simulate auto-reply from expert
    setTimeout(() => {
      const replyMsg: P2PMessage = {
        id: `reply-${Date.now()}`,
        senderId: activeContact.id,
        senderName: activeContact.name,
        text: `Thanks for your message! I am reviewing your research requirements and will attach the relevant sample methodology or project scope shortly.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessagesMap((prev) => ({
        ...prev,
        [activeContact.id]: [...(prev[activeContact.id] || []), replyMsg]
      }));
    }, 1500);
  };

  const handleSendCustomProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!proposalTitleInput || !proposalPriceInput) return;

    const price = parseFloat(proposalPriceInput);
    const newProp: P2PMessage = {
      id: `prop-${Date.now()}`,
      senderId: currentUser?.id || "usr-me",
      senderName: currentUser?.name || "You (Scholar)",
      text: `Created project milestone proposal: ${proposalTitleInput}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isProposal: true,
      proposalTitle: proposalTitleInput,
      proposalPrice: price
    };

    setMessagesMap((prev) => ({
      ...prev,
      [activeContact.id]: [...(prev[activeContact.id] || []), newProp]
    }));

    setProposalTitleInput("");
    setProposalPriceInput("50");
    setShowProposalForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-4xl h-[85vh] bg-[#0F2747] border border-[rgba(184,190,199,0.3)] rounded-3xl shadow-2xl text-white flex flex-col md:flex-row overflow-hidden relative"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-[#0B1F3A] hover:bg-[#13325B] text-[#B8BEC7] hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Contacts Sidebar */}
        <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-[rgba(184,190,199,0.2)] bg-[#0B1F3A]/90 flex flex-col shrink-0">
          <div className="p-4 border-b border-[rgba(184,190,199,0.15)]">
            <div className="flex items-center gap-2 mb-1">
              <MessageSquare className="w-4 h-4 text-[#38BDF8]" />
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                SCHOLAR MESSAGING
              </span>
            </div>
            <h3 className="text-base font-bold text-white">Direct Peer Chat</h3>
            <p className="text-[11px] text-[#B8BEC7]">Connect with experts, writers & data analysts.</p>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {contacts.map((contact) => {
              const isSelected = contact.id === activeContact.id;
              return (
                <button
                  key={contact.id}
                  onClick={() => setActiveContact(contact)}
                  className={`w-full text-left p-3 rounded-2xl transition-all flex items-start gap-3 cursor-pointer ${
                    isSelected
                      ? "bg-[#0047AB] text-white shadow-md border border-[#38BDF8]/40"
                      : "hover:bg-[#13325B]/50 text-[#B8BEC7]"
                  }`}
                >
                  <div className="relative shrink-0 mt-0.5">
                    <div className="w-9 h-9 rounded-full bg-slate-700 border border-slate-500/50 flex items-center justify-center font-bold text-white text-xs">
                      {contact.name.charAt(0)}
                    </div>
                    {contact.online && (
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0B1F3A]" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold truncate ${isSelected ? "text-white" : "text-white"}`}>
                        {contact.name}
                      </span>
                    </div>
                    <p className={`text-[11px] truncate ${isSelected ? "text-white/80" : "text-[#B8BEC7]"}`}>
                      {contact.role}
                    </p>
                    <p className="text-[10px] text-[#38BDF8] truncate mt-0.5 font-mono">
                      {contact.institution}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Chat Main Canvas */}
        <div className="flex-1 flex flex-col bg-[#0F2747] relative">
          {/* Active Contact Header */}
          <div className="p-4 border-b border-[rgba(184,190,199,0.2)] bg-[#0B1F3A]/60 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#0047AB] border border-[#38BDF8]/40 flex items-center justify-center font-black text-white text-sm">
                {activeContact.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-white">{activeContact.name}</h4>
                <p className="text-xs text-[#38BDF8]">{activeContact.role} • <span className="text-[#B8BEC7]">{activeContact.institution}</span></p>
              </div>
            </div>

            <button
              onClick={() => setShowProposalForm(!showProposalForm)}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <DollarSign className="w-3.5 h-3.5" />
              <span>Create Custom Proposal</span>
            </button>
          </div>

          {/* Proposal Creator Box Drawer */}
          <AnimatePresence>
            {showProposalForm && (
              <motion.form
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                onSubmit={handleSendCustomProposal}
                className="p-4 bg-[#0B1F3A] border-b border-emerald-500/30 space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-4 h-4" />
                    Propose Custom Research Service / Project Quote
                  </span>
                  <button type="button" onClick={() => setShowProposalForm(false)} className="text-[#B8BEC7] hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold text-[#B8BEC7] uppercase mb-1">Service Title / Scope</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Statistical Data Analysis in R & APA Tables"
                      value={proposalTitleInput}
                      onChange={(e) => setProposalTitleInput(e.target.value)}
                      className="w-full bg-[#0F2747] border border-[rgba(184,190,199,0.3)] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#B8BEC7] uppercase mb-1">Quote Price ($ USD)</label>
                    <input
                      type="number"
                      required
                      min="5"
                      value={proposalPriceInput}
                      onChange={(e) => setProposalPriceInput(e.target.value)}
                      className="w-full bg-[#0F2747] border border-[rgba(184,190,199,0.3)] rounded-xl px-3 py-2 text-xs text-white font-bold focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <span>Send Proposal into Chat</span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Messages Stream Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {currentMessages.map((msg) => {
              const isMe = msg.senderId === (currentUser?.id || "usr-me");

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                >
                  <div className="text-[10px] text-[#B8BEC7] mb-1 font-mono">
                    {msg.senderName} • {msg.timestamp}
                  </div>

                  <div
                    className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                      isMe
                        ? "bg-[#0047AB] text-white rounded-tr-none shadow-md border border-[#38BDF8]/30"
                        : "bg-[#0B1F3A] text-slate-100 rounded-tl-none border border-[rgba(184,190,199,0.2)]"
                    }`}
                  >
                    <p>{msg.text}</p>

                    {/* Interactive Custom Service Proposal Card */}
                    {msg.isProposal && msg.proposalPrice && (
                      <div className="mt-3 p-3 rounded-xl bg-[#0F2747] border border-emerald-500/40 space-y-2 text-left">
                        <div className="flex items-center justify-between text-emerald-400 font-bold text-xs">
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-3.5 h-3.5" />
                            Escrow Service Proposal
                          </span>
                          <span className="text-base font-black font-display">${msg.proposalPrice.toFixed(2)}</span>
                        </div>

                        <div className="text-xs font-extrabold text-white">{msg.proposalTitle}</div>
                        <p className="text-[11px] text-[#B8BEC7]">
                          Protected by Sterling Escrow. Payment released upon satisfactory delivery.
                        </p>

                        <button
                          onClick={() => onOpenPayment(msg.proposalPrice!, msg.proposalTitle!, activeContact.name)}
                          className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-bold text-xs shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>Accept & Pay via Escrow (${msg.proposalPrice.toFixed(2)})</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Chat Message Input Footer */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-[rgba(184,190,199,0.2)] bg-[#0B1F3A]/90 flex items-center gap-2">
            <button
              type="button"
              onClick={() => alert("Attachment feature: Upload draft PDFs, SPSS .sav, or dataset spreadsheets.")}
              className="p-2.5 rounded-xl bg-[#0F2747] hover:bg-[#13325B] text-[#B8BEC7] hover:text-white transition-colors cursor-pointer"
              title="Attach Research File / Draft"
            >
              <Paperclip className="w-4 h-4" />
            </button>

            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={`Message ${activeContact.name}...`}
              className="flex-1 bg-[#0F2747] border border-[rgba(184,190,199,0.3)] rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-[#B8BEC7]/60 focus:outline-none focus:border-[#0047AB]"
            />

            <button
              type="submit"
              className="p-2.5 rounded-xl bg-gradient-to-r from-[#0047AB] to-[#0066FF] hover:from-[#003888] hover:to-[#0047AB] text-white font-bold transition-all shadow-md cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
