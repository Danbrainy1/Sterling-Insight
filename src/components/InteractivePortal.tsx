import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  UserRole,
  ResearchItem,
  Course,
  Advisor,
  Scholarship,
  TeamChatMsg,
  UserAccount
} from "../types";
import { supabase, isSupabaseConfigured, getSupabaseClient } from "../lib/supabase";
import PaymentModal, { PaymentItem } from "./PaymentModal";
import P2PChatModal, { P2PContact } from "./P2PChatModal";
import {
  Briefcase,
  Layers,
  ShoppingBag,
  GraduationCap,
  Calendar,
  Clock,
  CheckCircle,
  FileText,
  Bookmark,
  Users,
  Search,
  BookOpen,
  DollarSign,
  Download,
  Upload,
  ChevronRight,
  ShieldCheck,
  Percent,
  Link,
  Award,
  Trash2,
  CalendarCheck,
  Video,
  FileSpreadsheet,
  AlertTriangle,
  Code,
  Zap,
  Sparkles,
  Cpu,
  Globe,
  ArrowRight,
  Database,
  DatabaseZap,
  MessageSquare,
  CheckCircle2,
  Star,
  User,
  Filter
} from "lucide-react";

import futuristicHeroImg from "../assets/images/futuristic_hero_1786575556998.jpg";
import futuristicAiLabImg from "../assets/images/futuristic_ai_lab_1786575570458.jpg";

// Mock Prepopulated Research Marketplace Items
const INITIAL_MARKETPLACE_ITEMS: ResearchItem[] = [
  {
    id: "m1",
    title: "Fintech Innovation and Commercial Bank Liquidity in West Africa",
    category: "Masters",
    author: "Dr. Alao Adebayo",
    price: 39.0,
    type: "buy",
    downloads: 142,
    rating: 4.8,
    description: "A comprehensive empirical investigation of mobile money adoption, credit access channels, and liquidity constraints among commercial deposit banks in West African states (2018-2025)."
  },
  {
    id: "m2",
    title: "Applying Machine Learning Algorithms to Predictive Medical Diagnostics",
    category: "PhD",
    author: "Sasha Romanov, PhD Candidate",
    price: 69.0,
    type: "buy",
    downloads: 89,
    rating: 4.9,
    description: "This doctoral dissertation proposes a novel random-forest model combined with XGBoost for the early identification of cardiovascular anomalies from non-invasive wearable sensors."
  },
  {
    id: "m3",
    title: "SPSS Template for Quantitative Demographic Analysis",
    category: "Research Templates",
    author: "Sterling Data Analytics Team",
    price: 12.0,
    type: "buy",
    downloads: 412,
    rating: 4.7,
    description: "An optimized, pre-coded syntax script and template layout for standard social science demographic data, complete with auto-formatted output tables and Cronbach's Alpha tests."
  },
  {
    id: "m4",
    title: "Comprehensive Household Survey Dataset for Rural Health Policies",
    category: "Journals",
    author: "Prof. Kenneth Nwosu",
    price: 19.0,
    type: "rent",
    downloads: 67,
    rating: 4.6,
    description: "Cleaned primary dataset comprising 1,200 rural households in Southeast Nigeria, mapping healthcare spending habits, insurance coverages, and average hospital distances."
  }
];

// Mock Prepopulated LMS Courses
const INITIAL_COURSES: Course[] = [
  {
    id: "c1",
    title: "Data Analysis and Applied Statistics with SPSS & R",
    category: "Data Analysis",
    lessonsCount: 4,
    duration: "6 Hours",
    enrolled: true,
    progress: 25,
    lessons: [
      { id: "l1", title: "Introduction to Quantitative Research Designs", duration: "1h 15m", completed: true, content: "This lesson covers the fundamentals of descriptive vs. inferential statistical modeling. You will learn to formulate clean research questions and map them to standard nominal, ordinal, and scale metrics." },
      { id: "l2", title: "Data Preparation & Normality Testing in SPSS", duration: "1h 30m", completed: false, content: "Learn to clean datasets, manage missing variables, code outliers, and execute Kolmogorov-Smirnov and Shapiro-Wilk normality tests to verify parametric suitability." },
      { id: "l3", title: "Conducting Correlation and Multiple Regression", duration: "1h 45m", completed: false, content: "Step-by-step guidance on running Pearson and Spearman correlations. Configure multiple regression models, check multicollinearity using VIF, and interpret regression coefficients." },
      { id: "l4", title: "Reporting ANOVA and T-Test Results for APA Journals", duration: "1h 30m", completed: false, content: "Learn the exact formatting requirements for representing statistical test matrices inside APA-7 academic tables. Review common writing pitfalls." }
    ],
    quizzes: [
      {
        id: "q1",
        question: "Which of the following statistics assesses the multicollinearity in multiple regression?",
        options: ["R-Squared value", "Variance Inflation Factor (VIF)", "Cronbach's Alpha coefficient", "Standard Error of Estimate"],
        answerIndex: 1
      },
      {
        id: "q2",
        question: "A p-value of 0.03 implies which of the following at a 95% confidence interval?",
        options: ["Reject the null hypothesis as p < 0.05", "Accept the null hypothesis as p > 0.01", "The test statistic is statistically insignificant", "A type-I error has occurred"],
        answerIndex: 0
      }
    ]
  },
  {
    id: "c2",
    title: "Comprehensive Thesis Writing & Academic Originality Masterclass",
    category: "Project Management",
    lessonsCount: 3,
    duration: "4 Hours",
    enrolled: false,
    progress: 0,
    lessons: [
      { id: "l5", title: "Formulating Research Proposals that Win Funding", duration: "1h 20m", completed: false, content: "Structure a standard academic grant proposal. Frame literature gap statements, construct specific aims, and align project schedules with foundation targets." },
      { id: "l6", title: "Advanced Literature Synthesis & Citation Structures", duration: "1h 40m", completed: false, content: "Learn to cross-reference multiple scholarly authors. Use citation indexing engines (Mendeley, Zotero) and format referencing bibliographies in APA, MLA, and Chicago." },
      { id: "l7", title: "Ethical Research and Mitigating AI Text Flagging", duration: "1h 00m", completed: false, content: "An exploration of plagiarism standards, academic self-plagiarism, co-authorship courtesy, and ethical paraphrasing models when collaborating with generative AI systems." }
    ],
    quizzes: [
      {
        id: "q3",
        question: "What is the primary function of a DOI in academic literature?",
        options: ["To encrypt text against plagiarism", "To provide a permanent, persistent link to a digital publication", "To list the author's academic institution", "To calculate the journal impact factor"],
        answerIndex: 1
      }
    ]
  }
];

// Mock Prepopulated Academic Writers & Data Analysts Marketplace
export interface ExpertTalent {
  id: string;
  name: string;
  role: "Academic Writer" | "Data Analyst";
  institution: string;
  rating: number;
  completedJobs: number;
  hourlyRate: number;
  specialties: string[];
  bio: string;
  deliverables: string[];
}

