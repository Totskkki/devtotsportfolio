export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  client: string;
  image: string;
  highlights: { title: string; text: string }[];
  tags: string[];
  liveUrl?: string;
  portalUrl?: string;
  githubUrl?: string;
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
  color: "blue" | "purple" | "green" | "amber" | "rose" | "emerald";
}

export interface Tool {
  name: string;
  category: string;
  icon: string;
  description: string;
}

// ─── Projects ────────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: "lifecaresupreme",
    title: "Life Care Supreme OPC",
    description: "A real-time mutual aid policy coverage, premium collections, and field workforce operations platform built for Life Care Supreme OPC across 15 regional branches.",
    longDescription: "A digital ecosystem and operations platform built for Life Care Supreme OPC, a mutual aid and financial protection organization serving over 10,000+ Filipino families across 15+ regional branches. It combines an official public-facing web portal with an enterprise operations and ledger system powered by PostgreSQL, Redis, and BullMQ worker queues for real-time cashier POS, official receipt (OR) encoding, policy lifecycle tracking, agent/collector expected remittances, and branch performance analytics.",
    client: "Life Care Supreme OPC",
    image: "/images/lifecaresupreme-desktop.png",
    highlights: [
      { title: "Cashier point of sale", text: "Branch payments are encoded against official receipts in real time." },
      { title: "Policy lifecycle", text: "Each policy is tracked through its full lifecycle, including premium collection." },
      { title: "Agent remittances", text: "Expected remittances are tracked for agents and collectors." },
      { title: "Branch analytics", text: "Performance analytics for every regional branch." },
    ],
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "BullMQ", "Tailwind CSS"],
    liveUrl: "https://lifecaresupreme.com/",
    portalUrl: "https://portal.lifecaresupreme.com/",
    githubUrl: "https://github.com/Totskkki",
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
    highlights: [
      { title: "Biometric attendance", text: "Daily attendance is tracked with biometrics." },
      { title: "Overtime and benefits", text: "Overtime calculation and benefits administration are built in." },
      { title: "Salary disbursement", text: "Monthly salaries are processed alongside real-time analytics." },
      { title: "Mobile access", text: "Employees sign in from their phones." },
    ],
    tags: ["PHP", "MySQL", "Bootstrap", "REST API", "Mobile App"],
    githubUrl: "https://github.com/Totskkki",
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
    highlights: [
      { title: "Member records", text: "Over 5,000 active member records in one place." },
      { title: "Contribution tracking", text: "Contribution collections are recorded and tracked." },
      { title: "Benefits and payables", text: "Covers deceased member benefits and coordinator disbursements." },
      { title: "Monthly reports", text: "Analytics reports summarize each month." },
    ],
    tags: ["Laravel", "Livewire", "MySQL", "Tailwind CSS", "Filament"],
    githubUrl: "https://github.com/Totskkki",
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
    highlights: [
      { title: "Online services", text: "Residents access government services online." },
      { title: "Announcements", text: "Official announcements are published on the portal." },
      { title: "Requests", text: "Residents submit requests online." },
      { title: "Community resources", text: "Local resources are gathered in one place." },
    ],
    tags: ["PHP", "MySQL", "Bootstrap", "REST API", "Java"],
    githubUrl: "https://github.com/Totskkki",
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
    color: "blue",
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
    color: "purple",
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
    color: "green",
  },
];

// ─── Tools ────────────────────────────────────────────────────────────────────
export const toolCategories = [
  {
    category: "Languages",
    color: "blue",
    tools: ["TypeScript", "JavaScript", "Python", "PHP", "SQL"],
  },
  {
    category: "Frontend",
    color: "purple",
    tools: ["React", "Next.js", "React Native", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    color: "green",
    tools: ["Node.js", "Express", "Prisma", "REST API", "GraphQL"],
  },
  {
    category: "Databases",
    color: "amber",
    tools: ["MongoDB", "PostgreSQL", "Firebase", "Redis", "MySQL"],
  },
  {
    category: "DevOps & Tools",
    color: "rose",
    tools: ["Git", "GitHub Actions", "Docker", "Vercel", "VS Code", "Figma"],
  },
];

export const allTools: Tool[] = [
  { name: "TypeScript", category: "Language", icon: "🔷", description: "Typed superset of JavaScript" },
  { name: "React", category: "Frontend", icon: "⚛️", description: "UI component library" },
  { name: "Next.js", category: "Frontend", icon: "▲", description: "React fullstack framework" },
  { name: "React Native", category: "Mobile", icon: "📱", description: "Cross-platform mobile apps" },
  { name: "Node.js", category: "Backend", icon: "🟢", description: "Server-side JavaScript" },
  { name: "Express", category: "Backend", icon: "🚂", description: "Minimal web framework" },
  { name: "MongoDB", category: "Database", icon: "🍃", description: "NoSQL document database" },
  { name: "PostgreSQL", category: "Database", icon: "🐘", description: "Advanced relational database" },
  { name: "Firebase", category: "Backend", icon: "🔥", description: "Google app development platform" },
  { name: "Prisma", category: "ORM", icon: "◈", description: "Next-gen Node.js ORM" },
  { name: "Tailwind CSS", category: "Styling", icon: "🎨", description: "Utility-first CSS framework" },
  { name: "Framer Motion", category: "Animation", icon: "🎬", description: "React animation library" },
  { name: "Docker", category: "DevOps", icon: "🐳", description: "Container platform" },
  { name: "Git", category: "Version Control", icon: "🌿", description: "Distributed version control" },
  { name: "Vercel", category: "Hosting", icon: "▲", description: "Frontend cloud platform" },
  { name: "Figma", category: "Design", icon: "🎭", description: "Collaborative design tool" },
  { name: "VS Code", category: "Editor", icon: "💙", description: "Code editor" },
  { name: "GitHub Actions", category: "CI/CD", icon: "🔄", description: "Automation & CI/CD" },
  { name: "GraphQL", category: "API", icon: "🌐", description: "Query language for APIs" },
  { name: "Antigravity", category: "API", icon: "🌐", description: "Code editor" },

];
