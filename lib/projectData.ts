export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  client: string;
  image: string;
  /** "contain" for transparent device mockups, "cover" for plain screenshots. */
  imageFit: "cover" | "contain";
  highlights: { title: string; text: string }[];
  tags: string[];
  liveUrl?: string;
  portalUrl?: string;
  status: "active" | "archived" | "in-progress";
  featured?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string | "Present";
  description: string;
  bullets: string[];
  tech: string[];
}

// ─── Projects ────────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: "lifecaresupreme",
    title: "Life Care Supreme OPC",
    description: "A real-time mutual aid policy coverage, premium collections, and field workforce operations platform built for Life Care Supreme OPC across 15 regional branches.",
    longDescription: "A digital ecosystem and operations platform built for Life Care Supreme OPC, a mutual aid and financial protection organization serving over 10,000+ Filipino families across 15+ regional branches. It combines an official public-facing web portal with an enterprise operations and ledger system powered by PostgreSQL, Redis, and BullMQ worker queues for real-time cashier POS, official receipt (OR) encoding, policy lifecycle tracking, agent/collector expected remittances, and branch performance analytics.",
    client: "Life Care Supreme OPC",
    image: "/images/portal.png",
    imageFit: "cover",
    highlights: [
      { title: "Cashier point of sale", text: "Branch payments are encoded against official receipts in real time." },
      { title: "Policy lifecycle", text: "Each policy is tracked through its full lifecycle, including premium collection." },
      { title: "Agent remittances", text: "Expected remittances are tracked for agents and collectors." },
      { title: "Branch analytics", text: "Performance analytics for every regional branch." },
    ],
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "BullMQ", "Tailwind CSS"],
    liveUrl: "https://lifecaresupreme.com/",
    portalUrl: "https://portal.lifecaresupreme.com/",
    status: "active",
    featured: true,
  },
  {
    id: "payroll",
    title: "Payroll & HR Management System",
    description: "An automated workforce and payroll platform featuring biometric attendance tracking, salary disbursement, overtime, and benefits management.",
    longDescription: "A comprehensive web and mobile payroll solution built for J-Venus Tuna Products Trading. Streamlines employee records, daily attendance tracking, overtime calculation, benefits administration, and monthly salary disbursements with real-time analytics and mobile employee login.",
    client: "J-Venus Tuna Products Trading",
    image: "/images/45999.png",
    imageFit: "contain",
    highlights: [
      { title: "Biometric attendance", text: "Daily attendance is tracked with biometrics." },
      { title: "Overtime and benefits", text: "Overtime calculation and benefits administration are built in." },
      { title: "Salary disbursement", text: "Monthly salaries are processed alongside real-time analytics." },
      { title: "Mobile access", text: "Employees sign in from their phones." },
    ],
    tags: ["PHP", "MySQL", "Bootstrap", "REST API", "Mobile App"],
    status: "active",
    featured: true,
  },
  {
    id: "dashboard",
    title: "Bolig Mortuary Program",
    description: "A centralized member records, contribution tracking, and payable management dashboard for Radyo Astig Koronadal.",
    longDescription: "A full-featured management dashboard developed for Radyo Astig Koronadal. Handles over 5,000 active member records, deceased member benefits, contribution collection tracking, coordinator disbursements, and monthly analytics reports.",
    client: "Radyo Astig Koronadal",
    image: "/images/dashboard.png",
    imageFit: "cover",
    highlights: [
      { title: "Member records", text: "Over 5,000 active member records in one place." },
      { title: "Contribution tracking", text: "Contribution collections are recorded and tracked." },
      { title: "Benefits and payables", text: "Covers deceased member benefits and coordinator disbursements." },
      { title: "Monthly reports", text: "Analytics reports summarize each month." },
    ],
    tags: ["Laravel", "Livewire", "MySQL", "Tailwind CSS", "Filament"],
    status: "active",
    featured: true,
  },

  {
    id: "lutayan",
    title: "Lutayan LGU Portal",
    description: "A local government digital portal providing citizens with access to services, announcements, and community resources.",
    longDescription: "A civic technology platform for Lutayan municipality, enabling residents to access government services online, view official announcements, submit requests, and access community resources — improving transparency and accessibility.",
    client: "Municipality of Lutayan",
    image: "/images/lutayan.png",
    imageFit: "cover",
    highlights: [
      { title: "Online services", text: "Residents access government services online." },
      { title: "Announcements", text: "Official announcements are published on the portal." },
      { title: "Requests", text: "Residents submit requests online." },
      { title: "Community resources", text: "Local resources are gathered in one place." },
    ],
    tags: ["PHP", "MySQL", "Bootstrap", "REST API", "Java"],
    status: "active",
    featured: false,
  },
];