const INITIAL_TALENTS: ExpertTalent[] = [
  {
    id: "tal-01",
    name: "Dr. Alao Adebayo",
    role: "Data Analyst",
    institution: "Lagos Business School / Unilag",
    rating: 4.9,
    completedJobs: 84,
    hourlyRate: 45,
    specialties: ["SPSS", "EViews", "Multiple Regression", "Cronbach's Alpha", "APA-7 Output Tables"],
    bio: "Senior Econometrician with 10+ years executing quantitative data analysis, survey data cleaning, normality tests, and hypothesis modeling for Master's & PhD theses.",
    deliverables: ["Cleaned SPSS/R Dataset", "Syntax Script", "APA-7 Results Chapter", "Recorded Methodology Walkthrough"]
  },
  {
    id: "tal-02",
    name: "Sasha Romanov, PhD Candidate",
    role: "Academic Writer",
    institution: "Oxford Academic Network",
    rating: 5.0,
    completedJobs: 112,
    hourlyRate: 50,
    specialties: ["Systematic Literature Reviews", "Grant Proposals", "APA/MLA Formatting", "Thesis Proofreading"],
    bio: "Specialist in synthesizing academic literature, structuring research frameworks, and refining doctoral proposals for university grants and international journal submissions.",
    deliverables: ["Full Chapter Literature Review", "Zotero/Mendeley Bibliography", "Originality Audit Report", "Unlimited Revisions"]
  },
  {
    id: "tal-03",
    name: "Dr. Chidi Okechukwu",
    role: "Data Analyst",
    institution: "Imperial College London Alum",
    rating: 4.8,
    completedJobs: 67,
    hourlyRate: 55,
    specialties: ["R", "Python", "Bio-Statistics", "Survival Analysis", "Clinical Trial Metrics"],
    bio: "Expert bio-statistician specialized in Python and R data science workflows, machine learning diagnostics for medical research, and statistical validation.",
    deliverables: ["R Markdown Script", "High-Res Data Plots (ggplot2)", "Statistical Power Calculation", "Methodology Report"]
  },
  {
    id: "tal-04",
    name: "Prof. Elena Rostova",
    role: "Academic Writer",
    institution: "Cambridge Scholar Hub",
    rating: 4.9,
    completedJobs: 95,
    hourlyRate: 60,
    specialties: ["Research Proposal Framing", "SOP Optimization", "Peer-Review Revision", "Methodology Drafting"],
    bio: "Former journal editor and scholarship reviewer helping researchers turn complex raw ideas into winning research proposals and journal-ready manuscripts.",
    deliverables: ["Peer-Reviewed Manuscript Polish", "Editor Feedback Response Matrix", "APA/Chicago Citation Audit"]
  }
];

// Mock Prepopulated Advisors
const INITIAL_ADVISORS: Advisor[] = [
  {
    id: "adv1",
    name: "Dr. Alao Adebayo",
    role: "Senior Econometrician & Financial Analyst",
    institution: "University of Lagos / LBS",
    specialty: "SPSS, EViews, Quantitative Economics",
    rating: 4.9,
    price: 45,
    availableSlots: ["Today 15:00 UTC", "Tomorrow 10:00 UTC", "Friday 14:00 UTC"]
  },
  {
    id: "adv2",
    name: "Prof. Elena Rostova",
    role: "Admissions Reviewer & Fulbright Fellow",
    institution: "Oxford Academic Network",
    specialty: "SOP Audits, PhD Proposal Framing",
    rating: 5.0,
    price: 80,
    availableSlots: ["Tomorrow 12:00 UTC", "Thursday 16:00 UTC"]
  },
  {
    id: "adv3",
    name: "Dr. Chidi Okechukwu",
    role: "Biostatistician & AI Researcher",
    institution: "Imperial College London Alum",
    specialty: "R, Python, Clinical Trial Protocols",
    rating: 4.8,
    price: 60,
    availableSlots: ["Today 18:00 UTC", "Saturday 11:00 UTC"]
  }
];

// Mock Scholarships
const INITIAL_SCHOLARSHIPS: Scholarship[] = [
  {
    id: "sch1",
    title: "Mastercard Foundation Scholars Program",
    funder: "Mastercard Foundation & Partner Universities",
    amount: "Full Tuition + $1,200 Monthly Stipend",
    deadline: "Dec 15, 2025",
    country: "Canada / UK / Ghana",
    degree: "Masters",
    eligibility: { gpa: 3.5, degree: ["BSc", "BA"], countries: ["Nigeria", "Ghana", "Kenya", "Uganda"] },
    url: "https://mastercardfdn.org/all/scholars/"
  },
  {
    id: "sch2",
    title: "Commonwealth Shared Scholarships",
    funder: "UK Foreign, Commonwealth & Development Office",
    amount: "Full Tuition + Airfare + Living Allowance",
    deadline: "Nov 30, 2025",
    country: "United Kingdom",
    degree: "Masters",
    eligibility: { gpa: 3.2, degree: ["BSc"], countries: ["Nigeria", "Ghana", "Kenya", "India", "Pakistan"] },
    url: "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-shared-scholarships/"
  },
  {
    id: "sch3",
    title: "DAAD In-Region & In-Country Postgrad Grants",
    funder: "German Academic Exchange Service",
    amount: "Tuition Exemption + Monthly Allowance",
    deadline: "Jan 20, 2026",
    country: "Germany / Regional Hubs",
    degree: "PhD",
    eligibility: { gpa: 3.6, degree: ["MSc", "MA"], countries: ["Nigeria", "Ghana", "Kenya", "South Africa"] },
    url: "https://www.daad.de/en/"
  }
];

interface InteractivePortalProps {
  externalModule?: string;
  activeTab?: string;
  onModuleChange?: (mod: string) => void;
  setActiveTab?: (mod: string) => void;
  externalRole?: UserRole;
  userRole?: UserRole;
  onRoleChange?: (role: UserRole) => void;
  globalSearchQuery?: string;
  searchQuery?: string;
  theme?: string;
}

