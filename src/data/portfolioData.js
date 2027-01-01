import neuspatialImg from "../Assets/Projects/neuspatial.png";
import onedashboardImg from "../Assets/Projects/onedashboard.png";
import arjunlimeImg from "../Assets/Projects/arjunlime.jpg";
import project1Img from "../Assets/Projects/project1.jpg";
import project2Img from "../Assets/Projects/project2.jpg";
import project3Img from "../Assets/Projects/project3.jpg";
import project4Img from "../Assets/Projects/project4.jpg";

export const PROFILE = {
  name: "Sushree Sasmita Sa",
  firstName: "Sushree",
  lastName: "Sasmita Sa",
  monogram: "SSS",
  roleLine: "Frontend Developer | Angular | TypeScript | GIS | OpenLayers | Tailwind CSS",
  roles: [
    "Frontend Developer",
    "Angular & TypeScript Engineer",
    "GIS & OpenLayers Specialist",
    "Analytics Dashboard Builder",
    "Scalable UI Architect",
  ],
  location: "Odisha, India",
  hometown: "Balasore, Odisha, India",
  email: "sushreesasmitasa@gmail.com",
  phone: "9348510162",
  phoneDisplay: "+91 93485 10162",
  github: "https://github.com/Sushree-57",
  githubHandle: "github.com/Sushree-57",
  linkedin: "https://www.linkedin.com/in/susheesasmitasa",
  linkedinHandle: "linkedin.com/in/susheesasmitasa",
  twitter: "https://x.com/SaSushree",
  instagram: "https://www.instagram.com/cuty.sushree.57",
  availability: "Open to Frontend & Software Engineer Roles",
  summary:
    "Frontend Developer with 3 years of professional experience in developing responsive and scalable web applications using Angular, TypeScript, JavaScript, HTML5, CSS3 and Tailwind CSS. Hands-on experience in production GIS/SaaS applications, interactive maps, spatial-data visualization, reusable UI components, analytics dashboards and complex frontend workflows. Experienced with OpenLayers, Chart.js, Nx, modular frontend architecture, REST API integration, debugging and performance optimization. Strong focus on clean code, responsive design and user-friendly interfaces.",
  targetRole:
    "Frontend Engineer / Software Engineer — interested in modern frontend product development, scalable UI engineering, SaaS applications, GIS/mapping, analytics and data visualization.",
  hobbies: ["Painting", "Cooking", "Travelling"],
  quote: {
    text: "If you want to shine like a sun, first burn like a sun.",
    author: "Dr. A. P. J. Abdul Kalam",
  },
};

export const METRICS = [
  { value: "3+", label: "Years Experience", detail: "Production Frontend & SaaS" },
  { value: "GIS", label: "Spatial Mapping", detail: "OpenLayers · WMS / WFS" },
  { value: "8.4", label: "B.Tech CGPA", detail: "Computer Science & Engg." },
];

export const MARQUEE_STACK = [
  "Angular",
  "TypeScript",
  "OpenLayers",
  "Tailwind CSS",
  "Chart.js",
  "Nx Monorepo",
  "Module Federation",
  "WMS / WFS",
  "REST APIs",
  "JavaScript",
  "Jest Testing",
  "Bootstrap 4",
  "HTML5 & CSS3",
  "Git",
];

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    caption: "01",
    description: "Scalable, accessible interfaces built for speed and visual precision.",
    skills: ["Angular", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap 4"],
  },
  {
    id: "gis",
    title: "GIS / Mapping",
    caption: "02",
    description: "Interactive spatial canvases, multi-layer controls, and geospatial standards.",
    skills: ["OpenLayers", "GIS Workflows", "Spatial-Data Visualization", "Map Interactions", "WMS / WFS"],
  },
  {
    id: "ui",
    title: "UI / Visualization",
    caption: "03",
    description: "Reusable component systems, analytics widgets, and fluid dashboards.",
    skills: ["Responsive UI", "Reusable Components", "Chart.js", "Analytics Dashboards", "Drag-and-Drop UI"],
  },
  {
    id: "architecture",
    title: "Architecture & Tools",
    caption: "04",
    description: "Modular monorepo engineering, testing rigor, and runtime optimization.",
    skills: ["Nx", "Module Federation", "Git", "REST APIs", "Jest / Testing", "Debugging", "Performance Optimization"],
  },
  {
    id: "core",
    title: "Core Strengths",
    caption: "05",
    description: "Thoughtful engineering foundations for complex product workflows.",
    skills: ["Problem Solving", "Code Optimization", "Cross-browser Compatibility", "Workflow Implementation"],
  },
];

