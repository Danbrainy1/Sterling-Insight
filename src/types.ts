export interface BlueprintSection {
  id: string;
  title: string;
  category: string;
  content: string;
  codeBlock?: string;
  icon: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  category: string;
  author: string;
  price: number;
  type: "buy" | "rent";
  downloads: number;
  rating: number;
  description: string;
  fileUrl?: string;
  isCustom?: boolean;
}

export interface ResearchService {
  id: string;
  name: string;
  description: string;
  price: number;
  steps: string[];
}

export interface Course {
  id: string;
  title: string;
  category: string;
  lessonsCount: number;
  duration: string;
  enrolled: boolean;
  progress: number;
  lessons: {
    id: string;
    title: string;
    duration: string;
    completed: boolean;
    content: string;
  }[];
  quizzes: {
    id: string;
    question: string;
    options: string[];
    answerIndex: number;
  }[];
}

export interface Advisor {
  id: string;
  name: string;
  role: string;
  rating: number;
  availableTimes?: string[];
  availableSlots?: string[];
  price: number;
  avatar?: string;
  institution?: string;
  specialty?: string;
}

export interface Scholarship {
  id: string;
  name?: string;
  title?: string;
  country: string;
  type?: string;
  degree?: string;
  funder?: string;
  amount: string;
  deadline: string;
  url?: string;
  eligibility: {
    gpa: number;
    degree: string[];
    countries: string[];
  };
}

export interface TeamChatMsg {
  id: string;
  sender: string;
  role: string;
  message: string;
  timestamp: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  institution?: string;
  avatar?: string;
  bio?: string;
  isAdmin: boolean;
  joinedDate: string;
  savedItemIds: string[];
  bookedConsultationIds: string[];
  enrolledCourseIds: string[];
  status: "active" | "suspended" | "pending";
}

export interface UserActivity {
  id: string;
  type: "publication_bought" | "consultation_booked" | "course_enrolled" | "ai_scan_run" | "asset_published";
  title: string;
  timestamp: string;
  status: "completed" | "in_progress" | "pending";
}

export type AuthModalMode = "login" | "register" | "admin_login";

export type UserRole =
  | "Visitor"
  | "Student"
  | "Researcher"
  | "Consultant"
  | "Data Analyst"
  | "Admission Officer"
  | "Scholarship Advisor"
  | "Instructor"
  | "Institution"
  | "Super Admin";

