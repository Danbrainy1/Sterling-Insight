import { BlueprintSection } from "../types";

export const BLUEPRINT_SECTIONS: BlueprintSection[] = [
  {
    id: "vision",
    title: "1. Executive Product Vision",
    category: "Strategic Vision",
    icon: "Compass",
    content: `### Executive Summary & Vision Statement
**Sterling Insight Limited** is a transformative, global knowledge ecosystem designed to unify the academic, research, professional consulting, and data analytics sectors. By combining a multi-tenant Knowledge Marketplace, a scalable Learning Management System (LMS), and a unified consultation bookings portal, the platform enables seamless global collaboration and intellectual monetization.

#### Key Objectives:
- **Democratize Knowledge**: Bridge the gap between academic research output and commercial utilization.
- **Provide Turnkey Consulting**: Connect students, researchers, and companies directly with top-tier consultants, data analysts, and scholarship advisors.
- **Enable Career & Up-Skilling**: Offer high-demand courses in tech, management, and research, with immediate certificate validation.
- **Enforce Research Integrity**: Provide built-in AI tools for validation, citation, plagiarism check, and writing.`,
    codeBlock: `{
  "platformName": "Sterling Insight Limited",
  "tagline": "Empowering Global Scholarship & Consulting",
  "vision": "A unified multi-tenant digital workspace connecting academia, industry, and professional expertise.",
  "targetAudience": ["Students", "Researchers", "Consultants", "Universities", "Businesses"],
  "globalReach": "Multi-region, localized currency, translation-ready"
}`
  },
  {
    id: "brd",
    title: "2. Business Requirements Document",
    category: "Business Specs",
    icon: "Briefcase",
    content: `### Business Requirements Document (BRD)
#### Business Goals & Objectives:
- **Scalable Revenue Streams**: Commissions on marketplace purchases, service bookings, LMS courses, and premium subscription fees.
- **High Retention Core Service**: Retain students and researchers from topic selection (undergraduate/postgrad) all the way to PhD thesis publication and career job placements.
- **Trust & Compliance**: Verification systems for researchers, instructors, and consultants to maintain the highest standard of academic advisory.

#### Core Business Constraints:
- **Multi-Tenant Architecture**: Support isolated portal branding for partner universities and corporate entities.
- **Compliant Financial Layer**: Secure, low-latency payouts for multi-country consultants (Stripe, Paystack, Flutterwave).
- **Academic Originality**: Prevention of paper-mill practices by monitoring and validating consultations, maintaining compliance with global university integrity rules.`,
    codeBlock: `{
  "monetizationModels": {
    "marketplaceCommissions": "15% per digital resource sale",
    "consultationSplits": "20% platform commission, 80% to consultant",
    "subscriptions": "Individual Pro ($19/mo), Institutional Enterprise ($499/mo)",
    "coursePurchases": "Variable pricing set by instructors"
  }
}`
  },
  {
    id: "prd",
    title: "3. Product Requirements Document",
    category: "Business Specs",
    icon: "FileText",
    content: `### Product Requirements Document (PRD)
#### 1. Scope of Work:
This product bridges three core pillars:
1. **The Marketplace**: Peer-to-peer asset sharing (theses, templates, datasets) and customized research and data analysis service bookings.
2. **The LMS**: Self-paced and cohort-based professional development learning.
3. **The AI Suite**: Native LLM-powered writing assistants, eligibility checking algorithms, and dataset analytics.

#### 2. User Roles & Access Hierarchy:
- **Visitor**: Search directory, view course previews, read public research index.
- **Student**: Purchase templates, enroll in LMS courses, book consultations, check scholarship eligibility.
- **Researcher / Consultant / Analyst**: Upload digital research items, set service prices, accept bookings, conduct video advisory.
- **Institution**: Recruit students, post custom scholarships, view research dashboards.
- **Admin & Super Admin**: Complete audit trails, manage payouts, dispute resolution, compliance enforcement.`,
    codeBlock: `[
  { "role": "Visitor", "permissions": ["view_public"] },
  { "role": "Student", "permissions": ["buy_assets", "book_calls", "study_courses"] },
  { "role": "Researcher", "permissions": ["upload_assets", "earn_royalties", "moderate_discussion"] },
  { "role": "Consultant", "permissions": ["set_schedule", "conduct_sessions", "manage_invoices"] },
  { "role": "Super Admin", "permissions": ["bypass_all", "override_transactions", "block_users"] }
]`
  },
  {
    id: "functional",
    title: "4. Functional Requirements",
    category: "Technical Architecture",
    icon: "Cpu",
    content: `### Functional Requirements (FR)
#### FR-1: Research Asset Marketplace
- **Search & Filter**: Users can filter research projects by level (Undergraduate, HND, PGD, Masters, MPhil, PhD), Category, and Price.
- **Rent vs. Buy**: Multi-tier rental structure. Renting grants a 72-hour decryption key for reading in the secure online viewer, while buying allows raw PDF/Dataset downloads.

#### FR-2: Service Booking & Project Tracker
- **Step-by-Step Milestones**: Project milestones are initiated upon booking. Service providers submit drafts, and clients approve or request revisions with escrow payout triggers.

#### FR-3: Scholarship Matching Engine
- **Algorithmic Filter**: Match GPA (0.0 - 5.0 / 4.0 scales), destination country preferences, and degree type to generate indexed awards instantly.

#### FR-4: LMS Course Engine
- **Interactive Quizzes**: Multiple choice quizzes with auto-grading, real-time feedback, and immediate digital PDF certificate generation upon course completion.`,
    codeBlock: `interface FunctionalScoping {
  modules: {
    marketplace: ["search_projects", "rent_projects", "buy_projects", "download_manager"];
    services: ["milestone_tracker", "escrow_trigger", "revision_loop"];
    integritySuite: ["plagiarism_check", "reference_validate", "citation_generator"];
    admissions: ["application_pipeline", "document_validator", "matching_engine"];
  }
}`
  },
  {
    id: "non-functional",
    title: "5. Non-Functional Requirements",
    category: "Technical Architecture",
    icon: "ShieldAlert",
    content: `### Non-Functional Requirements (NFR)
#### NFR-1: Performance & Latency
- **UI Responsiveness**: Page transitions under 150ms. API response times under 200ms for p95 requests.
- **Search Latency**: Elasticsearch queries resolved in <50ms.

#### NFR-2: Security & Privacy
- **GDPR & CCPA Compliance**: Dynamic user data deletion requests. All user research assets and uploaded datasets encrypted at rest using AES-256.
- **Secure Video Handling**: Zoom and Google Meet recordings stored on AWS S3 with signed secure URL access expired after 10 minutes.

#### NFR-3: High Availability (HA)
- **SLA**: Target 99.99% system availability using multi-AZ RDS deployment and auto-scaled Kubernetes pods.`,
    codeBlock: `{
  "p95_latency_ms": 200,
  "data_encryption": "AES-256-GCM",
  "token_security": "JWT + HTTPOnly Cookie",
  "uptime_sla_percentage": 99.99,
  "concurrent_users_limit": 1000000
}`
  },
  {
    id: "user-stories",
    title: "6. Complete User Stories",
    category: "Technical Architecture",
    icon: "Users",
    content: `### Core User Stories

#### US-1: Student Research Discovery
* **As a** Postgraduate Student  
* **I want to** search masters-level datasets and filter by my exact thesis discipline  
* **So that** I don't waste weeks collecting redundant primary statistics.

#### US-2: Expert Consultation Booking
* **As a** PhD Applicant  
* **I want to** view a consultant's interactive calendar, pick a time slot, and securely pay for an SOP review session  
* **So that** I can optimize my research proposal under expert guidance.

#### US-3: Academic Integrity Validation
* **As a** Research Advisor  
* **I want to** upload a co-authored manuscript, scan for plagiarism, and check AI-generated percentages  
* **So that** we guarantee acceptance in peer-reviewed Q1 journals.`,
    codeBlock: `[
  {
    "id": "US-101",
    "title": "Dataset Procurement",
    "user": "Student",
    "action": "Select & download master dissertation template",
    "value": "Accelerate proposal write-up timeline"
  },
  {
    "id": "US-102",
    "title": "Royalty Settlement",
    "user": "Researcher",
    "action": "Track real-time digital asset downloads and balance checks",
    "value": "Receive instant financial remuneration for uploaded publications"
  }
]`
  },
  {
    id: "use-cases",
    title: "7. Use Cases",
    category: "Technical Architecture",
    icon: "Workflow",
    content: `### Principal System Use Cases

#### Use Case: Purchasing a PhD Dissertation Asset
- **Primary Actor**: Student
- **Preconditions**: Student is authenticated; balance/card is available.
- **Main Flow**:
  1. Student searches for "PhD Machine Learning".
  2. Student selects "Buy Project" for $49.00.
  3. System initiates checkout via Paystack/Stripe.
  4. Payment Gateway returns success.
  5. System unlocks access, creates an audit record, and adds the file to the Student's active downloads.
  6. Royalties are computed and credited to the Author's ledger.
- **Postconditions**: File is downloadable; author dashboard reflects incremental royalty earnings.`,
    codeBlock: `UseCase: Book_Advisory_Session {
  actors: [Student, Consultant, StripeGateway],
  trigger: "Consultation Request submitted",
  flow: [
    "Select Consultant Calendar Slot",
    "Create Pending Appointment (Status: UNPAID)",
    "Process Gateway Payment Request",
    "On Gateway Success: Create Zoom Meeting link via SDK",
    "Send Confirmation Email notifications with calendars",
    "Change Appointment status to ACTIVE/PAID"
  ]
}`
  },
  {
    id: "workflows",
    title: "8. Workflow Diagrams",
    category: "Technical Architecture",
    icon: "GitBranch",
    content: `### High-Level Architectural Workflows

#### 1. End-to-End Escrow Project Delivery
\`\`\`
[Student] ---> Book Service ---> [Escrow Contract Holds Funds]
                                       |
                                       v
[Consultant] <--- Notification <--- Create Milestone Track
     |
     +---> Submits Milestone Draft 1
                                       |
                                       v
[Student] ---> Review Draft ---> [Request Changes] / [Approve]
                                       |
                                       v (If Approved)
[Escrow System] ---> Transfer Royalty ---> [Consultant Payout Balance]
\`\`\`

#### 2. AI Dataset Analysis & Insight Pipeline
\`\`\`
[User Uploads CSV] ---> API Route ---> Validates Schema ---> Secure S3 Upload
                                                               |
                                                               v
[Express Server] <--- Send Data Summary <--- [Gemini-3.5-Flash]
       |
       v
[Instant Data Insight Dashboard Rendered on Frontend]
\`\`\`
`,
    codeBlock: `workflow:
  trigger: "File Upload Integrity Engine"
  sequence:
    - uploadFile -> S3TemporaryBucket
    - callPlagiarismService -> compareIndices -> calculateMatches
    - callAIChecker -> fetchProbabilityScore
    - combineResult -> writeRecordToPostgres -> returnUI`
  },
  {
    id: "infosec",
    title: "9. Information Architecture",
    category: "Technical Architecture",
    icon: "Network",
    content: `### Platform Information Architecture (IA)
The platform directory structure is divided into intuitive, high-velocity nodes:

- **1. Public Gateway**: Homepage, Pricing, Course Previews, Public Research Directory, Events listings.
- **2. Academic Marketplace (P2P)**: Search Filters, Detail Pages, Rent Option, PDF Viewer Canvas.
- **3. Interactive Workspace**: Milestone Tracker, File Vault, Collaboration Messenger, Realtime Shared Board.
- **4. Learning Center**: Course Player, Interactive Sidebar, Quizzes, Certification Badge Center.
- **5. Admissions & Scholarships**: Matching Wizard, Resume Review, Pipeline Visualizer.
- **6. Institutional Dashboard**: University Recruiting panel, Scholarship admin, Applicant Management.`,
    codeBlock: `Root /
├── Marketplace
│   ├── Research Items (search, detail, preview, checkout)
│   └── Consultation (advisors list, calendars, booking)
├── LMS
│   ├── Course Player (modules, video player, quizzes)
│   └── Certificates (custom PDF generator, verification link)
├── Admissions & Scholarship
│   ├── Matching Engine (GPA/Degree form wizard)
│   └── Review Vault (SOP & CV revision logs)
└── AI Sandbox
    ├── Chat Interface (Specialized Agent Selector)
    └── Integrity Suite (Plagiarism, AI content, Citation generators)`
  },
  {
    id: "database",
    title: "10. Database Schema",
    category: "Database & Models",
    icon: "Database",
    content: `### PostgreSQL Schema Definition (Drizzle/SQL Syntax)
Here is the core logical layout of the multi-tenant PostgreSQL database tables.`,
    codeBlock: `CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL CHECK (role IN ('Visitor', 'Student', 'Researcher', 'Consultant', 'Data Analyst', 'Admission Officer', 'Scholarship Advisor', 'Instructor', 'Institution', 'Super Admin')),
  tenant_id UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE research_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(500) NOT NULL,
  category VARCHAR(100) NOT NULL,
  author_id UUID REFERENCES users(id),
  price NUMERIC(10,2) NOT NULL DEFAULT 0.00,
  downloads INTEGER DEFAULT 0,
  rating NUMERIC(3,2) DEFAULT 5.0,
  description TEXT,
  file_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE consultations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES users(id),
  consultant_id UUID REFERENCES users(id),
  scheduled_at TIMESTAMP NOT NULL,
  duration_minutes INTEGER DEFAULT 60,
  price NUMERIC(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'unpaid',
  meeting_url TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`
  },
  {
    id: "erd",
    title: "11. ERD Design",
    category: "Database & Models",
    icon: "Share2",
    content: `### Entity Relationship Diagram Relationships

- **users (1)** to **(M) research_assets** (Authoring ownership)
- **users (1)** to **(M) consultations** (Student/Consultant relation)
- **users (1)** to **(M) course_enrollments** (LMS study tracking)
- **courses (1)** to **(M) lessons** (Structured syllabus)
- **consultations (1)** to **(1) payments_escrow** (Transaction tracking)
- **tenants (1)** to **(M) users / custom_scholarships** (Multi-tenant structure)

#### Relational Constraint Guarantees:
- Cascading deletes on enrollment records if course is removed.
- Soft-deletes on users to preserve billing records for auditors.`,
    codeBlock: `+----------------+         +------------------+         +----------------+
|     USERS      |1-------M| RESEARCH_ASSETS  |M-------1|   CATEGORIES   |
+----------------+         +------------------+         +----------------+
| id             |         | id               |         | id             |
| email          |         | author_id (FK)   |         | slug           |
| role           |         | price            |         +----------------+
+----------------+         +------------------+
        1                           1
        |                           |
        |                           |
        M                           M
+----------------+         +------------------+
| CONSULTATIONS  |1-------1|    PAYMENTS      |
+----------------+         +------------------+
| id             |         | id               |
| student_id(FK) |         | status           |
| consultant_id  |         | amount           |
+----------------+         +------------------+`
  },
  {
    id: "api",
    title: "12. API Architecture",
    category: "Database & Models",
    icon: "Code",
    content: `### API Endpoint Specifications (REST / Express style)
High-performance REST API routing table designed for Sterling Insight.`,
    codeBlock: `// Global Academic Marketplace
GET    /api/marketplace/assets          // Search available assets
POST   /api/marketplace/assets          // Upload new asset (Multipart S3 upload)
GET    /api/marketplace/assets/:id      // Retrieve download token / preview link

// Consultation Booking Suite
GET    /api/consultations/advisors      // Fetch available coaches & slots
POST   /api/consultations/bookings      // Create appointment and hold payment
POST   /api/consultations/sessions/:id  // Submit session notes & files

// Learning Management System
GET    /api/lms/courses                 // Fetch list of courses
POST   /api/lms/courses/:id/enroll      // Enroll in a course
POST   /api/lms/quizzes/:quizId/submit  // Auto-grade submission and score
GET    /api/lms/courses/:id/certificate // Generate verified PDF completion badge

// AI Assistant Proxy
POST   /api/gemini/assistant            // Route prompts to specialized agents`
  },
  {
    id: "auth",
    title: "13. Authentication Architecture",
    category: "Database & Models",
    icon: "Key",
    content: `### Authentication Implementation Plan
We implement state-of-the-art authentication based on **Session Cookies** and **JWT Tokens** to guarantee low-latency authentication checks.

#### Security Highlights:
- **Token Storage**: JSON Web Tokens stored exclusively in **HTTPOnly, SameSite=Strict secure cookies** to prevent XSS (Cross-Site Scripting) vulnerability.
- **Multifactor Authentication (MFA)**: TOTP (Google Authenticator) enforcement for all Administrators, Consultants, and Institutions.
- **OAuth Connectors**: OAuth 2.0 integration for Google, LinkedIn, and Institutional SSO systems.`,
    codeBlock: `{
  "authStrategy": "JWT in HTTPOnly Cookies",
  "tokenExpiration": "15m (Access Token), 7d (Refresh Token)",
  "mfa": "Required for Admins/Consultants",
  "sso": "SAML 2.0 / OpenID Connect support"
}`
  },
  {
    id: "authz",
    title: "14. Authorization Architecture",
    category: "Database & Models",
    icon: "Lock",
    content: `### Role-Based Access Control (RBAC) & Attribute-Based Access Control (ABAC)
Fine-grained authorization middleware ensures complete multi-tenant tenant isolation and resource protection.

#### Guard Middleware:
\`\`\`ts
export function requireRoles(allowedRoles: string[]) {
  return (req, res, next) => {
    const userRole = req.user.role;
    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({ error: "Access Denied: Insufficient permissions" });
    }
    next();
  };
}
\`\`\`

#### Row-Level Security Rules:
- Only the original author can modify a Research Asset's pricing.
- Only the booked Student and booked Consultant can access details of a Consultation record or launch its Zoom meeting room.`,
    codeBlock: `{
  "rbac_matrix": {
    "Visitor": ["view:assets", "view:courses"],
    "Student": ["buy:assets", "enroll:courses", "book:consultant", "check:eligibility"],
    "Researcher": ["upload:assets", "moderate:discussions", "view:royalties"],
    "Consultant": ["update:schedule", "upload:milestones", "view:earnings"],
    "SuperAdmin": ["*"]
  }
}`
  },
  {
    id: "subscription",
    title: "15. Subscription Architecture",
    category: "Platform Modules",
    icon: "CreditCard",
    content: `### Subscription & Tenant Architecture
We implement three subscription tiers styled to monetize both individual scholars and large universities.

#### Membership Tiers:
1. **Free Tier**: Free public research index searching, limited (3) AI assistant prompts per day, access to free courses.
2. **Pro Scholar ($19/mo)**: Rent research assets for 50% discount, unlimited AI assistant prompts, built-in citation generators, APA style templates.
3. **Institutional Partner ($499/mo)**: Dedicated co-branded dashboard portal, full cohort admissions recruitment panel, unlimited grant search alerts, advanced analytics logs.`,
    codeBlock: `{
  "tiers": {
    "free": { "cost": 0, "aiLimit": 3, "premiumDownloads": 0 },
    "pro": { "cost": 19, "aiLimit": "unlimited", "premiumDownloads": 3 },
    "institutional": { "cost": 499, "aiLimit": "unlimited", "coBrandedPortal": true }
  }
}`
  },
  {
    id: "marketplace",
    title: "16. Marketplace Architecture",
    category: "Platform Modules",
    icon: "ShoppingBag",
    content: `### Two-Sided Academic Marketplace Details
The marketplace acts as a transactional bridge between product uploads and service delivery.

#### 1. Asset Payout Escrow Engine:
Whenever a user purchases a dissertation, dissertation templates, or raw research datasets:
- System allocates 15% platform fee.
- System allocates 85% to the researcher's wallet ledger.
- Funds are locked for a 48-hour dispute resolution period before final payout verification.

#### 2. Service Tracking Core:
- Proposal and Methodology bookings are monitored via a step-by-step Kanban milestone visualizer.
- Communications and file deliveries must take place inside the platform's secure collaborative boards to preserve dispute arbitration validity.`,
    codeBlock: `{
  "payoutSplits": {
    "platformCommission": 0.15,
    "creatorPayout": 0.85
  },
  "assetTypes": ["theses", "dissertations", "datasets", "proposal_templates", "technical_reports"]
}`
  },
  {
    id: "lms",
    title: "17. Learning Management System",
    category: "Platform Modules",
    icon: "GraduationCap",
    content: `### LMS Learning Architecture
Our custom LMS delivers elite self-paced training for research methodologies and high-demand computer science careers.

#### Course player specifications:
- **Video Player**: Adaptive HLS (HTTP Live Streaming) supporting low-bandwidth playback in developing countries.
- **Quizzes**: Interactive JS engine validating answers. Passing scores (typically 75%+) dynamically update the Postgres database.
- **Certificate Verification**: Cryptographically hashed completion codes stored in metadata. Users can link verified credentials directly to LinkedIn.`,
    codeBlock: `interface LMSProgress {
  courseId: string;
  studentId: string;
  completedLessons: string[];
  quizScores: Record<string, number>;
  certificateIssued: boolean;
  verificationCode?: string;
}`
  },
  {
    id: "ai-arch",
    title: "18. AI Ecosystem Architecture",
    category: "AI & Intelligence",
    icon: "Brain",
    content: `### Native AI Capabilities (Gemini Framework)
We integrate the cutting-edge **Gemini-3.5-Flash** and **Gemini-3.1-Pro-Preview** models inside a unified server-side proxy route.

#### Specialized AI Agents:
1. **AI Research Assistant**: Draft outlines, formulate hypothesis structures, suggest statistical analysis models.
2. **AI Admission Assistant**: Audit personal essays for Nigerian and International applications, checking alignment with target University criteria.
3. **AI Scholarship Assistant**: Scan criteria and write highly aligned scholarship cover statements.
4. **AI Dataset Analysis Assistant**: Read aggregated data metrics and auto-write interpreted statistical insights.`,
    codeBlock: `import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Highly aligned prompts run with secure system instructions
const response = await ai.models.generateContent({
  model: "gemini-3.5-flash",
  contents: userPrompt,
  config: { systemInstruction: "You are an expert scholarship advisor..." }
});`
  },
  {
    id: "security",
    title: "19. Security Architecture",
    category: "AI & Intelligence",
    icon: "ShieldCheck",
    content: `### Enterprise Security & Defense Architecture
Protecting proprietary intellectual property and student privacy is central to our platform blueprint.

#### Security Measures:
- **XSS & CSRF Prevention**: Helmet middleware, strict content-security-policies, and CSRF token verification.
- **Rate Limiting**: Express-rate-limit configured at 100 requests per 15 minutes per IP for public API endpoints.
- **SQL Injection Prevention**: Forced database query parameterization via Drizzle ORM.
- **File Integrity Scans**: All uploaded assets run through an automated malware validator and ClamAV API before file S3 persistence.`,
    codeBlock: `const rateLimit = require("express-rate-limit");

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests
  message: "Too many requests from this IP, please try again later."
});`
  },
  {
    id: "deployment",
    title: "20. Deployment Architecture",
    category: "DevOps & Infrastructure",
    icon: "Layers",
    content: `### Cloud Infrastructure Blueprint
We leverage a cloud-native Kubernetes deployment architecture hosted on **AWS (Amazon Web Services)**.

#### Infrastructure Components:
- **CloudFront CDN**: High-speed edge caching of client assets and LMS course resources.
- **AWS EKS (Elastic Kubernetes Service)**: Container scaling to handle traffic spikes during university admission periods.
- **RDS PostgreSQL Multi-AZ**: High-availability primary database with dedicated read replicas for marketplace analytics.
- **Elasticache (Redis)**: Cache dashboard sessions, consultation schedules, and recurring search queries.`,
    codeBlock: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: sterling-insight-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: sterling-api
  template:
    metadata:
      labels:
        app: sterling-api
    spec:
      containers:
      - name: main-server
        image: sterling/api:v1.0
        ports:
        - containerPort: 3000`
  },
  {
    id: "mobile",
    title: "21. Mobile App Architecture",
    category: "DevOps & Infrastructure",
    icon: "Smartphone",
    content: `### Hybrid Mobile Strategy (React Native)
To serve our global student audience, particularly in mobile-first markets like Sub-Saharan Africa and Southeast Asia:

#### Mobile Highlights:
- **Shared Business Logic**: Share React Zustand hooks, form validations, and API types directly between Web and Mobile codebases.
- **Offline Sync Mode**: Allow users to download LMS video lessons and PDF templates locally to their phone storage for offline academic writing.
- **Local SQLite DB**: Cache current courses progress and scheduled advisory slots.`,
    codeBlock: `{
  "framework": "React Native (Expo v51)",
  "stateManagement": "Zustand (Persist Middleware)",
  "localDB": "SQLite via expo-sqlite",
  "pushNotifications": "Firebase Cloud Messaging (FCM)"
}`
  },
  {
    id: "admin",
    title: "22. Admin Architecture",
    category: "DevOps & Infrastructure",
    icon: "Settings",
    content: `### System Operator Portal Specifications
Admins and Moderators require deep operational visibility to manage dispute resolution and quality.

#### Key Workflows:
- **Asset Review Queue**: Review and verify newly uploaded PhD theses and templates before releasing them into the public marketplace.
- **Commission Ledger Audits**: Detailed reconciliation tools to track escrow, payouts, and pending gateway payouts.
- **Dispute Resolution Terminal**: View full advisory chat logs and draft histories to settle client-consultant disputes fairly.`,
    codeBlock: `interface AuditLog {
  operatorId: string;
  action: "APPROVE_ASSET" | "SUSPEND_USER" | "SETTLE_DISPUTE" | "CONFIG_PAYOUT";
  targetId: string;
  metadata: Record<string, any>;
  timestamp: string;
}`
  },
  {
    id: "analytics",
    title: "23. Analytics Architecture",
    category: "DevOps & Infrastructure",
    icon: "BarChart3",
    content: `### Real-time Business Intelligence Pipeline
Our analytical pipeline runs independently of transactional queries to guarantee lightning-fast page loading.

#### Analytics Strategy:
- **User Activity Logs**: Stream clickstream events through Apache Kafka into Clickhouse.
- **Revenue Dashboards**: Real-time aggregation of royalties paid, rental earnings, and subscription MRR (Monthly Recurring Revenue).
- **Admissions Analytics**: View heatmaps of students applying from various regions to target marketing investments accurately.`,
    codeBlock: `{
  "analyticsDB": "ClickHouse / AWS Athena",
  "dataVisualization": "D3.js / Recharts custom components",
  "metrics": ["MRR", "Churn Rate", "Royalty Accrual", "LMS Pass Rate", "Advisory NPS"]
}`
  },
  {
    id: "wireframes",
    title: "24. Complete UI/UX Wireframe Specs",
    category: "Design System",
    icon: "Layout",
    content: `### High-Fidelity UI Grid Wireframe Rules

#### Layout Specifications:
- **Global Header**: Left: Logo & Menu links. Center: Universal search (Elasticsearch). Right: Role Switcher, Alerts, Profile menu.
- **Dynamic Workspaces (Bento Box Design)**: Cards feature custom rounded corners (\`rounded-2xl\`), soft shadows, and dynamic margins to create visual rhythm.
- **Document Detail Pages**: Two-column layout:
  - Left Panel (65% width): Large title, author profile, expansive description, preview document pages.
  - Right Sticky Card (35% width): Financial trigger buttons (Buy, Rent, or Contact Specialist), and asset metadata.`,
    codeBlock: `Layout_Grid_System:
  breakpoints:
    mobile: 375px  (Single column stack)
    tablet: 768px  (Two column layout)
    desktop: 1200px (Bento grid expansion, sidebar navigation)
  margins:
    outer: "px-6 py-8"
    inner_gap: "gap-6"`
  },
  {
    id: "design-system",
    title: "25. Design System Specifications",
    category: "Design System",
    icon: "Palette",
    content: `### Color, Typography, and Component Palette
Sterling Insight utilizes an elite, high-contrast Slate design aesthetic.

#### UI Typography:
- **Primary Body Font**: **Inter** (sans-serif) for general labels, inputs, and paragraphs.
- **Display Heading Font**: **Space Grotesk** or **Outfit** for sleek headers.
- **Status Indicators / Metrics**: **JetBrains Mono** for numbers, rates, and analytics logs.

#### UI Colors:
- **Primary Ambient Dark**: \`bg-slate-950\` (soft off-black)
- **Primary Dark Accents**: \`bg-slate-900\` (card background)
- **Brand Secondary Accent**: \`text-emerald-500\` (royalties, earnings, success)
- **High Contrast Accents**: \`text-amber-500\` (scholarships, elite tiers)
- **Text Primary**: \`text-slate-100\`
- **Text Muted**: \`text-slate-400\``,
    codeBlock: `@theme {
  --color-brand-primary: #0f172a; /* Slate 900 */
  --color-brand-accent: #10b981;  /* Emerald 500 */
  --color-brand-warning: #f59e0b; /* Amber 500 */
  --font-sans: "Inter", sans-serif;
  --font-display: "Space Grotesk", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
}`
  },
  {
    id: "dashboard-specs",
    title: "26. Dashboard Specifications",
    category: "Design System",
    icon: "Trophy",
    content: `### Unified Client Dashboard Specs
The user's central control cockpit adapts automatically based on the selected user role.

#### Dashboards Included:
1. **Student Dashboard**: Shows ongoing consultation bookings, LMS course completion metrics, active scholarship applications, and recent purchases.
2. **Researcher Dashboard**: Tracks royalties earned, file downloads, active review workflows, and co-author discussion board updates.
3. **Consultant Dashboard**: Visualizes booking requests, weekly revenue, scheduled zoom calls, and uploaded client milestone drafts.`,
    codeBlock: `{
  "dashboardPanels": {
    "student": ["MetricsCard", "AdvisoryCalendar", "LMSProgressTracker", "EligibleScholarships"],
    "consultant": ["RevenueChart", "ScheduleManager", "PendingDiscussions", "DraftInbox"]
  }
}`
  },
  {
    id: "microservices",
    title: "27. Microservice Architecture",
    category: "Microservices",
    icon: "AppWindow",
    content: `### Domain-Driven Microservices Blueprint
The modularity of the backend allows horizontal scalability by decoupling heavy processes.

#### Decoupled Services:
- **Asset Service**: Handles catalog queries, rentals, and secure digital file downloads.
- **Advisory Service**: Manages calendars, Google Meet/Zoom webhooks, and billing calculations.
- **Study Center Service**: Operates LMS lesson video deliveries, quiz answers grading, and certificate triggers.
- **Originality Service**: Heavy plagiarism checker and LLM AI Content checking tasks.`,
    codeBlock: `+-------------------------------------------------------+
|                     API GATEWAY                       |
+-------------------------------------------------------+
       |                  |                  |
       v                  v                  v
+--------------+   +--------------+   +--------------+
| ASSET SVC    |   | ADVISORY SVC |   | LMS SVC      |
+--------------+   +--------------+   +--------------+
| Postgres     |   | Redis        |   | Postgres     |
+--------------+   +--------------+   +--------------+`
  },
  {
    id: "devops",
    title: "28. DevOps Architecture",
    category: "Microservices",
    icon: "Settings",
    content: `### Continuous Integration & Delivery Pipeline
Automated workflows guarantee complete test verification before standard deployment.

#### Deployment Flow:
1. **Lint & Build Verification**: TypeScript lint checks and esbuild tests on any merge request.
2. **Docker Compilation**: Bundles the code inside lightweight scratch-based containers.
3. **Staging Review**: Automatic staging deployments with sandbox payment environments enabled.
4. **Blue/Green Kubernetes Deploy**: Triggers zero-downtime production rollouts in seconds.`,
    codeBlock: `stages:
  - lint
  - build_assets
  - build_docker_image
  - deploy_to_staging
  - deploy_to_production:
      when: manual_approval`
  },
  {
    id: "scalability",
    title: "29. Scalability Strategy",
    category: "Microservices",
    icon: "TrendingUp",
    content: `### Multi-Tenant Scaling Strategy
To grow to serve millions of global students, researchers, and institutions:

#### Scale Measures:
- **Read-Heavy Query Caching**: Cache research indexes and public listings in Redis, bypassing PostgreSQL databases.
- **Database Partitioning**: Partition the heavy \`users_activities\` and \`consultation_messages\` tables by month or region.
- **Serverless File Compression**: Process all researcher datasets and student documents via serverless cloud functions, resizing and optimizing file volumes before AWS S3 storage.`,
    codeBlock: `{
  "redisCachingTime": "3600s (Public Asset Indexes)",
  "databasePartitioning": "Monthly on historical metrics",
  "asynchronousProcesses": ["plagiarism_scanning", "certificate_pdf_generation", "analytics_logging"]
}`
  },
  {
    id: "monetization",
    title: "30. Monetization Strategy",
    category: "Microservices",
    icon: "Coins",
    content: `### Platform Value Capture & Monetization
Sterling Insight maximizes capital return through multi-sided revenue triggers.

#### Key Revenue Triggers:
1. **Peer-to-Peer Commission Fee**: 15% platform split on all research digital downloads and templates.
2. **Expert Advisory Commission Fee**: 20% platform commission on premium coaching, data interpretation, and scholarship support services.
3. **LMS Course Purchases**: Self-paced certification courses with dynamic pricing models.
4. **Institutional B2B Licences**: Tiered recurring subscriptions for universities looking to recruit students.`,
    codeBlock: `{
  "financialRevenueDrivers": {
    "P2PAssetTransactionPlatformFee": "15%",
    "ConsultingEscrowPlatformCommission": "20%",
    "StudyLMSPremiumCertifications": "Variable",
    "B2BUniversityStudentRecruiterLicense": "$499/mo"
  }
}`
  }
];
