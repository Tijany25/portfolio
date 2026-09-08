export type Project = {
  id: number;
  title: string;
  category: string;
  tags: string[];
  description: string;
  url: string;
  year: string;
  featured: boolean;
  color: string;
  accentColor: string;
  image?: string;
  fallbackImage?: string;
  illustrative?: boolean;
};

export const projects: Project[] = [
  {
    id: 1,
    fallbackImage: "cover-code",
    title: "FirstMove",
    image: "firstmove",
    category: "Mobile / Full Stack",
    tags: ["React Native", "Node.js", "Generative AI"],
    description:
      "A social platform turning events into interactive communities. Full-stack and mobile development, with AI integrations for content, text, and image generation at FirstMove / Cyphagenics.",
    url: "https://firstmove.live/",
    year: "2025",
    featured: true,
    color: "#1a1a2e",
    accentColor: "#22c55e",
  },
  {
    id: 2,
    fallbackImage: "cover-code",
    image: "cover-code",
    illustrative: true,
    title: "COBRA (PENCOM)",
    category: "Full Stack",
    tags: ["Next.js", "NestJS", "TypeScript", "Government"],
    description:
      "A nationwide regulatory platform for pension administration in Nigeria. Built scalable frontend and backend systems using Next.js and NestJS, focusing on data validation, API reliability, and high-performance under heavy workloads.",
    url: "https://cobra.pencom.gov.ng/",
    year: "2025",
    featured: true,
    color: "#0f172a",
    accentColor: "#38bdf8",
  },

  {
    id: 3,
    fallbackImage: "coronation",
    image: "coronation",
    title: "CapTable (Coronation Registrars)",
    category: "Frontend",
    tags: ["Angular", "TypeScript", "Finance"],
    description:
      "A financial modeling and shareholder management platform. Built complex dashboards, cap table modules, and responsive interfaces for managing equity and investor data.",
    url: "https://www.ctbycoronation.com/",
    year: "2024",
    featured: true,
    color: "#1e293b",
    accentColor: "#f59e0b",
  },
  {
    id: 4,
    fallbackImage: "cover-mobile",
    image: "cover-mobile",
    illustrative: true,
    title: "NearCash",
    category: "Full Stack",
    tags: ["React", "Node.js", "Fintech"],
    description:
      "A fintech platform enabling seamless digital payments and financial services. Contributed to frontend architecture and API integrations, focusing on performance and reliability.",
    url: "https://nearcash.cadencepay.us",
    year: "2024",
    featured: true,
    color: "#052e16",
    accentColor: "#4ade80",
  },
  {
    id: 5,
    fallbackImage: "culture",
    image: "culture",
    title: "Culture Bridge",
    category: "Web App",
    tags: ["Next.js", "UI/UX", "Community"],
    description:
      "A platform designed to connect people across cultures through shared experiences and content. Focused on building a clean, engaging interface and smooth user interactions.",
    url: "https://culturebridge.ng/",
    year: "2024",
    featured: false,
    color: "#2a1a0e",
    accentColor: "#fb923c",
  },
  {
    id: 6,
    fallbackImage: "lifestores",
    image: "lifestores",
    title: "Lifestores Healthcare",
    category: "Full Stack",
    tags: ["React", "Node.js", "Healthcare"],
    description:
      "A comprehensive healthcare platform connecting patients with pharmacies and health services across Nigeria.",
    url: "https://lifestoreshealthcare.com/",
    year: "2023",
    featured: true,
    color: "#1a2e1a",
    accentColor: "#4ade80",
  },

  {
    id: 7,
    fallbackImage: "asoebi",
    image: "asoebi",
    title: "Asoebi Africa",
    category: "E-Commerce",
    tags: ["Next.js", "E-commerce", "Fashion"],
    description:
      "A premium African fashion e-commerce platform celebrating traditional fabric and modern design.",
    url: "https://staging.asoebi.africa/",
    year: "2023",
    featured: false,
    color: "#2a1a0e",
    accentColor: "#fb923c",
  },
  {
    id: 8,
    fallbackImage: "neighborhood",
    image: "neighborhood",
    title: "Job Listing Platform",
    category: "Web App",
    tags: ["React", "CSS", "UX"],
    description:
      "A clean, performant job board with advanced filtering, real-time search, and company profiles.",
    url: "https://top-pro-neighboorhood.netlify.app/",
    year: "2022",
    featured: false,
    color: "#0e1a2a",
    accentColor: "#60a5fa",
  },
  {
    id: 9,
    fallbackImage: "store",
    image: "store",
    title: "E-Commerce Illustration UI",
    category: "Web Design",
    tags: ["UI Design", "Illustration", "React"],
    description:
      "A visually rich e-commerce interface with custom illustrations, playful interactions, and a bold brand identity.",
    url: "https://competent-yalow-986023.netlify.app/",
    year: "2022",
    featured: false,
    color: "#1a0e2a",
    accentColor: "#c084fc",
  },
  {
    id: 10,
    fallbackImage: "neighborhood",
    image: "neighborhood",
    title: "Neighborhood Services",
    category: "Full Stack",
    tags: ["React", "API", "Node.js"],
    description:
      "A hyper-local services marketplace connecting skilled professionals with customers in their area.",
    url: "https://top-pro-neighboorhood.netlify.app/",
    year: "2022",
    featured: false,
    color: "#1a1a0e",
    accentColor: "#facc15",
  },
  {
    id: 11,
    fallbackImage: "lifestores",
    image: "lifestores",
    title: "LifeStore Healthcare Platform",
    category: "Full Stack",
    tags: ["React", "GraphQL", "Django", "Healthcare"],
    description:
      "Core healthcare platform connecting pharmacies, patients, and providers. Built scalable product features, user flows, and integrations with third-party services.",
    url: "https://lifestoreshealthcare.com/",
    year: "2023",
    featured: false,
    color: "#1a2e1a",
    accentColor: "#4ade80",
  },
  {
    id: 12,
    fallbackImage: "cover-web",
    image: "cover-web",
    illustrative: true,
    title: "LifeStore Pharmacy",
    category: "Web App",
    tags: ["React", "E-commerce", "Healthcare"],
    description:
      "An online pharmacy platform enabling users to browse and purchase medications. Focused on performance, usability, and seamless ordering experience.",
    url: "https://lifestorespharmacy.com/",
    year: "2023",
    featured: false,
    color: "#022c22",
    accentColor: "#34d399",
  },
  {
    id: 13,
    fallbackImage: "cover-code",
    image: "cover-code",
    illustrative: true,
    title: "LifeStore POS System",
    category: "Full Stack",
    tags: ["React", "Node.js", "Internal Tools"],
    description:
      "An internal point-of-sale system used by pharmacies for order processing and inventory management. Built for reliability, speed, and operational efficiency.",
    url: "https://pos.internal.ogapharmacy.com/",
    year: "2023",
    featured: false,
    color: "#1f2937",
    accentColor: "#60a5fa",
  },
  {
    id: 14,
    fallbackImage: "legacy-taxoga",
    title: "TaxOga",
    image: "taxoga",
    category: "Web App",
    tags: ["React", "Finance", "Calculator"],
    description:
      "A tax services experience for Nigerian individuals and businesses, connecting tax resources, calculators, and expert support in one approachable interface.",
    url: "https://giddaa-flame.vercel.app/",
    year: "2024",
    featured: false,
    color: "#0f2027",
    accentColor: "#22d3ee",
  },
  {
    id: 15,
    fallbackImage: "legacy-shortener",
    title: "URL Shortener",
    image: "shortener",
    category: "Web App",
    tags: ["React", "Node.js", "API"],
    description:
      "A minimal link utility with custom aliases, click tracking, and live updates. Built to make shortening, sharing, and managing links effortless.",
    url: "https://url-shortener-dun-six.vercel.app/",
    year: "2024",
    featured: false,
    color: "#1a0533",
    accentColor: "#a855f7",
  },
  {
    id: 16,
    fallbackImage: "detopagro",
    image: "detopagro",
    title: "Detopagro",
    category: "Web App",
    tags: ["React", "Agriculture", "Platform"],
    description:
      "An agri-tech platform connecting farmers, buyers, and agribusiness stakeholders. Built to streamline agricultural trade and information access.",
    url: "https://detopagro.vercel.app/",
    year: "2024",
    featured: false,
    color: "#0d2010",
    accentColor: "#86efac",
  },
  {
    id: 17,
    fallbackImage: "cover-web",
    title: "J&M Landscape Design",
    image: "jandm",
    url: "https://jandm-ten.vercel.app/",
    description:
      "A bold, responsive website for a Phoenix landscaping business, showcasing services and guiding visitors toward a free estimate.",
    category: "Web Design",
    tags: ["Responsive UI", "Web Development"],
    year: "",
    featured: true,
    color: "#17221b",
    accentColor: "#c5f478",
  },
  {
    id: 18,
    fallbackImage: "cover-web",
    title: "Sonoran Landscape Co.",
    image: "sonoran",
    url: "https://sonoran-dusky.vercel.app/",
    description:
      "An editorial website for luxury landscape design in Scottsdale, with immersive project imagery and a clear consultation journey.",
    category: "Web Design",
    tags: ["Responsive UI", "Web Development"],
    year: "",
    featured: true,
    color: "#17221b",
    accentColor: "#c5f478",
  },
  {
    id: 19,
    fallbackImage: "cover-web",
    title: "Lovely’s Landscaping",
    image: "lovely",
    url: "https://lovelyslandscaping.vercel.app/",
    description:
      "A welcoming landscaping website presenting custom design, installation, and maintenance services for Scottsdale homeowners.",
    category: "Web Design",
    tags: ["Responsive UI", "Web Development"],
    year: "",
    featured: true,
    color: "#17221b",
    accentColor: "#c5f478",
  },
  {
    id: 20,
    fallbackImage: "cover-web",
    title: "Camelback Hardscapes",
    image: "camelback",
    url: "https://camelback-nine.vercel.app/",
    description:
      "A premium web experience for custom patios, hardscapes, and outdoor living, designed around project discovery and consultation requests.",
    category: "Web Design",
    tags: ["Responsive UI", "Web Development"],
    year: "",
    featured: true,
    color: "#17221b",
    accentColor: "#c5f478",
  },
  {
    id: 21,
    fallbackImage: "cover-web",
    title: "Ola of North",
    image: "ola",
    url: "https://olaofnorth.com/",
    description:
      "A Nigerian food and livestock marketplace connecting farmers and buyers, with product discovery, regional shopping, and seller onboarding.",
    category: "E-Commerce",
    tags: ["Marketplace", "Commerce"],
    year: "",
    featured: true,
    color: "#17221b",
    accentColor: "#c5f478",
  },
  {
    id: 22,
    title: "Cybertoids by Cyphagenics",
    image: "cybertoids",
    fallbackImage: "cover-code",
    category: "Full Stack",
    tags: ["Cybersecurity", "Edutainment", "Full Stack"],
    description:
      "A futuristic cybersecurity edutainment experience introducing the Cybertoids universe — connecting digital storytelling, interactive experiences, and security awareness.",
    url: "https://cyphagenics.io/",
    year: "",
    featured: true,
    color: "#172133",
    accentColor: "#74b9ff",
  },
];

