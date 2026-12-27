export type SkillCategory = "Frontend" | "Backend" | "Database & Tools";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  experience: string;
  summary: string;
  highlight?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  stack: string[];
  highlights: string[];
  previewTabs: {
    label: string;
    endpoint: string;
    snippet: string[];
    metricLabel: string;
    metricValue: string;
  }[];
  liveUrl: string;
  repoUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export const DEVELOPER_PROFILE = {
  brandName: "Fazle Hussain",
  watermark: "FAZLE",
  fullName: "Fazle Hussain",
  roleTitle: "Full Stack Developer",
  tagline: "Laravel · Next.js · Node.js",
  experienceYears: "2+ yrs",
  email: "hussainfazle44@gmail.com",
  phone: "+91 81027 57566",
  phoneHref: "tel:+918102757566",
  location: "Hyderabad, India",
  relocation: "Open to onsite & relocation",
  availability: "Open to Full Stack opportunities",
  githubUrl: "https://github.com/Hussain-Fazle",
  linkedinUrl: "https://www.linkedin.com/in/fazle-hussain",
  heroEyebrow: "Fazle Hussain · Full Stack Developer · Hyderabad, India",
  heroHeadline: "Building booking platforms, CMSs & full stack web apps.",
  heroSubtitle:
    "Full Stack Developer with 2+ years shipping Laravel, Next.js, Node.js, TypeScript, and MySQL products—leading a 4-person team across 3 live UK travel websites with RBAC, payment gateways, and production CI/CD.",
  heroStats: [
    { value: "2+ yrs", label: "Full Stack Experience" },
    { value: "3 live", label: "UK Travel Websites Led" },
    { value: "4-person", label: "Team Coordinated" },
    { value: "25%", label: "Faster UI Delivery" },
  ],
};

