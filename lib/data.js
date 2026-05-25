// ============================================================
// 🔧 EDIT THIS FILE TO CUSTOMIZE YOUR PORTFOLIO CONTENT
// ============================================================

export const personalInfo = {
  name: "Qamar Maqsood",
  tagline: "MERN Stack Developer",
  roles: [
    "Full-Stack Developer",
    "React.js Developer",
    "Node.js Developer",
    "MongoDB Expert",
    "UI/UX Enthusiast",
  ],
  bio: `I'm a passionate MERN Stack developer focused on building scalable, high performance web applications with modern technologies. 
  With expertise in React.js, Node.js, Express.js, and MongoDB, I create clean, responsive, and user centric digital experiences 
  designed to solve real world problems and deliver impactful solutions.`,
  email: "qamarmaqsood45@gmail.com",
  phone: "+92 316 6307407",
  location: "Lahore, Pakistan",
  github: "https://github.com/QamarMaqsood719",
  linkedin: "https://www.linkedin.com/in/qamar-maqsood-556744349/",
  twitter: "https://twitter.com/yourusername",
  resume: "/qamarmaqsood_resume.pdf",
  avatar: "/avatar.jpg",
};

export const skills = [
  {
    category: "Frontend",
    icon: "FaReact",
    color: "#0AFFE8",
    items: [
      { name: "HTML5 & CSS3", level: 95 },
      { name: "JavaScript (ES6+)", level: 88 },
      { name: "Tailwind CSS", level: 92 },
      { name: "React.js", level: 90 },
      { name: "Next.js", level: 85 },
      // { name: "Framer Motion", level: 75 },
    ],
  },
  {
    category: "Backend",
    icon: "FaNodeJs",
    color: "#7B2FFF",
    items: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 87 },
      // { name: "REST APIs", level: 90 },
      { name: "JWT Auth", level: 82 },
      // { name: "Socket.io", level: 70 },
      { name: "Mongoose", level: 85 },
    ],
  },
  {
    category: "Database",
    icon: "SiMongodb",
    color: "#00ED64",
    items: [
      { name: "MongoDB", level: 85 },
      { name: "Firebase", level: 75 },
      { name: "MySQL", level: 70 },
      { name: "Redis", level: 60 },
    ],
  },
  {
    category: "Tools & DevOps",
    icon: "FaGitAlt",
    color: "#FF2FBD",
    items: [
      { name: "Git & GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 88 },
      { name: "Docker (basics)", level: 55 },
      { name: "Vercel / Netlify", level: 85 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "Full-stack MERN e-commerce app with JWT auth, Stripe payments, admin dashboard, and real-time order tracking.",
    tags: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
    category: "Full-Stack",
    github: "https://github.com/yourusername/ecommerce",
    live: "https://your-ecommerce.vercel.app",
    image: "/projects/ecommerce.jpg",
    featured: true,
  },
  {
    id: 2,
    title: "Real-Time Chat App",
    description:
      "Socket.io powered chat application with rooms, private messages, typing indicators, and online status.",
    tags: ["React", "Socket.io", "Node.js", "MongoDB"],
    category: "Full-Stack",
    github: "https://github.com/yourusername/chatapp",
    live: "https://your-chatapp.vercel.app",
    image: "/projects/chat.jpg",
    featured: true,
  },
  {
    id: 3,
    title: "Task Management System",
    description:
      "Trello-inspired drag & drop project management tool with teams, deadlines, and progress analytics.",
    tags: ["React", "Node.js", "MongoDB", "DnD"],
    category: "Full-Stack",
    github: "https://github.com/yourusername/taskmanager",
    live: "https://your-taskmanager.vercel.app",
    image: "/projects/tasks.jpg",
    featured: false,
  },
  {
    id: 4,
    title: "Blog CMS Platform",
    description:
      "Next.js powered blog with markdown editor, SEO optimization, categories, and comment system.",
    tags: ["Next.js", "MongoDB", "Tailwind", "MDX"],
    category: "Frontend",
    github: "https://github.com/yourusername/blog",
    live: "https://your-blog.vercel.app",
    image: "/projects/blog.jpg",
    featured: false,
  },
  {
    id: 5,
    title: "Weather Dashboard",
    description:
      "Real-time weather app with 7-day forecast, location search, animated weather icons, and charts.",
    tags: ["React", "OpenWeather API", "Chart.js"],
    category: "Frontend",
    github: "https://github.com/yourusername/weather",
    live: "https://your-weather.vercel.app",
    image: "/projects/weather.jpg",
    featured: false,
  },
  {
    id: 6,
    title: "REST API Backend",
    description:
      "Production-ready Node.js REST API with rate limiting, authentication, file uploads, and Swagger docs.",
    tags: ["Node.js", "Express", "MongoDB", "Swagger"],
    category: "Backend",
    github: "https://github.com/yourusername/api",
    live: null,
    image: "/projects/api.jpg",
    featured: false,
  },
];

export const projectCategories = ["All", "Full-Stack", "Frontend", "Backend"];

export const experience = [
  {
    id: 1,
    role: "VUE JS Intern",
    company: "Developers Studio",
    location: "Johar Town Lahore, Pakistan",
    type: "Internship",
    period: "Jun 2024 – Present",
    description: [
      "Built responsive Vue.js components using Quasar UI and integrated RESTful APIs with Axios",
      "Styled modern, responsive interfaces using Tailwind CSS alongside Quasar Framework",
      "Implemented reusable Vue.js components and improved application scalability",
      "Integrated authentication, state management, and dynamic API handling in web applications",
    ],
    tech: ["JavaScript", "VUE JS", "Quasar", "Tailwind CSS"],
    current: false,
  },
  {
    id: 2,
    role: "Data Science & ML",
    company: "PNY Trainings",
    location: "Arfa Tower Lahore, Pakistan",
    period: "2023 - 2024",
    current: false,
    type: "Technical Training",
    description: [
      "Performed data analysis and data cleaning using Python and Pandas",
      "Worked with NumPy for numerical computations and array operations",
      "Built and tested data science practice projects using Google Colab",
      "Develop a skin disease prediction project using model learning concepts",
      "Implemented data visualization and prediction result analysis",
      "Practiced real-world data science workflows and model evaluation techniques",
    ],
    tech: ["Python", "NumPy", "Pandas", "Google Colab"]
  },
  {
    id: 3,
    role: "Frontend Development Course",
    company: "NeXskill",
    location: "Arfa Tower Lahore, Pakistan",
    type: "Training",
    period: "Jan 2024 – May 2024",
    description: [
      "Completed frontend web development training with modern JavaScript",
      "Designed responsive and user friendly web interfaces using Bootstrap 5",
      "Built interactive frontend projects while learning real world web development practices",
    ],
    tech: ["HTML 5", "CSS 3", "JavaScript", "Bootstrap 5"],
    current: false,
  },
];

export const education = [
  {
    id: 1,
    degree: "Bachelor's in Computer Science",
    institution: "Virtual University of Pakistan (VU)",
    location: "Lahore, Pakistan",
    period: "2022 – 2026",
    // grade: "3.7 / 4.0 GPA",
    description:
      "Focusing on Software Engineering, Databases, and Web Technologies. Active member of the CS Society.",
    current: true,
    icon: "graduation",
  },
  {
    id: 2,
    degree: "Intermediate in Computer Sciences (ICS Physics)",
    institution: "Government Township College (GCT)",
    location: "Lahore, Pakistan",
    period: "2020 – 2022",
    // grade: "1050 / 1100 marks",
    description:
      "Completed with distinction. Developed strong foundation in mathematics and sciences.",
    current: false,
    icon: "school",
  },
];

export const stats = [
  { label: "Projects Completed", value: "15+", icon: "FaCode" },
  { label: "GitHub Commits", value: "500+", icon: "FaGithub" },
  { label: "Happy Clients", value: "10+", icon: "FaUsers" },
  { label: "Months Experience", value: "12+", icon: "FaBriefcase" },
];

// Chat widget pre-built answers
export const chatAnswers = {
  skills: "I specialize in the MERN stack — MongoDB, Express.js, React.js, and Node.js. I also work with Next.js, Tailwind CSS, and TypeScript.",
  projects: "I've built 15+ projects including e-commerce platforms, real-time chat apps, REST APIs, and blog systems. Check my Projects section for details!",
  contact: "You can reach me at your.email@gmail.com or use the Contact form on this page. I typically respond within 24 hours.",
  experience: "I have 12+ months of experience including an internship at TechCorp Solutions and freelance work. I'm currently seeking new opportunities.",
  education: "I'm pursuing a BS in Computer Science at UET Lahore (2022–2026) with a 3.7 GPA.",
  availability: "Yes, I'm actively looking for internship and junior developer opportunities! Feel free to reach out.",
  hire: "Absolutely! I'm available for internships and freelance projects. Let's connect via the contact section or email me directly.",
};