export const skills = [
  { name: "React JS", level: 95 },
  { name: "Next.js", level: 90 },
  { name: "TypeScript", level: 85 },
  { name: "Node.js", level: 88 },
  { name: "Angular", level: 80 },
  { name: "React Native", level: 82 },
  { name: "NestJS", level: 78 },
  { name: "Django", level: 70 },
  { name: "PostgreSQL", level: 75 },
  { name: "AWS / GCP", level: 68 },
];

export const experience = [
  {
    period: "Mar 2021 – May 2021",
    title: "Back End Development & APIs",
    org: "FreeCodeCamp",
    description:
      "Built robust server-side applications and REST APIs, demonstrating proficiency in backend technologies.",
  },
  {
    period: "Jan 2021 – Mar 2021",
    title: "Data Structures & Algorithms",
    org: "FreeCodeCamp",
    description:
      "Acquired expertise in efficient algorithms, data structures, and algorithmic problem-solving.",
  },
  {
    period: "Nov 2020 – Feb 2021",
    title: "Front End Development Libraries",
    org: "FreeCodeCamp",
    description:
      "Mastered front-end libraries and responsive web design for delivering exceptional user experiences.",
  },
  {
    period: "Jul 2020",
    title: "Programming Foundations",
    org: "LinkedIn Learning",
    description:
      "Solidified foundational programming knowledge and core software development principles.",
  },
  {
    period: "Jul 2019 – Mar 2020",
    title: "Full Stack Web Development",
    org: "Little Drop Bootcamp",
    description:
      "Comprehensive frontend and backend bootcamp — built dynamic, responsive web applications end-to-end.",
  },
  {
    period: "2025 – 2027",
    title: "Master of Financial Engineering",
    org: "WorldQuant University",
    description:
      "Ongoing study in quantitative finance, algorithmic trading, and financial modeling.",
  },
  {
    period: "2014 – 2018",
    title: "B.Sc. Chemistry",
    org: "Obafemi Awolowo University",
    description:
      "Honed analytical thinking, precision, and complex problem-solving — skills that directly translate to software engineering.",
  },
];
