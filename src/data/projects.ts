export interface ProjectMetrics {
  [key: string]: string;
}

export interface ProjectLinks {
  repo: string;
  live: string;
}

export interface Project {
  id: string;
  name: string;
  status: "ACTIVE" | "STANDBY" | "ARCHIVED";
  statusColor: string;
  tech: string[];
  tags: string[];
  desc: string;
  metrics: ProjectMetrics;
  links: ProjectLinks;
}

export const projects: Project[] = [
  {
    id: "binge",
    name: "BINGE",
    status: "ACTIVE",
    statusColor: "#00ff66",
    tech: ["React", "Node.js", "Socket.io", "Express", "TailwindCSS"],
    tags: ["Fullstack", "Real-Time", "WebRTC"],
    desc: "A premium collaborative media synchronization engine that enables multiple users to stream and watch video content in perfect sync. Employs low-latency WebSockets to handle real-time synchronization of player actions (play/pause/seek) alongside custom group chat channels.",
    metrics: { 
      "PROTOCOL": "WebSocket", 
      "LATENCY": "<50ms", 
      "ENGINE": "Socket.io", 
      "VIBE": "Cooperative" 
    },
    links: { 
      repo: "https://github.com/kush11-m/Binge", 
      live: "https://syncstream-frontend.vercel.app" 
    }
  },
  {
    id: "syncly",
    name: "SYNCLY",
    status: "ACTIVE",
    statusColor: "#00ff66",
    tech: ["TypeScript", "React", "Vite", "CSS Modules", "Framer Motion"],
    tags: ["Frontend", "Productivity", "Interactive"],
    desc: "A developer-centric collaborative scheduling dashboard and timeline visualizer. Features highly interactive grid layouts, custom drag-and-drop planning tracks, and instant client-side scheduling models optimized under a Vite-based modular pipeline.",
    metrics: { 
      "COMPILER": "Vite/TS", 
      "LOAD_TIME": "<0.8s", 
      "GRID": "CSS Grid", 
      "ANIMATION": "Framer" 
    },
    links: { 
      repo: "https://github.com/kush11-m/Syncly", 
      live: "https://syncly-kush.vercel.app/" 
    }
  },
  {
    id: "linkedin-post-generator",
    name: "LINKEDIN_POST_GENERATOR",
    status: "ACTIVE",
    statusColor: "#00ff66",
    tech: ["Python", "Streamlit", "OpenAI GPT-4", "LangChain", "CSS"],
    tags: ["AI", "LLM", "Python"],
    desc: "An AI-powered professional copywriter tool utilizing LLMs to draft optimized, high-impact LinkedIn content. Implements custom structured prompting pipelines to generate engaging hooks, professional summaries, and tag suggestions aimed at maximizing organic post impressions.",
    metrics: { 
      "MODEL": "GPT-4o", 
      "FRAMEWORK": "Streamlit", 
      "RESPONSE": "1.2s", 
      "TUNING": "LangChain" 
    },
    links: { 
      repo: "https://github.com/kush11-m/LinkedIn-Post-Generator", 
      live: "https://linkedin-post-generator-kush.streamlit.app/" 
    }
  },
  {
    id: "student-github-reviewer",
    name: "STUDENT_GITHUB_REVIEWER",
    status: "ACTIVE",
    statusColor: "#00ff66",
    tech: ["Python", "Streamlit", "GitHub API", "AST Parser", "Pandas"],
    tags: ["Automation", "API", "Python"],
    desc: "An automated grading and static analysis engine that reviews student GitHub repositories for styling compliance, architectural patterns, and file structure. Utilizes abstract syntax tree (AST) scanning to grade code quality and generate tabular evaluation metrics via Streamlit.",
    metrics: { 
      "API_INTEG": "GitHub v3", 
      "PARSER": "AST Engine", 
      "REPORTS": "Pandas DB", 
      "VERIFICATION": "Static" 
    },
    links: { 
      repo: "https://github.com/kush11-m/student-github-reviewer", 
      live: "https://student-app-reviewer-kush.streamlit.app/" 
    }
  },
  {
    id: "cozycam",
    name: "COZYCAM",
    status: "ACTIVE",
    statusColor: "#00ff66",
    tech: ["TypeScript", "React", "HTML5 Canvas", "CSS Shaders", "WebRTC"],
    tags: ["Frontend", "Creative", "Interactive"],
    desc: "A beautiful, retro-inspired virtual camera utility and canvas processing sandbox. Accesses real-time WebRTC media streams directly inside the browser, layering custom CSS matrices and Canvas filter configurations to create retro snapshot photos.",
    metrics: { 
      "FPS": "60 FPS", 
      "RESOLUTION": "1080p", 
      "ENGINE": "Canvas 2D", 
      "SHADERS": "CSS/SVG" 
    },
    links: { 
      repo: "https://github.com/kush11-m/CozyCam", 
      live: "https://cozycam.vercel.app/" 
    }
  },
  {
    id: "stoxie",
    name: "STOXIE",
    status: "ACTIVE",
    statusColor: "#00ff66",
    tech: ["TypeScript", "React", "Vite", "Chart.js", "Financial APIs"],
    tags: ["Frontend", "Dashboard", "Fintech"],
    desc: "A responsive portfolio visualizer and financial tracker. Integrates lightweight, dynamic data charts and layout widgets to illustrate stock breakdowns, asset distribution coefficients, and historical portfolio returns.",
    metrics: { 
      "CHARTS": "Chart.js", 
      "BUNDLER": "Vite", 
      "CACHING": "SWR/Hooks", 
      "LAYOUT": "Responsive" 
    },
    links: { 
      repo: "https://github.com/kush11-m/Stoxie", 
      live: "https://stoxie.vercel.app/" 
    }
  },
  {
    id: "mechro",
    name: "MECHRO",
    status: "ACTIVE",
    statusColor: "#00ff66",
    tech: ["HTML5", "CSS Grid", "Vanilla JS", "Web Audio API"],
    tags: ["Frontend", "Interactive", "Creative"],
    desc: "An interactive, web-based mechanical keyboard simulator and layout customizer. Integrates the Web Audio API to trigger high-fidelity keystroke samples corresponding to distinct mechanical switch characters (linear, tactile, clicky) with CSS depression key animations.",
    metrics: { 
      "AUDIO": "Web Audio", 
      "LAYOUT": "ANSI 60%", 
      "TRIGGERS": "Keydown/SVG", 
      "LATENCY": "~0ms" 
    },
    links: { 
      repo: "https://github.com/kush11-m/Mechro", 
      live: "https://mechro.vercel.app" 
    }
  }
];
