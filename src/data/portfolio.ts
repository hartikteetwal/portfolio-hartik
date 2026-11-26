export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location?: string;
  description: string[];
  highlights?: string[];
  logo?: string;
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  link?: string;
  github?: string;
  thumbnail: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  about: string;
  profileImage: string;
  blogUrl?: string;
  social: SocialLink[];
  skills: {
    backend: string[];
    frontend: string[];
    database: string[];
    cloud: string[];
    tools: string[];
    concepts: string[];
  };
  experience: Experience[];
  projects: Project[];
}

export const portfolioData: PortfolioData = {
  name: "Hartik Teetwal",
  role: "Mern Stack Developer",
  about:
    "B.Tech graduate in Computer Science & Engineering with hands-on experience in MERN Stack development. Skilled in building responsive and scalable web applications using React.js, Next.js, Node.js, Express.js, and MongoDB.Experienced in developing REST APIs, authentication systems, and modern user interfaces.Passionate about problem- solving, continuous learning, and leveraging Generative AI and emerging technologies to build innovative digital solutions.",
  profileImage: "/images/profile.jpeg",
  blogUrl: "https://medium.com/@lordarcadius",
  social: [
    {
      platform: "GitHub",
      url: "https://github.com/hartikteetwal",
      icon: "Github",
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/hartik-teetwal",
      icon: "Linkedin",
    },
    // {
    //   platform: "X",
    //   url: "https://x.com/lordarcadius",
    //   icon: "Twitter", // Lucide might not have X yet, using Twitter as fallback or X if available in next step
    // },
    {
      platform: "Instagram",
      url: "https://www.instagram.com/hartikteetwal",
      icon: "Instagram",
    },
    {
      platform: "Email",
      url: "mailto:teetwalhartik@gmail.com",
      icon: "Mail",
    },
  ],
  skills: {
    backend: [
      "Node.js",
      "Express.js",
      "JavaScript",
      "REST APIs",
      "JWT Authentication",
      "Multer",
      "Socket.IO",
      "Cron Jobs",
      "File Upload",
      "Cloudinary"
    ],

    frontend: [
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Redux Toolkit",
      "React Router",
      "Axios"
    ],

    database: [
      "MongoDB",
      "Mongoose",
      "MySQL"
    ],

    cloud: [
      "AWS EC2",
      "AWS S3",
      "AWS IAM",
      "AWS Lambda",
      "Docker"
    ],

    tools: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "MongoDB Compass",
      "Docker Desktop",
      "npm"
    ],

    concepts: [
      "MVC Architecture",
      "Authentication & Authorization",
      "API Integration",
      "Database Design",
      "Responsive Design",
      "CRUD Operations",
      "Error Handling",
      "Async Programming",
      "JSON",
      "Environment Variables"
    ]
  },
  experience: [
    {
      company: "Ezbizsoft Technology Pvt. Ltd.",
      role: "Full-Stack MERN Developer",
      period: "Dec 2024 - Present",
      location: "Noida / Ghaziabad, India",
      description: [
        "Architected and developed scalable RESTful APIs and real-time services using Node.js, Express.js, Socket.IO, and MongoDB/MySQL for production FinTech and enterprise SaaS platforms.",
        "Built dynamic, responsive frontend applications with React.js, Next.js, and Redux Toolkit—implementing multi-step onboarding workflows, role-based access control (RBAC), and real-time dashboards.",
        "Designed optimized relational and NoSQL database schemas, implemented secure OTP & JWT authentication flows, and integrated AWS S3, Nodemailer, and payment/document APIs.",
        "Containerized full-stack applications using Docker and managed production deployments on AWS (EC2, IAM, S3) with Nginx and PM2, streamlining release cycles and server reliability.",
        "Collaborated closely with product and UI teams to ship end-to-end features, debug production bottlenecks, and improve API response times."
      ],
      highlights: [
        "Finedge Wealth Platform",
        "QRevo Campaign System",
        "Real-time Chat & Notifications",
        "AWS & Docker Deployment"
      ]
    },
  ],
  projects: [
    {
      title: "Finedge - Wealth Management & Investing Platform",
      description:
        "Developed a digital investment, financial planning, and wealth management platform using React.js, Node.js, Express.js, MongoDB, and Bootstrap, designed as a scalable full- stack application with a modular architecture.",
      techStack: ["React.js", "Node.js", "Express.js", "Bootstrap","MongoDB"],
      link: "https://www.finedge.in/",
      // github: "https://github.com/Coders-Of-XDA-OT/covid19-status-android",
      thumbnail: "/images/projects/finedge.png",
    },
    {
      title: "Ecowear - E-commerce Clothing Website",
      description:
        "Designed and developed an engaging, responsive, user-friendly, and scalable e-commerce website for selling clothing and accessories, providing an exceptional online shopping experience.",
      techStack: ["React.js", "Node.js", "Express.js", "Tailwind CSS","MongoDB"],
      link: "https://ecowear.netlify.app/",
      // github: "https://github.com/lordarcadius/electrablue_mido",
      thumbnail: "/images/projects/ecowear.png",
    },
    {
      title: "Portfolio Website",
      description:
        "A previous version of my personal portfolio website showcasing my projects, work experience, and resume before launching the further iterations built in more modern tech stack.",
      techStack: ["React.js", "Node.js", "Bootstrap"],
      link: "https://hartik-portfolio.netlify.app",
      // github: "http://localhost:3000/",
      thumbnail: "/images/projects/portfolio.png",
    },
    {
      title: "QRevo - QR Code Campaign Management Platform",
      description:
        "Developed a QR Code Campaign Management web application using Next.js, Bootstrap, and MySQL, supporting VCard, Marketing, Exhibition and Authentication QR campaigns.Implemented bulk QR generation, download functionality, and scan tracking to manage and analyze user interactions across campaigns.",
      techStack: ["Next.js", "Bootstrap", "MySQL"],
      link: "https://app.qrevo.in/authentication/sign-in/",
      // github: "https://github.com/lordarcadius/ABS-Tweaks",
      thumbnail: "/images/projects/qr-revo.png",
    },
    {
      title: "Tamato - Food Delivery",
      description:
        "Designed and developed a responsive, user-friendly, and scalable food delivery web application, enabling customers to browse menus, place orders, and enjoy a seamless online ordering experience with an intuitive interface.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind"],
      link: "https://food-tamato.netlify.app/",
      // github: "",
      thumbnail: "/images/projects/tamato.png",
    },
    {
      title: "AI-Powered Interview Preparation & Resume Optimization Platform",
      description:
        "Designed and developed a scalable AI-powered interview preparation platform using the MERN Stack, integrating Google Gemini AI for interview generation and resume analysis.Implemented JWT authentication, resume PDF parsing, AI- based interview evaluation, report generation, and secure REST APIs while following responsive UI principles.",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB","Gemini AI"],
      link: "https://gen-ai-resume-frontend.vercel.app/",
      // github: "",
      thumbnail: "/images/projects/interview.png",
    },
  ],
};
