export const config = {
  personal: {
    name: "Yatin Sharma",
    title: "Full-Stack AI Engineer",
    shortBio: "I’m Yatin Sharma, a Full-Stack AI Engineer focused on building modern web applications powered by AI. I work across frontend, backend, databases, RAG systems, LLM integrations, automation workflows, and deployment.",
  },
  heroSequence: {
    // Ensure images are placed in /public/sequence/
    // Named sequentially like: frame_001.webp
    totalFrames: 192, // EDIT THIS to match the number of frames in /public/sequence/
    pathPattern: "/sequence/frame_",
    extension: "_delay-0.041s.webp",
    // e.g., "/sequence/frame_000_delay-0.066s.webp"
  },
  featureSequence: {
    // Ensure images are placed in /public/sequence2/
    // Named sequentially like: frame_000.webp
    totalFrames: 192, // EDIT THIS to match the number of frames in /public/sequence2/
    pathPattern: "/sequence2/frame_",
    extension: "_delay-0.041s.webp", // Update to match your actual extension
  },
  projects: [
    {
      title: "OBRIVE.COM",
      description: "Corporate web platform built with Next.js, backend APIs, authentication, production VPS deployment, PM2, and PostgreSQL.",
      tags: ["Next.js", "Node.js", "PostgreSQL", "VPS", "PM2"],
      link: "#",
    },
    {
      title: "AI Job Portal",
      description: "AI-powered job platform with resume parsing, embeddings, semantic search, RAG-style matching, and backend APIs.",
      tags: ["Django", "DRF", "pgvector", "Gemini Embeddings", "RAG"],
      link: "#",
    },
    {
      title: "House Price Prediction",
      description: "Full-stack ML project using Gradient Boosting with a Django API and Next.js frontend for real-time price predictions.",
      tags: ["Python", "scikit-learn", "Django", "Next.js", "ML"],
      link: "#",
    },
    {
      title: "Product Recommender",
      description: "AI-powered recommendation app using LLM APIs, prompt engineering, and full-stack deployment.",
      tags: ["Next.js", "OpenRouter", "API Routes", "AI"],
      link: "#",
    }
  ],
  skills: {
    Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    Backend: ["Python", "Django", "DRF", "FastAPI", "Node.js", "Express"],
    "AI/ML": ["RAG", "LLMs", "Agents", "LangChain", "LangGraph", "Embeddings", "Vector Search", "Prompt Engineering"],
    Databases: ["PostgreSQL", "MySQL", "Supabase", "Prisma", "pgvector", "Redis"],
    DevOps: ["Git", "GitHub", "Docker", "PM2", "Hostinger VPS", "Vercel"]
  },
  timeline: [
    {
      title: "Client Websites / OBRIVE work",
      date: "Recent",
      description: "Developing corporate web platforms with full-stack capabilities.",
    },
    {
      title: "Production Deployments",
      date: "2023",
      description: "Deploying applications to Hostinger VPS, Vercel, using Docker and PM2.",
    },
    {
      title: "ML Projects",
      date: "2023",
      description: "Built predictive models with scikit-learn and integrated them with web frontends.",
    },
    {
      title: "AI Job Portal / RAG Systems",
      date: "2022",
      description: "Developed AI-powered systems with semantic search and embeddings.",
    },
    {
      title: "Full-Stack AI Engineer Journey",
      date: "Start",
      description: "Began journey in AI and full-stack development.",
    }
  ],
  contact: {
    email: "yatins113@gmail.com", // Replace with actual email
    github: "https://github.com/yatin-coder07", // Replace with actual GitHub
    linkedin: "https://www.linkedin.com/in/yatin-sharma-12a34428b/" // Replace with actual LinkedIn
  }
};