// ─── Experience ───────────────────────────────────────────────────────────────
export const experiences: Experience[] = [
  {
    id: "exp1",
    role: "Full Stack Developer",
    company: "FamilyLifeCare Inc.",
    location: "Philippines (Remote)",
    startDate: "Jan 2025",
    endDate: "Present",
    description: "Leading development of a family health management platform serving thousands of users across the Philippines.",
    bullets: [
      "Architected and built the React Native mobile app from ground up",
      "Designed RESTful API with Laravel and PostgreSQL",
      "Implemented JWT-based authentication and role-based access control",
      "Set up CI/CD pipelines with GitHub Actions",
      "Reduced app load time by 40% through code splitting and lazy loading",
    ],
    tech: ["React Native", "Laravel", "PostgreSQL", "AWS", "CI/CD"],
  },
  {
    id: "exp2",
    role: "Full Stack Developer",
    company: "Lutayan LGU",
    location: "Sultan Kudarat, Philippines",
    startDate: "Jun 2024",
    endDate: "Dec 2025",
    description: "Developed a digital government portal to modernize citizen services for the municipality of Lutayan.",
    bullets: [
      "Built the citizen-facing portal using PHP and Bootstrap",
      "Integrated MySQL database with PDO",
      "Implemented Livewire for secure government authentication",
      "Created an admin dashboard for managing citizen requests",
      "Deployed and maintained on cloud infrastructure",
    ],
    tech: ["PHP", "MySQL", "Bootstrap", "REST API", "Java"],
  },
  {
    id: "exp3",
    role: "Mobile App Developer",
    company: "Freelance",
    location: "Remote",
    startDate: "Jan 2022",
    endDate: "May 2023",
    description: "Freelance mobile development for health and wellness clients, delivering production apps on iOS and Android.",
    bullets: [
      "Developed cross-platform mobile apps with React Native and Expo",
      "Integrated Firebase for real-time database, authentication and push notifications",
      "Built custom UI components matching client brand guidelines",
      "Collaborated with designers via Figma for pixel-perfect implementation",
    ],
    tech: ["React Native", "Expo", "Firebase", "Redux", "TypeScript", "Figma"],
  },
];

// ─── Tools ────────────────────────────────────────────────────────────────────
export const toolGroups = [
  {
    title: "Editors",
    tools: [
      { name: "VS Code", use: "Code editor" },
      { name: "Cursor", use: "AI code editor" },
      { name: "Windsurf", use: "AI code editor" },
      { name: "Antigravity", use: "AI code editor" },
      { name: "PyCharm", use: "Python IDE" },
      { name: "Android Studio", use: "Android IDE" },
    ],
  },
  {
    title: "AI",
    tools: [
      { name: "Claude AI", use: "Assistant" },
      { name: "ChatGPT", use: "Assistant" },
      { name: "Gemini", use: "Assistant" },
      { name: "Perplexity", use: "Research" },
      { name: "Hugging Face", use: "Model platform" },
    ],
  },
  {
    title: "Design & workflow",
    tools: [
      { name: "Figma", use: "Interface design" },
      { name: "Notion", use: "Notes and planning" },
      { name: "Postman", use: "API testing" },
    ],
  },
];