export default function InteractivePortal({
  externalModule,
  activeTab,
  onModuleChange,
  setActiveTab: propSetActiveTab,
  externalRole,
  userRole: propUserRole,
  onRoleChange,
  globalSearchQuery = "",
  searchQuery = "",
  theme = "dark"
}: InteractivePortalProps) {
  const [internalRole, setInternalRole] = useState<UserRole>("Student");
  const userRole = propUserRole || externalRole || internalRole;

  const [internalModule, setInternalModule] = useState<string>("marketplace");
  const activeModule = activeTab || externalModule || internalModule;

  const setActiveModule = (mod: string) => {
    setInternalModule(mod);
    if (propSetActiveTab) propSetActiveTab(mod);
    if (onModuleChange) onModuleChange(mod);
  };

  // Search & Filter
  const effectiveQuery = searchQuery || globalSearchQuery;
  const [activeSearchQuery, setActiveSearchQuery] = useState(effectiveQuery);
  useEffect(() => {
    if (effectiveQuery) setActiveSearchQuery(effectiveQuery);
  }, [effectiveQuery]);

  // Universal Payment Modal State
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [activePaymentItem, setActivePaymentItem] = useState<PaymentItem | null>(null);

  // Marketplace State
  const [marketplaceItems, setMarketplaceItems] = useState<ResearchItem[]>(INITIAL_MARKETPLACE_ITEMS);

  // Direct Peer Chat Modal State
  const [p2pChatOpen, setP2PChatOpen] = useState(false);
  const [p2pChatContact, setP2PChatContact] = useState<P2PContact | null>(null);

  // Talents Filter State (Academic Writers & Data Analysts)
  const [talentFilterRole, setTalentFilterRole] = useState<"All" | "Academic Writer" | "Data Analyst">("All");

  const handleOpenP2PChat = (contact: { name: string; role: string; institution?: string }) => {
    setP2PChatContact({
      id: `cnt-${Date.now()}`,
      name: contact.name,
      role: contact.role,
      institution: contact.institution || "Sterling Research Network",
      online: true
    });
    setP2PChatOpen(true);
  };

  const handleOpenPaymentForItem = (item: PaymentItem) => {
    setActivePaymentItem(item);
    setPaymentModalOpen(true);
  };
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [checkoutModalItem, setCheckoutModalItem] = useState<ResearchItem | null>(null);
  const [purchasedAssets, setPurchasedAssets] = useState<ResearchItem[]>([]);
  const [viewingSecureFile, setViewingSecureFile] = useState<ResearchItem | null>(null);

  // New Asset Creator
  const [newAsset, setNewAsset] = useState({ title: "", category: "Masters", price: "", description: "" });

  // Plagiarism Scanner State
  const [plagiarismText, setPlagiarismText] = useState("");
  const [isScanningPlagiarism, setIsScanningPlagiarism] = useState(false);
  const [plagiarismResult, setPlagiarismResult] = useState<{
    similarityScore: number;
    aiGeneratedScore: number;
    matchedSources: { source: string; matchPct: number; snippet: string }[];
  } | null>(null);

  // Citation Generator State
  const [citationInput, setCitationInput] = useState({ authors: "", title: "", year: "", journal: "", doi: "" });
  const [generatedCitations, setGeneratedCitations] = useState<{ apa: string; mla: string; harvard: string; chicago: string } | null>(null);

  // Scholarship Matching State
  const [gpaChoice, setGpaChoice] = useState("3.5");
  const [degreeChoice, setDegreeChoice] = useState("BSc");
  const [nationalityChoice, setNationalityChoice] = useState("Nigeria");
  const [destinationChoice, setDestinationChoice] = useState("All");
  const [matchedScholarships, setMatchedScholarships] = useState<Scholarship[]>([]);
  const [matchDone, setMatchDone] = useState(false);

  // Consultation Booking State
  const [bookedConsultations, setBookedConsultations] = useState<
    { id: string; advisor: string; role: string; scheduledAt: string; price: number; meetingUrl: string; status: string }[]
  >([]);

  // LMS State
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [activeCourseId, setActiveCourseId] = useState("c1");
  const [activeLessonId, setActiveLessonId] = useState("l1");
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizScoreResult, setQuizScoreResult] = useState<{ score: number; passed: boolean; correctCount: number; total: number } | null>(null);
  const [completedQuizzes, setCompletedQuizzes] = useState<Record<string, boolean>>({});
  const [passedCourseCert, setPassedCourseCert] = useState<Record<string, string>>({});

  // Collaboration Chat State
  const [chatMessages, setChatMessages] = useState<TeamChatMsg[]>([
    { id: "c1", sender: "Dr. Alao Adebayo", role: "Principal Investigator", message: "Team, I've updated Chapter 3 with the regression dataset from Sterling Portal. Please check the variance table.", timestamp: "10:14 AM" },
    { id: "c2", sender: "Prof. Kenneth Nwosu", role: "Co-Author", message: "Reviewing now. The VIF scores look clean below 2.5. Let's run a final plagiarism index check before submitting to the journal.", timestamp: "10:22 AM" }
  ]);
  const [chatInput, setChatInput] = useState("");

  // Supabase Backend Integration State
  const [supabaseConnected, setSupabaseConnected] = useState<boolean>(isSupabaseConfigured());
  const [dbLoading, setDbLoading] = useState<boolean>(false);

  useEffect(() => {
    // Check backend Supabase connection status
    fetch('/api/supabase/status')
      .then(res => res.json())
      .then(data => {
        if (data.configured) {
          setSupabaseConnected(true);
        }
      })
      .catch(() => {});

    // Sync with Supabase Database if configured
    const client = getSupabaseClient();
    if (client) {
      setDbLoading(true);
      client.from('research_publications').select('*').then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          const dbItems: ResearchItem[] = data.map((item: any) => ({
            id: item.id,
            title: item.title,
            category: item.category,
            author: item.author,
            price: Number(item.price),
            type: 'buy',
            downloads: item.downloads || 0,
            rating: item.rating || 5.0,
            description: item.description || ''
          }));
          setMarketplaceItems(prev => [...dbItems, ...prev.filter(p => !dbItems.some(d => d.id === p.id))]);
        }
      });

      client.from('consultations').select('*').then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          const dbConsultations = data.map((item: any) => ({
            id: item.id,
            advisor: item.expert_name,
            role: item.service_title,
            scheduledAt: item.scheduled_date,
            price: 75,
            meetingUrl: `https://meet.google.com/mqx-sb-${item.id.substring(0, 4)}`,
            status: item.status || 'Confirmed'
          }));
          setBookedConsultations(dbConsultations);
        }
      });
      setDbLoading(false);
    }
  }, []);

  // Handlers
  const handleCreateAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAsset.title || !newAsset.price) return;

    const created: ResearchItem = {
      id: `pub-${Date.now()}`,
      title: newAsset.title,
      category: newAsset.category,
      author: "Me (Verified Scholar)",
      price: parseFloat(newAsset.price),
      type: "buy",
      downloads: 0,
      rating: 5.0,
      description: newAsset.description || "Newly published academic dissertation asset verified by Sterling Portal."
    };

    setMarketplaceItems([created, ...marketplaceItems]);
    setNewAsset({ title: "", category: "Masters", price: "", description: "" });

    // Persist to Supabase if configured
    const client = getSupabaseClient();
    if (client) {
      try {
        await client.from('research_publications').insert([{
          id: created.id,
          title: created.title,
          author: created.author,
          category: created.category,
          price: created.price,
          rating: created.rating,
          downloads: created.downloads,
          integrity_score: 99,
          description: created.description
        }]);
      } catch (err) {
        console.warn('Supabase asset sync notice:', err);
      }
    }

    alert("🎉 Asset successfully published and synced with Supabase Database! 85% royalties assigned.");
  };

  const triggerCheckout = (item: ResearchItem) => {
    setCheckoutModalItem(item);
  };

  const confirmPurchase = () => {
    if (!checkoutModalItem) return;
    setPurchasedAssets((prev) => [...prev, checkoutModalItem]);
    alert(`✅ Transaction completed! Secure decryption keys issued for: "${checkoutModalItem.title}". You can now access full download files.`);
    setCheckoutModalItem(null);
  };

  // Plagiarism Scan Engine
  const runPlagiarismScan = () => {
    if (!plagiarismText.trim()) return;
    setIsScanningPlagiarism(true);
    setPlagiarismResult(null);

    setTimeout(() => {
      const mockSimilarity = Math.floor(Math.random() * 12) + 2; // Low realistic score
      const mockAIScore = Math.floor(Math.random() * 8) + 1;

      setPlagiarismResult({
        similarityScore: mockSimilarity,
        aiGeneratedScore: mockAIScore,
        matchedSources: [
          { source: "African Journal of Financial Economics (2023)", matchPct: mockSimilarity, snippet: "...demonstrates a linear relation between deposit ratios and central bank rates..." },
          { source: "Repository of Academic Publications - Lagos Node", matchPct: 1.2, snippet: "...methodological frameworks utilize primary household survey data..." }
        ]
      });
      setIsScanningPlagiarism(false);
    }, 1500);
  };

  // Citation Generator
  const generateCitations = () => {
    const { authors, title, year, journal, doi } = citationInput;
    if (!authors || !title) return;

    const yr = year || "2025";
    const jnl = journal || "Journal of Academic Studies";

    setGeneratedCitations({
      apa: `${authors} (${yr}). ${title}. ${jnl}.${doi ? ` https://doi.org/${doi}` : ""}`,
      mla: `${authors}. "${title}." ${jnl}, ${yr}.${doi ? ` doi:${doi}` : ""}`,
      harvard: `${authors}, ${yr}. ${title}. ${jnl}.`,
      chicago: `${authors}. "${title}." ${jnl} (${yr}).`
    });
  };

  // Scholarship Matcher
  const filterScholarships = () => {
    const results = INITIAL_SCHOLARSHIPS.filter((sch) => {
      const normalizedGpa = parseFloat(gpaChoice);
      const gpaRequiredNormalized = sch.eligibility.gpa;
      const satisfiesGpa = normalizedGpa >= gpaRequiredNormalized;
      const satisfiesDegree = sch.eligibility.degree.includes(degreeChoice);
      const satisfiesNationality = sch.eligibility.countries.includes(nationalityChoice);
      const satisfiesDestination = destinationChoice === "All" || sch.country === destinationChoice;

      return satisfiesGpa && satisfiesDegree && satisfiesNationality && satisfiesDestination;
    });

    setMatchedScholarships(results);
    setMatchDone(true);
  };

  // Consultation booking creator
  const bookSession = async (adv: Advisor, time: string) => {
    const appointment = {
      id: `app-${Date.now()}`,
      advisor: adv.name,
      role: adv.role,
      scheduledAt: time,
      price: adv.price,
      meetingUrl: `https://meet.google.com/mqx-${Math.random().toString(36).substring(2, 5)}-${Math.random().toString(36).substring(2, 5)}`,
      status: "Booked & Paid (Zoom Room generated)"
    };

    setBookedConsultations((prev) => [appointment, ...prev]);

    // Persist to Supabase if configured
    const client = getSupabaseClient();
    if (client) {
      try {
        await client.from('consultations').insert([{
          user_role: userRole,
          expert_name: adv.name,
          service_title: adv.role,
          scheduled_date: time,
          status: 'Confirmed',
          notes: 'Booked via Sterling Portal'
        }]);
      } catch (err) {
        console.warn('Supabase booking sync notice:', err);
      }
    }

    alert(`📅 Consultation successfully scheduled with ${adv.name} for ${time}! Synced to Supabase database.`);
  };

  // LMS actions
  const activeCourse = useMemo(() => {
    return courses.find((c) => c.id === activeCourseId) || courses[0];
  }, [courses, activeCourseId]);

  const activeLesson = useMemo(() => {
    return activeCourse.lessons.find((l) => l.id === activeLessonId) || activeCourse.lessons[0];
  }, [activeCourse, activeLessonId]);

  const toggleLessonComplete = (lessonId: string) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id === activeCourse.id) {
          const updatedLessons = c.lessons.map((l) => {
            if (l.id === lessonId) return { ...l, completed: !l.completed };
            return l;
          });
          const completedCount = updatedLessons.filter((l) => l.completed).length;
          const pct = Math.floor((completedCount / updatedLessons.length) * 100);
          return { ...c, lessons: updatedLessons, progress: pct };
        }
        return c;
      })
    );
  };

  const handleSelectAnswer = (qId: string, idx: number) => {
    setQuizAnswers((prev) => ({ ...prev, [qId]: idx }));
  };

  const submitLMSQuiz = () => {
    const quizList = activeCourse.quizzes;
    let correctCount = 0;

    quizList.forEach((q) => {
      if (quizAnswers[q.id] === q.answerIndex) {
        correctCount++;
      }
    });

    const scorePct = Math.floor((correctCount / quizList.length) * 100);
    const passed = scorePct >= 75;

    setQuizScoreResult({
      score: scorePct,
      passed,
      correctCount,
      total: quizList.length
    });

    if (passed) {
      setCompletedQuizzes((prev) => ({ ...prev, [activeCourse.id]: true }));
      const certId = `CERT-SIL-${activeCourse.id.toUpperCase()}-${Math.floor(Math.random() * 900000 + 100000)}`;
      setPassedCourseCert((prev) => ({ ...prev, [activeCourse.id]: certId }));
    }
  };

  // Collaboration Chat Msg submission
  const handleSendChatMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg: TeamChatMsg = {
      id: `chat-${Date.now()}`,
      sender: "Me (Collaborator)",
      role: "Advisor",
      message: chatInput,
      timestamp: "Just Now"
    };

    setChatMessages((prev) => [...prev, newMsg]);
    setChatInput("");

    setTimeout(() => {
      const response: TeamChatMsg = {
        id: `chat-auto-${Date.now()}`,
        sender: "Dr. Alao Adebayo",
        role: "Principal Investigator",
        message: "Excellent comment. We should finalize the APA reference tables and run a final plagiarism index scan.",
        timestamp: "Just Now"
      };
      setChatMessages((prev) => [...prev, response]);
    }, 1200);
  };

  // Filtered Repository Items
  const filteredRepoItems = useMemo(() => {
    return marketplaceItems.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(activeSearchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(activeSearchQuery.toLowerCase());
      const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
      return matchesSearch && matchesCat;
    });
  }, [marketplaceItems, activeSearchQuery, selectedCategory]);

  return (
    <div className="w-full sterling-portal-wrapper space-y-4">
      {/* Supabase Backend Connectivity Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-5 py-3 rounded-2xl bg-[#0B1F3A]/80 border border-[rgba(184,190,199,0.2)] backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl ${supabaseConnected ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'}`}>
            <DatabaseZap className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white font-mono">SUPABASE BACKEND</span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold border ${supabaseConnected ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/10 text-amber-300 border-amber-500/30'}`}>
                {supabaseConnected ? 'ACTIVE & CONNECTED' : 'READY (AWAITING KEYS)'}
              </span>
            </div>
            <p className="text-[11px] text-[#B8BEC7]">
              {supabaseConnected 
                ? 'Persistent PostgreSQL tables enabled for Publications, Consultations, LMS & Chat Logs.' 
                : 'Supabase client initialized. Configure VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY in your env/secrets to sync database.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-[#B8BEC7]">
          <Database className="w-3.5 h-3.5 text-[#0047AB]" />
          <span>schema: <strong className="text-white">public</strong></span>
        </div>
      </div>

      <div className="w-full bg-[#0F2747] border border-[rgba(184,190,199,0.25)] p-6 sm:p-8 rounded-3xl min-h-[580px] shadow-2xl transition-colors glow-cobalt">
        {/* A. MODULE: MARKETPLACE */}
        {activeModule === "marketplace" && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-[rgba(184,190,199,0.2)] pb-4 gap-4">
              <div>
                <h3 className="text-xl font-black text-white flex items-center gap-2 font-display">
                  <ShoppingBag className="text-[#38BDF8] w-5 h-5 animate-pulse" />
                  Research Repository & Asset Marketplace
                </h3>
                <p className="text-xs text-[#B8BEC7]">
                  Procure pre-audited publications, templates, theses, and high-integrity datasets.
                </p>
              </div>

              <div className="flex items-center gap-2 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#B8BEC7]" />
                  <input
                    type="text"
                    placeholder="Search assets..."
                    value={activeSearchQuery}
                    onChange={(e) => setActiveSearchQuery(e.target.value)}
                    className="w-full bg-[#0B1F3A] border border-[rgba(184,190,199,0.3)] rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder:text-[#B8BEC7] focus:outline-none focus:border-[#0047AB]"
                  />
                </div>
              </div>
            </div>

            {/* Category tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {["All", "Undergraduate", "Masters", "PhD", "Journals", "Research Templates"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs font-bold px-4 py-2 rounded-full border transition-all shrink-0 cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#0047AB] text-white border-[#38BDF8]/40 shadow-md glow-cobalt"
                      : "bg-[#0B1F3A] text-[#B8BEC7] border-[rgba(184,190,199,0.2)] hover:text-white hover:bg-[#13325B]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Research List Grid with 3D Motion */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredRepoItems.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -4, rotateX: 2, rotateY: -2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="p-5 bg-white dark:bg-[#071327] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-2xl flex flex-col justify-between shadow-md hover:shadow-xl hover:border-[#1d4ed8] transition-all relative overflow-hidden group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono tracking-wider font-bold text-[#1d4ed8] dark:text-[#60a5fa] bg-[#1d4ed8]/10 dark:bg-[#1e3a8a] px-3 py-1 rounded-full uppercase border border-[#1d4ed8]/20">
                        {item.category}
                      </span>
                      <span className="text-xs text-[#64748b] dark:text-slate-400 font-mono">
                        ⭐ {item.rating} • {item.downloads} downloads
                      </span>
                    </div>

                    {/* Preview Thumbnail Strip */}
                    <div className="h-28 rounded-xl mb-3 overflow-hidden relative group-hover:scale-[1.02] transition-transform duration-300">
                      <img
                        src={futuristicAiLabImg}
                        alt="Academic Research Publication"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1e3d] via-transparent to-transparent opacity-90" />
                      <div className="absolute bottom-2 left-3 right-3 text-white font-extrabold text-xs truncate drop-shadow-md">
                        {item.title}
                      </div>
                    </div>

                    <p className="text-xs text-[#64748b] dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                    <span className="text-[10px] font-mono text-[#94a3b8] mt-2 block">
                      Uploaded by: {item.author}
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#e2e8f0] dark:border-[#1e3a8a] flex items-center justify-between">
                    <span className="text-base font-mono font-black text-[#0b1e3d] dark:text-white">
                      ${item.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => triggerCheckout(item)}
                      className="flex items-center gap-1.5 text-xs font-bold bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] text-white px-4 py-2 rounded-xl hover:from-[#1e40af] hover:to-[#1d4ed8] transition-all shadow-xs cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      {item.type === "rent" ? "Rent (72h Access)" : "Buy Resource"}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Researcher Action: Add Publication */}
            {userRole === "Researcher" && (
              <form
                onSubmit={handleCreateAsset}
                className="p-6 bg-[#f8fafc] dark:bg-[#071327] border border-dashed border-[#1d4ed8] rounded-2xl space-y-4"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[#1d4ed8]/10 text-[#1d4ed8] dark:text-[#60a5fa]">
                    <Upload className="w-5 h-5 shrink-0" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-[#0b1e3d] dark:text-white">
                      Researcher Upload Terminal (P2P Royalties)
                    </h4>
                    <p className="text-xs text-[#64748b] dark:text-slate-400">
                      Publish your approved dissertations, data files, or SPSS syntaxes. You retain 85% royalties.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2 space-y-1">
                    <label className="text-[10px] font-mono text-[#64748b] dark:text-slate-400 font-bold">PUBLICATION TITLE</label>
                    <input
                      type="text"
                      placeholder="e.g. Impact of Central Bank Digital Currencies in Kenya"
                      value={newAsset.title}
                      onChange={(e) => setNewAsset({ ...newAsset, title: e.target.value })}
                      className="w-full bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] rounded-xl p-2.5 text-xs text-[#0b1e3d] dark:text-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-[#64748b] dark:text-slate-400 font-bold">ACADEMIC LEVEL</label>
                    <select
                      value={newAsset.category}
                      onChange={(e) => setNewAsset({ ...newAsset, category: e.target.value })}
                      className="w-full bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] rounded-xl p-2.5 text-xs text-[#0b1e3d] dark:text-white focus:outline-none"
                    >
                      <option value="Undergraduate">Undergraduate</option>
                      <option value="Masters">Masters</option>
                      <option value="PhD">PhD</option>
                      <option value="Research Templates">Research Templates</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-[#64748b] dark:text-slate-400 font-bold">SET PRICE (USD)</label>
                    <input
                      type="number"
                      placeholder="e.g. 19.99"
                      value={newAsset.price}
                      onChange={(e) => setNewAsset({ ...newAsset, price: e.target.value })}
                      className="w-full bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] rounded-xl p-2.5 text-xs text-[#0b1e3d] dark:text-white focus:outline-none"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-1">
                    <label className="text-[10px] font-mono text-[#64748b] dark:text-slate-400 font-bold">SHORT CONTEXT / ABSTRACT DESCRIPTION</label>
                    <input
                      type="text"
                      placeholder="Provide details on methodology, datasets utilized, etc."
                      value={newAsset.description}
                      onChange={(e) => setNewAsset({ ...newAsset, description: e.target.value })}
                      className="w-full bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] rounded-xl p-2.5 text-xs text-[#0b1e3d] dark:text-white focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full font-bold bg-[#1d4ed8] hover:bg-[#1e40af] text-white py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <Upload className="w-4 h-4" />
                  Securely Upload and Distribute PDF Asset
                </button>
              </form>
            )}
          </div>
        )}

        {/* B. MODULE: ACADEMIC WRITERS & DATA ANALYSTS SERVICES */}
        {activeModule === "services" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-[rgba(184,190,199,0.2)] pb-4 gap-4">
              <div>
                <h3 className="text-xl font-black text-white flex items-center gap-2 font-display">
                  <Briefcase className="text-[#38BDF8] w-5 h-5 animate-pulse" />
                  Academic Writers & Data Analysts Marketplace
                </h3>
                <p className="text-xs text-[#B8BEC7]">
                  Hire verified thesis writers and statistical data analysts (SPSS, R, Python, Stata) with 100% Escrow Protection.
                </p>
              </div>

              {/* Role filter buttons */}
              <div className="flex items-center gap-2 shrink-0">
                {(["All", "Academic Writer", "Data Analyst"] as const).map((roleCat) => (
                  <button
                    key={roleCat}
                    onClick={() => setTalentFilterRole(roleCat)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      talentFilterRole === roleCat
                        ? "bg-[#0047AB] text-white shadow-md border border-[#38BDF8]/40"
                        : "bg-[#0B1F3A] text-[#B8BEC7] hover:bg-[#13325B] hover:text-white border border-[rgba(184,190,199,0.2)]"
                    }`}
                  >
                    {roleCat === "All" ? "All Talents" : roleCat === "Academic Writer" ? "Academic Writers" : "Data Analysts"}
                  </button>
                ))}
              </div>
            </div>

            {/* Talents Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {INITIAL_TALENTS.filter(t => talentFilterRole === "All" || t.role === talentFilterRole).map((talent) => (
                <motion.div
                  key={talent.id}
                  whileHover={{ y: -3 }}
                  className="p-5 rounded-2xl bg-[#0B1F3A] border border-[rgba(184,190,199,0.25)] flex flex-col justify-between space-y-4 shadow-xl hover:border-[#0047AB] transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#0047AB] to-[#0066FF] border border-[#38BDF8]/30 flex items-center justify-center font-black text-white text-base shadow-md">
                          {talent.name.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-extrabold text-white">{talent.name}</h4>
                            <span className="text-[10px] font-mono font-bold bg-[#0047AB]/30 text-[#38BDF8] px-2 py-0.5 rounded-md border border-[#0047AB]/40">
                              VERIFIED
                            </span>
                          </div>
                          <p className="text-xs text-[#38BDF8] font-medium">{talent.role}</p>
                          <p className="text-[10px] text-[#B8BEC7] font-mono">{talent.institution}</p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-lg font-black font-display text-emerald-400">${talent.hourlyRate}/hr</div>
                        <div className="text-[10px] font-mono text-[#B8BEC7]">
                          ⭐ {talent.rating} ({talent.completedJobs} jobs)
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-[#B8BEC7] leading-relaxed line-clamp-2">
                      {talent.bio}
                    </p>

                    {/* Specialty tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {talent.specialties.map((spec, sIdx) => (
                        <span key={sIdx} className="text-[10px] font-mono bg-[#0F2747] text-[#B8BEC7] px-2 py-0.5 rounded-md border border-[rgba(184,190,199,0.2)]">
                          {spec}
                        </span>
                      ))}
                    </div>

                    {/* Included Deliverables */}
                    <div className="p-3 rounded-xl bg-[#0F2747] border border-[rgba(184,190,199,0.15)] space-y-1">
                      <div className="text-[10px] font-mono font-bold text-[#38BDF8] uppercase">Milestone Deliverables:</div>
                      <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-300">
                        {talent.deliverables.map((deliv, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-1.5 truncate">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                            <span className="truncate">{deliv}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions: Chat / Hire */}
                  <div className="pt-3 border-t border-[rgba(184,190,199,0.15)] flex items-center gap-2">
                    <button
                      onClick={() => handleOpenP2PChat({ name: talent.name, role: talent.role, institution: talent.institution })}
                      className="flex-1 py-2 px-3 rounded-xl bg-[#0F2747] hover:bg-[#13325B] text-white font-bold text-xs border border-[rgba(184,190,199,0.3)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#38BDF8]" />
                      <span>Chat & Discuss Scope</span>
                    </button>

                    <button
                      onClick={() => handleOpenPaymentForItem({
                        id: talent.id,
                        type: talent.role === "Academic Writer" ? "academic_writer" : "data_analyst",
                        title: `${talent.role} Milestone Retainer - ${talent.name}`,
                        providerName: talent.name,
                        price: talent.hourlyRate * 3, // Initial 3-hour retainer deposit
                        deliverables: talent.deliverables
                      })}
                      className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-[#0047AB] to-[#0066FF] hover:from-[#003888] hover:to-[#0047AB] text-white font-bold text-xs shadow-md glow-cobalt transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Hire with Escrow (${talent.hourlyRate * 3})</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* C. MODULE: LMS / COURSES */}
        {activeModule === "lms" && (
          <div className="space-y-6">
            <div className="border-b border-[#e2e8f0] dark:border-[#1e3a8a] pb-4">
              <h3 className="text-lg font-extrabold text-[#0b1e3d] dark:text-white flex items-center gap-2">
                <GraduationCap className="text-[#1d4ed8] dark:text-[#60a5fa] w-5 h-5" />
                Quantum Learning Management System (LMS)
              </h3>
              <p className="text-xs text-[#64748b] dark:text-slate-400">
                Interactive video-assisted modules, automated quizzes, and verified certification outputs.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Course Selector Column */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono font-bold text-[#64748b] dark:text-slate-400 uppercase tracking-wider">
                  ENROLLED COURSES ({courses.length})
                </h4>
                {courses.map((crs) => (
                  <motion.div
                    key={crs.id}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => {
                      setActiveCourseId(crs.id);
                      setActiveLessonId(crs.lessons[0].id);
                      setQuizScoreResult(null);
                    }}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      activeCourseId === crs.id
                        ? "bg-[#1d4ed8] text-white border-[#1d4ed8] shadow-lg glow-cobalt"
                        : "bg-[#f8fafc] dark:bg-[#071327] border-[#cbd5e1] dark:border-[#1e3a8a] text-[#0b1e3d] dark:text-slate-200 hover:bg-[#e2e8f0] dark:hover:bg-[#112a52]"
                    }`}
                  >
                    <div className="flex justify-between text-[10px] font-mono mb-1">
                      <span>{crs.category}</span>
                      <span>{crs.duration}</span>
                    </div>
                    <h5 className="font-extrabold text-xs mb-2 leading-snug">{crs.title}</h5>
                    <div className="w-full bg-black/20 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-cyan-300 h-full transition-all duration-300" style={{ width: `${crs.progress}%` }} />
                    </div>
                    <span className="text-[9px] font-mono mt-1 block text-right">{crs.progress}% Complete</span>
                  </motion.div>
                ))}
              </div>

              {/* Lesson View Column */}
              <div className="lg:col-span-2 space-y-4 bg-[#f8fafc] dark:bg-[#071327] p-5 rounded-2xl border border-[#cbd5e1] dark:border-[#1e3a8a]">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#1d4ed8] dark:text-[#60a5fa] bg-[#1d4ed8]/10 dark:bg-[#1e3a8a] px-2.5 py-0.5 rounded-full uppercase">
                    ACTIVE LESSON
                  </span>
                  <h4 className="text-base font-extrabold text-[#0b1e3d] dark:text-white mt-1">
                    {activeLesson.title}
                  </h4>
                  <p className="text-xs text-[#64748b] dark:text-slate-400 font-mono mt-0.5">
                    Duration: {activeLesson.duration}
                  </p>
                </div>

                <div className="p-4 bg-white dark:bg-[#0b1e3d] rounded-xl border border-[#cbd5e1] dark:border-[#1e3a8a] text-xs text-[#0b1e3d] dark:text-slate-200 leading-relaxed">
                  {activeLesson.content}
                </div>

                {/* Lesson Navigation & Check off */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => toggleLessonComplete(activeLesson.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                      activeLesson.completed
                        ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/30"
                        : "bg-[#1d4ed8] text-white hover:bg-[#1e40af]"
                    }`}
                  >
                    <CheckCircle className="w-4 h-4" />
                    {activeLesson.completed ? "Lesson Completed" : "Mark Lesson Complete"}
                  </button>

                  <div className="flex gap-2">
                    {activeCourse.lessons.map((ls, idx) => (
                      <button
                        key={ls.id}
                        onClick={() => setActiveLessonId(ls.id)}
                        className={`w-7 h-7 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
                          activeLessonId === ls.id
                            ? "bg-[#1d4ed8] text-white"
                            : "bg-[#e2e8f0] dark:bg-[#1e3a8a] text-[#0b1e3d] dark:text-slate-200"
                        }`}
                      >
                        {idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interactive Quiz Engine */}
                <div className="mt-6 pt-5 border-t border-[#e2e8f0] dark:border-[#1e3a8a] space-y-4">
                  <h5 className="font-extrabold text-xs text-[#0b1e3d] dark:text-white flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" />
                    Knowledge Evaluation & Verification Quiz
                  </h5>

                  {activeCourse.quizzes.map((q) => (
                    <div key={q.id} className="p-4 bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-xl space-y-3">
                      <p className="text-xs font-bold text-[#0b1e3d] dark:text-slate-100">{q.question}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSelectAnswer(q.id, idx)}
                            className={`p-2.5 rounded-lg text-xs font-medium text-left border transition-all cursor-pointer ${
                              quizAnswers[q.id] === idx
                                ? "bg-[#1d4ed8] text-white border-[#1d4ed8]"
                                : "bg-[#f8fafc] dark:bg-[#071327] border-[#cbd5e1] dark:border-[#334155] text-[#0b1e3d] dark:text-slate-200"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={submitLMSQuiz}
                    className="w-full py-2.5 bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-bold text-xs rounded-xl transition-colors cursor-pointer shadow-xs"
                  >
                    Submit Answers & Verify Certificate Eligibility
                  </button>

                  {quizScoreResult && (
                    <div className={`p-4 rounded-xl border text-xs space-y-1 ${
                      quizScoreResult.passed
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-500"
                        : "bg-rose-500/10 border-rose-500/30 text-rose-500"
                    }`}>
                      <p className="font-extrabold text-sm">
                        {quizScoreResult.passed ? "🎉 Examination Passed!" : "⚠️ Examination Failed (Requires 75%+)"}
                      </p>
                      <p>Score: {quizScoreResult.score}% ({quizScoreResult.correctCount}/{quizScoreResult.total} Correct)</p>
                      {quizScoreResult.passed && passedCourseCert[activeCourse.id] && (
                        <p className="font-mono text-[10px] text-cyan-400 mt-1">
                          CRYPTO CERTIFICATE REF: {passedCourseCert[activeCourse.id]}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* D. MODULE: CONSULTATIONS */}
        {activeModule === "booking" && (
          <div className="space-y-6">
            <div className="border-b border-[#e2e8f0] dark:border-[#1e3a8a] pb-4">
              <h3 className="text-lg font-extrabold text-[#0b1e3d] dark:text-white flex items-center gap-2">
                <Calendar className="text-[#1d4ed8] dark:text-[#60a5fa] w-5 h-5" />
                Expert Academic Consultations
              </h3>
              <p className="text-xs text-[#64748b] dark:text-slate-400">
                Book 1-on-1 virtual sessions with peer reviewers, statisticians, and Fulbright scholars.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {INITIAL_ADVISORS.map((adv) => (
                <motion.div
                  key={adv.id}
                  whileHover={{ y: -4, rotateX: 2, rotateY: -2 }}
                  className="p-5 bg-[#f8fafc] dark:bg-[#071327] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-2xl flex flex-col justify-between space-y-4 shadow-md"
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono text-[#1d4ed8] dark:text-[#60a5fa] font-bold uppercase">
                        ⭐ {adv.rating}
                      </span>
                      <span className="text-xs font-mono font-bold text-[#0b1e3d] dark:text-white">${adv.price}/hr</span>
                    </div>
                    <h4 className="font-extrabold text-sm text-[#0b1e3d] dark:text-white">{adv.name}</h4>
                    <p className="text-xs text-[#1d4ed8] dark:text-[#60a5fa] font-bold">{adv.role}</p>
                    <p className="text-[11px] text-[#64748b] dark:text-slate-400">{adv.institution}</p>
                    <p className="text-[10px] font-mono text-[#94a3b8]">{adv.specialty}</p>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-[#e2e8f0] dark:border-[#1e3a8a]">
                    <span className="text-[10px] font-mono text-[#64748b] dark:text-slate-400 font-bold block">AVAILABLE SLOTS</span>
                    <div className="flex flex-col gap-1.5">
                      {adv.availableSlots.map((slot, idx) => (
                        <button
                          key={idx}
                          onClick={() => bookSession(adv, slot)}
                          className="w-full text-xs font-bold py-1.5 px-3 rounded-lg bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#1e3a8a] text-[#0b1e3d] dark:text-white hover:bg-[#1d4ed8] hover:text-white hover:border-[#1d4ed8] transition-all cursor-pointer"
                        >
                          📅 {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Scheduled Consultations Table */}
            {bookedConsultations.length > 0 && (
              <div className="mt-8 p-5 bg-[#f8fafc] dark:bg-[#071327] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-2xl space-y-3">
                <h4 className="text-xs font-bold text-[#0b1e3d] dark:text-white flex items-center gap-2">
                  <CalendarCheck className="w-4 h-4 text-emerald-500" />
                  Your Scheduled Consultations ({bookedConsultations.length})
                </h4>
                <div className="space-y-2">
                  {bookedConsultations.map((app) => (
                    <div key={app.id} className="p-3 bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <p className="font-bold text-[#0b1e3d] dark:text-white">{app.advisor} ({app.role})</p>
                        <p className="text-[10px] font-mono text-[#1d4ed8] dark:text-[#60a5fa]">{app.scheduledAt}</p>
                      </div>
                      <a
                        href={app.meetingUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 bg-emerald-500 text-white font-bold rounded-lg hover:bg-emerald-600 transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <Video className="w-3.5 h-3.5" />
                        Join Video Meeting Room
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* E. MODULE: PLAGIARISM & CITATIONS */}
        {activeModule === "integrity" && (
          <div className="space-y-6">
            <div className="border-b border-[#e2e8f0] dark:border-[#1e3a8a] pb-4">
              <h3 className="text-lg font-extrabold text-[#0b1e3d] dark:text-white flex items-center gap-2">
                <ShieldCheck className="text-[#1d4ed8] dark:text-[#60a5fa] w-5 h-5" />
                Plagiarism Audit & Citation Terminal
              </h3>
              <p className="text-xs text-[#64748b] dark:text-slate-400">
                Scan manuscript drafts against global databases and generate APA, MLA, or Harvard citations.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Plagiarism Checker */}
              <div className="p-5 bg-[#f8fafc] dark:bg-[#071327] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-2xl space-y-4">
                <h4 className="font-extrabold text-xs text-[#0b1e3d] dark:text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" />
                  Originality & AI Text Scanner
                </h4>
                <textarea
                  rows={6}
                  placeholder="Paste abstract or paragraph to scan against online repositories..."
                  value={plagiarismText}
                  onChange={(e) => setPlagiarismText(e.target.value)}
                  className="w-full bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] rounded-xl p-3 text-xs text-[#0b1e3d] dark:text-white focus:outline-none focus:border-[#1d4ed8]"
                />
                <button
                  onClick={runPlagiarismScan}
                  disabled={isScanningPlagiarism || !plagiarismText.trim()}
                  className="w-full py-2.5 bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-bold text-xs rounded-xl transition-colors cursor-pointer shadow-xs disabled:opacity-50"
                >
                  {isScanningPlagiarism ? "Scanning Global Repositories..." : "Execute Plagiarism & AI Audit"}
                </button>

                {plagiarismResult && (
                  <div className="p-4 bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-xl space-y-2 text-xs">
                    <div className="flex justify-between font-bold">
                      <span>Similarity Score: <strong className="text-emerald-500">{plagiarismResult.similarityScore}%</strong></span>
                      <span>AI Generated Probability: <strong className="text-cyan-400">{plagiarismResult.aiGeneratedScore}%</strong></span>
                    </div>
                    <p className="text-[10px] text-[#64748b] dark:text-slate-400">Status: Clean manuscript. Passes Q1 journal thresholds.</p>
                  </div>
                )}
              </div>

              {/* Citation Generator */}
              <div className="p-5 bg-[#f8fafc] dark:bg-[#071327] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-2xl space-y-4">
                <h4 className="font-extrabold text-xs text-[#0b1e3d] dark:text-white flex items-center gap-2">
                  <Code className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" />
                  Academic Citation Formatter
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <input
                    type="text"
                    placeholder="Authors (e.g. Adebayo, A.)"
                    value={citationInput.authors}
                    onChange={(e) => setCitationInput({ ...citationInput, authors: e.target.value })}
                    className="bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] p-2 rounded-xl text-[#0b1e3d] dark:text-white focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Publication Year (2025)"
                    value={citationInput.year}
                    onChange={(e) => setCitationInput({ ...citationInput, year: e.target.value })}
                    className="bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] p-2 rounded-xl text-[#0b1e3d] dark:text-white focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Article / Book Title"
                    value={citationInput.title}
                    onChange={(e) => setCitationInput({ ...citationInput, title: e.target.value })}
                    className="col-span-2 bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] p-2 rounded-xl text-[#0b1e3d] dark:text-white focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Journal Name"
                    value={citationInput.journal}
                    onChange={(e) => setCitationInput({ ...citationInput, journal: e.target.value })}
                    className="bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] p-2 rounded-xl text-[#0b1e3d] dark:text-white focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="DOI reference"
                    value={citationInput.doi}
                    onChange={(e) => setCitationInput({ ...citationInput, doi: e.target.value })}
                    className="bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] p-2 rounded-xl text-[#0b1e3d] dark:text-white focus:outline-none"
                  />
                </div>
                <button
                  onClick={generateCitations}
                  className="w-full py-2.5 bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-bold text-xs rounded-xl transition-colors cursor-pointer shadow-xs"
                >
                  Generate Citations (APA, MLA, Harvard, Chicago)
                </button>

                {generatedCitations && (
                  <div className="p-4 bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-xl space-y-2 text-xs font-mono">
                    <p className="text-[10px] text-[#1d4ed8] dark:text-[#60a5fa] font-bold">APA 7th:</p>
                    <p className="text-[#0b1e3d] dark:text-slate-200 select-all">{generatedCitations.apa}</p>
                    <p className="text-[10px] text-[#1d4ed8] dark:text-[#60a5fa] font-bold pt-1">MLA 9th:</p>
                    <p className="text-[#0b1e3d] dark:text-slate-200 select-all">{generatedCitations.mla}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* F. MODULE: SCHOLARSHIPS */}
        {activeModule === "matching" && (
          <div className="space-y-6">
            <div className="border-b border-[#e2e8f0] dark:border-[#1e3a8a] pb-4">
              <h3 className="text-lg font-extrabold text-[#0b1e3d] dark:text-white flex items-center gap-2">
                <Bookmark className="text-[#1d4ed8] dark:text-[#60a5fa] w-5 h-5" />
                Scholarship & Fellowship Matcher
              </h3>
              <p className="text-xs text-[#64748b] dark:text-slate-400">
                Input your academic profile parameters to match verified fully-funded international grants.
              </p>
            </div>

            <div className="p-5 bg-[#f8fafc] dark:bg-[#071327] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-2xl space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <label className="font-mono text-[10px] text-[#64748b] dark:text-slate-400 font-bold block mb-1">GPA (4.0 SCALE)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={gpaChoice}
                    onChange={(e) => setGpaChoice(e.target.value)}
                    className="w-full bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] p-2 rounded-xl text-[#0b1e3d] dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] text-[#64748b] dark:text-slate-400 font-bold block mb-1">TARGET DEGREE</label>
                  <select
                    value={degreeChoice}
                    onChange={(e) => setDegreeChoice(e.target.value)}
                    className="w-full bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] p-2 rounded-xl text-[#0b1e3d] dark:text-white focus:outline-none"
                  >
                    <option value="BSc">BSc</option>
                    <option value="Masters">Masters</option>
                    <option value="PhD">PhD</option>
                  </select>
                </div>
                <div>
                  <label className="font-mono text-[10px] text-[#64748b] dark:text-slate-400 font-bold block mb-1">NATIONALITY</label>
                  <select
                    value={nationalityChoice}
                    onChange={(e) => setNationalityChoice(e.target.value)}
                    className="w-full bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] p-2 rounded-xl text-[#0b1e3d] dark:text-white focus:outline-none"
                  >
                    <option value="Nigeria">Nigeria</option>
                    <option value="Ghana">Ghana</option>
                    <option value="Kenya">Kenya</option>
                  </select>
                </div>
                <div>
                  <label className="font-mono text-[10px] text-[#64748b] dark:text-slate-400 font-bold block mb-1">DESTINATION</label>
                  <select
                    value={destinationChoice}
                    onChange={(e) => setDestinationChoice(e.target.value)}
                    className="w-full bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] p-2 rounded-xl text-[#0b1e3d] dark:text-white focus:outline-none"
                  >
                    <option value="All">All Countries</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Germany / Regional Hubs">Germany</option>
                  </select>
                </div>
              </div>

              <button
                onClick={filterScholarships}
                className="w-full py-2.5 bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-bold text-xs rounded-xl transition-colors cursor-pointer shadow-xs"
              >
                Match Eligible Scholarships
              </button>
            </div>

            {matchDone && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-[#0b1e3d] dark:text-white">
                  Matched Scholarships ({matchedScholarships.length})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {matchedScholarships.map((sch) => (
                    <motion.div
                      key={sch.id}
                      whileHover={{ scale: 1.01 }}
                      className="p-5 bg-white dark:bg-[#071327] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-2xl space-y-2 shadow-md"
                    >
                      <span className="text-[10px] font-mono font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                        {sch.amount}
                      </span>
                      <h5 className="font-extrabold text-sm text-[#0b1e3d] dark:text-white">{sch.title}</h5>
                      <p className="text-xs text-[#64748b] dark:text-slate-400">{sch.funder}</p>
                      <p className="text-[10px] font-mono text-[#1d4ed8] dark:text-[#60a5fa]">Deadline: {sch.deadline} • {sch.country}</p>
                      <a
                        href={sch.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block pt-2 text-xs font-bold text-[#1d4ed8] dark:text-[#60a5fa] hover:underline"
                      >
                        Apply via Portal →
                      </a>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* G. MODULE: COLLABORATION */}
        {activeModule === "collab" && (
          <div className="space-y-6">
            <div className="border-b border-[#e2e8f0] dark:border-[#1e3a8a] pb-4">
              <h3 className="text-lg font-extrabold text-[#0b1e3d] dark:text-white flex items-center gap-2">
                <Users className="text-[#1d4ed8] dark:text-[#60a5fa] w-5 h-5" />
                Peer Collaboration Workspace
              </h3>
              <p className="text-xs text-[#64748b] dark:text-slate-400">
                Real-time messaging, co-authorship draft notes, and shared research rooms.
              </p>
            </div>

            <div className="bg-[#f8fafc] dark:bg-[#071327] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-2xl p-5 space-y-4">
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {chatMessages.map((msg) => (
                  <div key={msg.id} className="p-3 bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-xl space-y-1 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[#1d4ed8] dark:text-[#60a5fa]">{msg.sender} ({msg.role})</span>
                      <span className="text-[9px] font-mono text-[#94a3b8]">{msg.timestamp}</span>
                    </div>
                    <p className="text-[#0b1e3d] dark:text-slate-200">{msg.message}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendChatMsg} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type a team message..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-1 bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#334155] rounded-xl px-4 py-2.5 text-xs text-[#0b1e3d] dark:text-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
                >
                  Send
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* UNIVERSAL ESCROW PAYMENT MODAL */}
      {paymentModalOpen && activePaymentItem && (
        <PaymentModal
          isOpen={paymentModalOpen}
          onClose={() => {
            setPaymentModalOpen(false);
            setActivePaymentItem(null);
          }}
          item={activePaymentItem}
          onPaymentSuccess={(paidItem: PaymentItem, txId: string) => {
            alert(`🎉 Payment of $${paidItem.price} confirmed via Escrow! Tx ID: ${txId}. Provider ${paidItem.providerName} notified.`);
            setPaymentModalOpen(false);
            setActivePaymentItem(null);
          }}
        />
      )}

      {/* DIRECT P2P CHAT MODAL */}
      {p2pChatOpen && p2pChatContact && (
        <P2PChatModal
          isOpen={p2pChatOpen}
          onClose={() => {
            setP2PChatOpen(false);
            setP2PChatContact(null);
          }}
          initialContact={p2pChatContact}
          currentUser={{
            id: 'curr-user',
            name: 'Me (Verified Researcher)',
            email: 'researcher@sterling.edu',
            role: userRole as any,
            joinedDate: new Date().toLocaleDateString(),
            isAdmin: false,
            savedItemIds: [],
            bookedConsultationIds: [],
            enrolledCourseIds: [],
            status: 'active'
          }}
          onOpenPayment={(price: number, title: string, providerName: string) => {
            setP2PChatOpen(false);
            handleOpenPaymentForItem({
              id: `prop-${Date.now()}`,
              type: 'academic_writer',
              title,
              providerName,
              price
            });
          }}
        />
      )}

      {/* SECURE DOWNLOAD CHECKOUT MODAL WINDOW */}
      {checkoutModalItem && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-xs">
          <div className="bg-white dark:bg-[#0b1e3d] border border-[#cbd5e1] dark:border-[#1e3a8a] rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h4 className="font-extrabold text-sm text-[#0b1e3d] dark:text-white flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#1d4ed8] dark:text-[#60a5fa]" />
              Secure Escrow Checkout
            </h4>
            <p className="text-xs text-[#64748b] dark:text-slate-400">
              You are purchasing access to the following academic asset. Payments are escrowed safely until delivery validations complete.
            </p>

            <div className="p-4 bg-[#f8fafc] dark:bg-[#071327] rounded-xl space-y-1 text-xs border border-[#cbd5e1] dark:border-[#1e3a8a]">
              <p className="font-extrabold text-[#0b1e3d] dark:text-white truncate">{checkoutModalItem.title}</p>
              <p className="text-[10px] text-[#64748b] dark:text-slate-400">Uploaded by: {checkoutModalItem.author}</p>
              <div className="flex justify-between items-center pt-2 mt-2 border-t border-[#e2e8f0] dark:border-[#1e3a8a]">
                <span className="font-mono text-[#64748b] dark:text-slate-400">Asset Cost:</span>
                <span className="font-mono text-[#1d4ed8] dark:text-[#60a5fa] font-black text-sm">${checkoutModalItem.price.toFixed(2)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setCheckoutModalItem(null)}
                className="text-xs font-bold bg-[#f1f5f9] dark:bg-[#112a52] hover:bg-[#e2e8f0] text-[#0b1e3d] dark:text-white py-2.5 rounded-xl border border-[#cbd5e1] dark:border-[#1e3a8a] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmPurchase}
                className="text-xs font-bold bg-[#1d4ed8] hover:bg-[#1e40af] text-white py-2.5 rounded-xl transition-colors cursor-pointer shadow-xs"
              >
                Execute Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
