export const personalInfo = {
  name: 'Ayantika Jana',
  role: 'Computer Science and Engineering Student | Cybersecurity Enthusiast | Software Developer | AI Explorer',
  headline: 'Building Secure, Intelligent & Meaningful Technology.',
  heroSubtext:
    "I'm a Computer Science and Cyber Security student exploring the intersection of software engineering, artificial intelligence, and secure technology. I enjoy turning ideas into practical projects and continuously learning through building.",
  brandPhilosophy:
    'I enjoy building technology that solves practical problems, exploring emerging technologies, and understanding how software can be made more intelligent, secure, and reliable.',
  location: 'Bhubaneswar, Odisha, India',
  email: 'ayantikajana01@gmail.com',
  github: 'https://github.com/Ayantika2006',
  linkedin: 'https://www.linkedin.com/in/ayantika-jana-0103b6321/',
  resumePath: '/Ayantika_Jana_Resume.pdf',
};

export const skillCategories = [
  {
    title: 'Programming',
    accent: 'purple',
    skills: ['Python', 'JavaScript', 'Java'],
  },
  {
    title: 'Frontend',
    accent: 'cyan',
    skills: ['HTML', 'CSS', 'React.js'],
  },
  {
    title: 'Backend',
    accent: 'purple',
    skills: ['FastAPI', 'Flask', 'REST APIs', 'Supabase'],
  },
  {
    title: 'Tools & Platforms',
    accent: 'cyan',
    skills: ['Git', 'GitHub', 'Docker', 'Streamlit'],
  },
  {
    title: 'Security & AI Domains',
    accent: 'purple',
    skills: [
      'Cybersecurity Fundamentals',
      'Cryptography',
      'Network Security',
      'Machine Learning',
      'Generative AI',
      'Prompt Engineering',
      'Blockchain Fundamentals',
    ],
  },
];

export const internships = [
  {
    role: 'Backend / Backend AI Intern',
    organization: 'FlyRank',
    period: 'Internship Experience',
    summary:
      'Engineered Python backend services, RESTful endpoints, and authentication workflows with comprehensive automated test coverage.',
    highlights: [
      'Built and maintained backend services using Python, FastAPI, and Flask.',
      'Designed REST APIs and integrated Supabase database and authentication layers.',
      'Performed systematic backend testing and debugging, achieving 26/26 passing backend tests and 14/14 passing authentication tests.',
    ],
    tags: ['Python', 'FastAPI', 'Flask', 'REST APIs', 'Supabase', 'API Testing'],
  },
  {
    role: 'AI for Sustainability Intern',
    organization: '1M1B (in collaboration with IBM SkillsBuild)',
    period: 'July – September 2026',
    summary:
      'Developed an AI-driven sustainability solution focused on intelligent waste classification and actionable disposal guidance.',
    highlights: [
      'Designed a multimodal waste classification and segregation workflow.',
      'Implemented TF-IDF-based information retrieval to match waste categories with structured disposal knowledge.',
      'Generated practical waste disposal recommendations to support sustainable segregation habits.',
    ],
    tags: ['Artificial Intelligence', 'Multimodal Classification', 'TF-IDF', 'Python', 'Sustainability'],
  },
  {
    role: 'React JS Intern',
    organization: 'UptoSkills',
    period: 'Internship Experience',
    summary:
      'Built modular, responsive user interfaces and connected frontend components with backend APIs.',
    highlights: [
      'Developed reusable, component-based frontend interfaces using React.js and JavaScript.',
      'Ensured responsive layouts across desktop and mobile screen sizes.',
      'Handled frontend state management, API integration, and UI debugging.',
    ],
    tags: ['React.js', 'JavaScript', 'Component Architecture', 'State Management', 'REST Integration'],
  },
];

export const projects = [
  {
    title: 'W5 Polite Scraper',
    category: 'Backend & Data Engineering',
    description:
      'A browser-free web scraping engine designed for responsible, structured data collection with cache-first retrieval and resilient error handling.',
    features: [
      'Cache-first request architecture to minimize redundant network calls',
      'Configurable request timeouts and polite rate-limiting delays',
      'Schema-validated JSON output powered by Pydantic models',
    ],
    technologies: ['Python', 'Requests', 'BeautifulSoup', 'Pydantic', 'JSON'],
    githubUrl: 'https://github.com/Ayantika2006/W5-polite-scraper',
    featured: true,
  },
  {
    title: 'TrimNet-P – Authenticity & Phishing Detection',
    category: 'Cybersecurity & Multimodal AI',
    description:
      'A multimodal phishing and authenticity verification system combining natural language transformer analysis with visual inspection and backend API testing.',
    features: [
      'BERT-based text analysis to detect deceptive phishing language patterns',
      'EfficientNet-based image analysis for visual authenticity verification',
      'Structured API endpoints validated through automated testing',
    ],
    technologies: ['Python', 'BERT', 'EfficientNet', 'Machine Learning', 'REST API'],
    githubUrl: 'https://github.com/Ayantika2006',
    featured: true,
  },
  {
    title: 'Multi-Algorithm Text Encryption Application',
    category: 'Applied Cryptography',
    description:
      'An interactive cryptographic utility enabling users to encrypt and decrypt text payloads using symmetric and asymmetric encryption standards.',
    features: [
      'Supports AES and DES symmetric block ciphers alongside RSA asymmetric encryption',
      'Interactive web interface built with Streamlit for real-time encryption/decryption workflows',
      'Clean separation of key handling and cipher execution logic',
    ],
    technologies: ['Python', 'Streamlit', 'AES', 'DES', 'RSA', 'Cryptography'],
    githubUrl: 'https://github.com/Ayantika2006',
    featured: true,
  },
  {
    title: 'Backend Service & Authentication Suite (FlyRank)',
    category: 'Backend Engineering',
    description:
      'Backend development capstone and API architecture featuring Supabase authentication, relational persistence, and verified test suites.',
    features: [
      'RESTful API architecture built with FastAPI and Flask',
      'Supabase integration for user authentication and data persistence',
      'Verified reliability with 26/26 backend tests and 14/14 auth tests passing',
    ],
    technologies: ['Python', 'FastAPI', 'Flask', 'Supabase', 'REST APIs'],
    githubUrl: 'https://github.com/Ayantika2006',
    featured: false,
  },
  {
    title: 'AI Waste Segregation & Disposal Advisor (1M1B)',
    category: 'Applied AI & Sustainability',
    description:
      'Sustainability-focused AI system built during the 1M1B – IBM SkillsBuild internship to classify waste and retrieve disposal recommendations.',
    features: [
      'Multimodal waste classification and category segregation',
      'TF-IDF similarity retrieval for matching disposal guidelines',
      'Actionable disposal recommendation output for end users',
    ],
    technologies: ['Python', 'TF-IDF', 'Multimodal AI', 'NLP'],
    githubUrl: 'https://github.com/Ayantika2006',
    featured: false,
  },
];

export const education = {
  degree: 'Bachelor of Technology (B.Tech) – Computer Science and Engineering',
  specialization: 'Cyber Security',
  institution: "Siksha 'O' Anusandhan Deemed to be University",
  instituteShort: 'Institute of Technical Education and Research (ITER), Bhubaneswar',
  period: '2024 – 2028',
  cgpa: '8.8 / 10',
  status: 'Third-Year Undergraduate Student',
};