export const EXPERIENCE = [
  {
    id: "dhineu",
    role: "Frontend Developer",
    company: "Dhineu Solution",
    location: "Hyderabad",
    period: "Jun 2024 – Present",
    current: true,
    tags: ["Angular", "TypeScript", "OpenLayers", "Tailwind CSS", "Chart.js", "Nx"],
    highlights: [
      "Develop and maintain production frontend features for GIS-domain SaaS applications using Angular, TypeScript and Tailwind CSS.",
      "Build responsive spatial-data interfaces, map-based workflows, layer/project/survey features and reusable UI components.",
      "Implement interactive map visualization and user interactions using OpenLayers; support GIS workflows including WMS/WFS-based data.",
      "Develop analytics and data-visualization interfaces using Chart.js and optimize dynamic frontend experiences.",
      "Work within an Nx monorepo and modular frontend architecture; debug issues, improve code quality and deliver product requirements.",
    ],
  },
  {
    id: "swima",
    role: "Frontend Developer",
    company: "Swima Info Technology",
    location: "Balasore",
    period: "Oct 2023 – Apr 2024",
    current: false,
    tags: ["HTML5", "CSS3", "JavaScript", "Bootstrap 4", "Responsive UI"],
    highlights: [
      "Developed responsive web interfaces and frontend features for business-oriented applications.",
      "Implemented reusable UI elements, responsive layouts and frontend enhancements based on application requirements.",
      "Worked on UI fixes, debugging and cross-browser responsive behavior.",
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: "neuspatial",
    index: "01",
    category: "GIS & SaaS",
    title: "NeuSpatial",
    subtitle: "No-Code GIS Platform",
    imgPath: neuspatialImg,
    summary:
      "Production no-code GIS platform enabling teams to create, analyze, and visualize spatial datasets through dynamic maps and intuitive workflows.",
    highlights: [
      "Production no-code GIS platform for creating, analyzing and visualizing spatial data.",
      "Developed Angular/OpenLayers map features, layer management and spatial-data visualization.",
      "Built dynamic map interactions and complex GIS workflows.",
    ],
    tech: ["Angular", "OpenLayers", "TypeScript", "Tailwind CSS", "WMS / WFS"],
    role: "Frontend Developer",
    featured: true,
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: "onedashboard",
    index: "02",
    category: "Analytics",
    title: "One Dashboard",
    subtitle: "Interactive Analytics Platform",
    imgPath: onedashboardImg,
    summary:
      "Drag-and-drop analytics platform with customizable widget layouts, reusable UI primitives, and crisp Chart.js visualizations for dynamic datasets.",
    highlights: [
      "Drag-and-drop analytics dashboard built with Angular and Tailwind CSS.",
      "Developed reusable components, customizable dashboard interactions and Chart.js visualizations for dynamic datasets.",
    ],
    tech: ["Angular", "Tailwind CSS", "Chart.js", "TypeScript", "Drag-and-Drop UI"],
    role: "Frontend Developer",
    featured: true,
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: "arjunlime",
    index: "03",
    category: "Web",
    title: "Arjunlime.com",
    subtitle: "Business Website",
    imgPath: arjunlimeImg,
    summary:
      "Clean, responsive product-selling business storefront engineered with Bootstrap 4, tuned for mobile responsiveness, cross-browser polish, and fast load times.",
    highlights: [
      "Responsive product-selling website developed using Bootstrap 4 with a clean UI.",
      "Implemented mobile responsiveness, cross-browser compatibility and frontend performance improvements.",
    ],
    tech: ["Bootstrap 4", "HTML5", "CSS3", "Responsive UI", "Performance"],
    role: "Frontend Developer",
    featured: true,
    liveUrl: "https://arjunlime.com/",
    githubUrl: null,
  },
];

export const ARCHIVE_PROJECTS = [
  {
    id: "lms",
    category: "Web",
    title: "Library Management System",
    subtitle: "Frontend Web App",
    imgPath: project3Img,
    summary:
      "User-friendly frontend interface for searching and managing library resources, built with clean HTML, CSS, and JavaScript.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://sushree-57.github.io/lms/",
    githubUrl: "https://github.com/Sushree-57/lms",
  },
  {
    id: "aquaculture",
    category: "Web",
    title: "Aquaculture & Global Relevance",
    subtitle: "Informational Web App",
    imgPath: project2Img,
    summary:
      "Responsive web application raising awareness about the global importance of aquaculture using PHP and Bootstrap.",
    tech: ["PHP", "Bootstrap", "Responsive UI"],
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: "construction",
    category: "Web",
    title: "Construction & Infrastructure System",
    subtitle: "Management Portal",
    imgPath: project1Img,
    summary:
      "Streamlined project coordination and communication features for construction operations built with PHP and structured web workflows.",
    tech: ["PHP", "HTML5", "CSS3"],
    liveUrl: "https://wivpl.com/",
    githubUrl: null,
  },
  {
    id: "cnn",
    category: "Analytics",
    title: "Image Classification using CNN",
    subtitle: "Academic Deep Learning Project",
    imgPath: project4Img,
    summary:
      "Convolutional Neural Network classifier trained to categorize images across multiple classes with high accuracy.",
    tech: ["Python", "CNN", "Deep Learning"],
    liveUrl: null,
    githubUrl: null,
  },
];

export const EDUCATION = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    institution: "Srinix College of Engineering, Balasore",
    period: "2018 – 2022",
    score: "CGPA: 8.4",
  },
  {
    degree: "12th — Science",
    institution: "Brilliance +2 Science College, Udala, Odisha",
    period: "2016 – 2018",
    score: "55%",
  },
  {
    degree: "10th",
    institution: "Ambika Girl’s High School, Balasore",
    period: "2015 – 2016",
    score: "79%",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Java Full Stack",
    issuer: "Professional Certification",
  },
];