export const SKILLS: SkillItem[] = [
  {
    name: "Next.js",
    category: "Frontend",
    experience: "2+ yrs",
    summary: "App Router, Server Components, TypeScript frontends, and technical SEO.",
    highlight: true,
  },
  {
    name: "React",
    category: "Frontend",
    experience: "2+ yrs",
    summary: "Reusable component architectures, hooks, and responsive interfaces.",
    highlight: true,
  },
  {
    name: "TypeScript",
    category: "Frontend",
    experience: "2+ yrs",
    summary: "Type-safe API contracts, CMS dashboards, and maintainable UI codebases.",
    highlight: true,
  },
  {
    name: "JavaScript",
    category: "Frontend",
    experience: "2+ yrs",
    summary: "Modern ES6+, async API workflows, and cross-browser DOM optimization.",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    experience: "2+ yrs",
    summary: "Responsive design systems, accessibility, and clean Blade/Bootstrap UIs.",
  },
  {
    name: "Laravel",
    category: "Backend",
    experience: "2+ yrs",
    summary: "PHP 8, MVC architecture, REST APIs, Blade, RBAC dashboards, and queues.",
    highlight: true,
  },
  {
    name: "Node.js",
    category: "Backend",
    experience: "2+ yrs",
    summary: "Scalable backend APIs, authentication flows, and server tooling.",
  },
  {
    name: "Express.js",
    category: "Backend",
    experience: "2+ yrs",
    summary: "Middleware pipelines, REST endpoints, and Access/Refresh Token auth.",
  },
  {
    name: "Java",
    category: "Backend",
    experience: "Core",
    summary: "Object-oriented design, data structures, and backend engineering fundamentals.",
  },
  {
    name: "MySQL",
    category: "Database & Tools",
    experience: "2+ yrs",
    summary: "Relational schema design, booking engines, fare rules, and query tuning.",
    highlight: true,
  },
  {
    name: "VS Code",
    category: "Database & Tools",
    experience: "Daily",
    summary: "Debugging workflows, Postman API testing, ESLint, and code optimization.",
  },
  {
    name: "Git & REST APIs",
    category: "Database & Tools",
    experience: "2+ yrs",
    summary: "GitHub, VPS CI/CD, cPanel/WHM, Cloudflare, and technical SEO pipelines.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "johnson-holidays",
    title: "Johnson Holidays — UK Holiday Booking Platform",
    subtitle: "End-to-end Laravel MVC platform with custom RBAC dashboard.",
    description:
      "Delivered end-to-end Laravel development using Blade, Bootstrap, MySQL, and MVC architecture—covering backend business logic, dynamic content management, flight & hotel search workflows, and a custom RBAC dashboard for Sales, Admin, and Content teams.",
    image: "/projects/johnson-holidays.jpg",
    stack: ["Laravel", "Blade", "Bootstrap", "MySQL", "RBAC"],
    highlights: [
      "Built custom RBAC-enabled admin dashboards for Sales, Admin, and Content teams.",
      "Delivered dynamic content management, backend business logic, and MySQL operations.",
    ],
    previewTabs: [
      {
        label: "Laravel MVC",
        endpoint: "HolidayController::search()",
        snippet: [
          "$results = $this->holidays->search($request->validated());",
          "return view('holidays.results', compact('results'));",
          "// Dynamic pricing · UK holiday booking flow",
        ],
        metricLabel: "Teams",
        metricValue: "3 Roles",
      },
      {
        label: "Admin RBAC",
        endpoint: "routes/admin.php",
        snippet: [
          "Route::middleware(['auth', 'role:sales,admin,content'])",
          "  ->resource('deals', DealController::class);",
          "// Role-based access & content management",
        ],
        metricLabel: "Platform",
        metricValue: "Live UK",
      },
    ],
    liveUrl: "#connect",
    repoUrl: "https://github.com/Hussain-Fazle",
  },
  {
    id: "low-cost-cruises",
    title: "LowcostCruises — UK Cruise Platform & CMS",
    subtitle: "Complete Next.js frontend, 5-role custom CMS & token-based auth.",
    description:
      "Built the complete frontend for a live UK cruise website using Next.js and TypeScript, paired with a custom CMS featuring role-based dashboards for 5 user roles, RESTful APIs, and Access/Refresh Token authentication.",
    image: "/projects/low-cost-cruises.jpg",
    stack: ["Next.js", "TypeScript", "REST APIs", "RBAC", "CMS"],
    highlights: [
      "Engineered role-based dashboards serving 5 distinct user roles securely.",
      "Implemented RESTful APIs with Access/Refresh Token authentication and authorization.",
    ],
    previewTabs: [
      {
        label: "Auth Flow",
        endpoint: "POST /api/v1/auth/refresh",
        snippet: [
          "const session = await rotateAccessToken(refreshToken);",
          "return res.json({ accessToken: session.token, role: session.role });",
          "// 5-role RBAC verified · Secure token rotation",
        ],
        metricLabel: "User Roles",
        metricValue: "5 Roles",
      },
      {
        label: "Next.js UI",
        endpoint: "app/(cms)/dashboard/page.tsx",
        snippet: [
          "const deals = await getAuthorizedCruiseDeals(session.role);",
          "return <RoleDashboard data={deals} role={session.role} />;",
          "// TypeScript · SEO-friendly App Router",
        ],
        metricLabel: "Platform",
        metricValue: "Live UK",
      },
    ],
    liveUrl: "#connect",
    repoUrl: "https://github.com/Hussain-Fazle",
  },
  {
    id: "gadget-fixer",
    title: "GadgetFixer — Device Repair & Full Stack App",
    subtitle: "Next.js frontend, Node.js/Express backend API & CI/CD (In Progress).",
    description:
      "Developing a full stack device repair and refurbished phone platform pairing a Next.js frontend with a Node.js and Express.js backend REST API, along with an automated CI/CD deployment pipeline for reliable releases.",
    image: "/projects/gadget-fixer.jpg",
    stack: ["Next.js", "Node.js", "Express.js", "REST APIs", "CI/CD"],
    highlights: [
      "Building modular Node.js / Express.js REST API endpoints with clean architecture.",
      "Configuring automated CI/CD pipeline for streamlined frontend and API deployment.",
    ],
    previewTabs: [
      {
        label: "Express API",
        endpoint: "src/routes/api.ts",
        snippet: [
          "router.post('/repairs', validate(RepairSchema),",
          "  repairController.createTicket",
          "); // Modular Node.js + Express REST API",
        ],
        metricLabel: "Status",
        metricValue: "In Progress",
      },
      {
        label: "CI/CD",
        endpoint: ".github/workflows/deploy.yml",
        snippet: [
          "jobs: build -> test -> deploy-vps",
          "// Automated Next.js & Express.js deployments",
        ],
        metricLabel: "Pipeline",
        metricValue: "CI/CD",
      },
    ],
    liveUrl: "#connect",
    repoUrl: "https://github.com/Hussain-Fazle",
  },
  {
    id: "plenty-holidays",
    title: "PlentyHolidays — Dynamic Deal Pages & UI",
    subtitle: "Responsive frontend interfaces & reusable UI components.",
    description:
      "Developed responsive frontend interfaces, dynamic holiday deal pages, and reusable UI components for a live UK travel website—improving visual consistency, mobile usability, and long-term maintainability across campaigns.",
    image: "/projects/plenty-holidays.jpg",
    stack: ["Laravel", "JavaScript", "Bootstrap", "Responsive UI", "SEO"],
    highlights: [
      "Created reusable UI components and dynamic deal pages for fast campaign launches.",
      "Optimized cross-browser responsiveness and semantic SEO-friendly structure.",
    ],
    previewTabs: [
      {
        label: "Deal Pages",
        endpoint: "resources/views/deals/show.blade.php",
        snippet: [
          "<x-holiday-hero :deal=\"$deal\" />",
          "<x-search-bar :airports=\"$airports\" />",
          "// Reusable UI components · Responsive layout",
        ],
        metricLabel: "Platform",
        metricValue: "Live UK",
      },
      {
        label: "Performance",
        endpoint: "public/assets/ui.css",
        snippet: [
          "/* Mobile-first responsive grid & semantic HTML */",
          "// Cross-browser verified across Chrome, Safari, Edge",
        ],
        metricLabel: "Focus",
        metricValue: "UI & SEO",
      },
    ],
    liveUrl: "#connect",
    repoUrl: "https://github.com/Hussain-Fazle",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-sr-infotech",
    role: "Laravel Developer",
    company: "SR Infotech Solutions",
    period: "May 2025 — Present",
    location: "Hyderabad, India",
    summary:
      "Leading a cross-functional team of 4 (Backend Developer, UI/UX Designer, Content Manager, and SEO Specialist) to manage development and operations across 3 live UK travel websites.",
    achievements: [
      "Low Cost Cruises: Built the complete Next.js & TypeScript frontend, a 5-role custom CMS dashboard, RESTful APIs, and Access/Refresh Token authentication.",
      "Johnson Holidays: Delivered end-to-end Laravel MVC development (Blade, Bootstrap, MySQL) with a custom RBAC dashboard for Sales, Admin, and Content teams.",
      "Plenty Holidays: Built responsive frontend interfaces, dynamic deal pages, and reusable UI components for faster iteration and consistency.",
      "Contributed to Stripe and Trust Payments integrations and managed VPS CI/CD deployments, server setup, cPanel/WHM, and Cloudflare infrastructure.",
    ],
    stack: [
      "Laravel",
      "Next.js",
      "TypeScript",
      "MySQL",
      "RBAC",
      "Stripe",
      "Cloudflare",
      "CI/CD",
    ],
  },
  {
    id: "exp-softonix",
    role: "Frontend Developer",
    company: "Softonix MR Technologies",
    period: "Oct 2024 — Apr 2025",
    location: "Hyderabad, India",
    summary:
      "Built responsive, SEO-friendly web interfaces and Laravel-based admin dashboards featuring dynamic tables, forms, filters, and role-based views.",
    achievements: [
      "Created reusable UI components and standardized layout structures across projects, reducing development time by 25%.",
      "Designed Laravel admin dashboards that empowered content teams to update websites independently, reducing manual developer effort.",
      "Optimized performance, accessibility, semantic HTML, and technical SEO across desktop, tablet, and mobile browsers (Chrome, Safari, Firefox, Edge).",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap", "Laravel", "Technical SEO"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech, Computer Science",
    institution: "R.V.S College of Engg. & Technology, Jamshedpur",
    period: "2021 — 2024",
    score: "CGPA 8.0 / 10",
  },
  {
    degree: "Diploma, Computer Science",
    institution: "Al-Kabir Polytechnic, Jamshedpur",
    period: "2018 — 2021",
    score: "79%",
  },
];
