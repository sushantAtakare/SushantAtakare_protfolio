/** All portfolio content. Edit this file to update what the site says. */

export const profile = {
  name: "Sushant Atakare",
  roles: ["React Native Developer", "Full Stack Developer"],
  location: "Pune, India",
  email: "sushantatakare9@gmail.com",
  phone: { label: "+91 8308901007", href: "tel:+918308901007" },
  description:
    "Sushant Atakare is a React Native and full stack developer in Pune, India, building cross-platform mobile apps, Next.js web applications and Node.js APIs.",
  intro:
    "I have 1+ year of practical experience building Android and iOS apps, Next.js web applications, admin dashboards and the Node.js APIs behind them.",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/sushantAtakare" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sushant-atakare-80a92424b",
  },
];

export const about = {
  statement:
    "Mobile application engineer, working from the React Native screen down to the API that feeds it.",
  paragraphs: [
    "I build cross-platform mobile applications for Android and iOS with React Native, along with Next.js web applications, admin dashboards, and backend APIs using Node.js and Express.js.",
    "When JavaScript isn't enough, I work in native code too. On Android that has meant wake-word detection, audio capture and foreground services.",
  ],
  focus: [
    "MVVM architecture",
    "REST API integration",
    "Authentication",
    "Push notifications",
    "AWS S3",
    "Native Android integrations",
    "Performance optimization",
    "Production application development",
  ],
};

export const experience = [
  {
    company: "eHealth Tech Systems",
    role: "React Native Mobile Engineer",
    period: "January 2026 – Present",
    location: "Pune, India",
    responsibilities: [
      "Developed and handed over 3+ major application modules across React Native mobile and Next.js web and admin interfaces.",
      "Built applications using MVVM architecture.",
      "Implemented JWT authentication with refresh tokens, push notifications, camera integration, AWS S3 media uploads and AsyncStorage.",
      "Developed Next.js admin interfaces and contributed to Node.js and Express.js APIs.",
      "Built Setu Voice Assistant with wake-word detection, voice activity detection, speech capture, WebSocket communication, text-to-speech and multi-turn conversations.",
      "Implemented Android voice functionality using Vosk, AudioRecord, PCM audio, foreground services and native TTS.",
      "Worked with iOS speech recognition and AVFoundation through React Native native modules.",
      "Optimized performance using lazy loading, memoization, FlatList virtualization and image caching.",
      "Worked with Firebase Analytics and crash reporting.",
    ],
  },
  {
    company: "Rego Digital Solutions Pvt. Ltd.",
    role: "Trainee Software Engineer Intern",
    period: "July 2025 – December 2025",
    location: "Pune, India",
    responsibilities: [
      "Full-stack development.",
      "REST API integration.",
      "Responsive interfaces.",
      "Authentication and session management.",
      "Reusable components.",
      "Debugging and performance optimization.",
    ],
  },
];

export const skills = [
  {
    category: "Mobile Development",
    items: [
      "React Native CLI",
      "Expo",
      "Android",
      "iOS",
      "Native Modules",
      "Turbo Modules",
      "Fabric",
      "Hermes",
      "MVVM",
      "OTA Updates",
      "Push Notifications",
      "Offline Storage",
    ],
  },
  {
    category: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Redux Toolkit",
      "Context API",
      "Hooks",
      "Tailwind CSS",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "OAuth",
      "Axios",
      "Microservices Concepts",
    ],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MongoDB", "Firebase", "Firestore", "Redis"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS S3", "AWS EC2 Basics", "Docker", "Nginx"],
  },
  {
    category: "AI & Integrations",
    items: [
      "OpenAI APIs",
      "Google Gemini",
      "DeepSeek",
      "Kimi",
      "Ollama",
      "AI Agents",
      "Prompt Engineering",
    ],
  },
  {
    category: "Tools",
    items: [
      "Git",
      "GitHub",
      "Android Studio",
      "VS Code",
      "Firebase Console",
      "Postman",
      "Chrome DevTools",
    ],
  },
];

/**
 * `art` picks the illustration in ProjectArt.js.
 * `links` takes entries like { label: "Source code", href: "https://..." }.
 * Nothing is shown while it is empty, so only add links that work.
 */
export const projects = [
  {
    title: "Idea.exe",
    art: "idea",
    description:
      "An AI-powered startup idea platform that transforms ideas into technical specifications, database schemas, API designs and development roadmaps.",
    contributions: [
      "AI workflow orchestration",
      "Modular MVVM architecture",
      "Role-based authentication",
      "Structured technical recommendations",
    ],
    technologies: [
      "React Native",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "AI Workflows",
    ],
    links: [],
  },
  {
    title: "Fitness Trainer Dashboard",
    art: "fitness",
    description:
      "A full-stack fitness management dashboard enabling personal trainers to manage clients, profiles, fitness information, measurements and progress records.",
    contributions: [
      "Secure authentication",
      "Responsive dashboard",
      "REST API integration",
      "Client management",
    ],
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "JWT",
    ],
    links: [],
  },
  {
    title: "Colony Counting AI",
    art: "colony",
    description:
      "An AI-assisted bacterial colony counting application that analyzes petri dish images using a sector-based image processing algorithm.",
    contributions: [
      "Sector-based image processing",
      "Image upload and preview",
      "Result visualization",
      "Web and mobile interfaces",
    ],
    technologies: ["Next.js", "React Native", "AI Image Processing"],
    links: [],
  },
  {
    title: "Setu Voice Assistant",
    art: "setu",
    description:
      "A conversational voice assistant with wake-word detection, voice interactions, multi-turn follow-ups and voice-driven application actions.",
    contributions: [
      "Android native voice capabilities",
      "Speech-to-Action communication",
      "Voice state synchronization",
      "Native TTS and speech recognition",
    ],
    technologies: [
      "React Native",
      "Vosk",
      "AudioRecord",
      "Native Android",
      "WebSockets",
      "Native TTS",
    ],
    links: [],
  },
];

export const education = [
  {
    degree: "Master of Computer Science",
    cgpa: "9.88",
    honours: ["Top 2 University Ranker", "Gold Medal"],
    college: "D.B.F. Dayanand College of Arts & Science",
    university: "P.A.H. Solapur University",
  },
  {
    degree: "Bachelor of Computer Science",
    cgpa: "8.91",
    honours: ["Top 5 University Ranker", "Gold Medal"],
    college: "D.B.F. Dayanand College of Arts & Science",
    university: "P.A.H. Solapur University",
  },
];

export const research = {
  status: "Ongoing",
  title:
    "A Novel Encryption Technique Based on Stellar and Galactic Movement Patterns",
  description:
    "Researching cryptographic algorithms inspired by celestial mechanics, stellar movement and galactic rotation for dynamic key generation and secure communication.",
};

export const certifications = [
  { title: "Data Visualization Internship Certification", issuer: "Tata Forge" },
  { title: "Technical Certification", issuer: "GeeksforGeeks" },
  { title: "AI Internship Certification", issuer: "HP" },
];
