export interface PersonalInfo {
  name: string
  initials: string
  role: string
  targetRoles: string[]
  location: string
  email: string
  headlineSummary: string
  /**
   * Place your profile photo in `public/` (e.g. `public/profile.jpg`) and update this path if needed.
   */
  profilePhotoPath: string
  /**
   * Place your resume PDF in `public/resume.pdf` and update this path if needed.
   */
  resumePath: string
  resumeFileName: string
  links: {
    github: string
    linkedin: string
  }
}

export interface NavItem {
  label: string
  href: string
}

export interface SkillCategory {
  id: string
  title: string
  description: string
  skills: string[]
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  description: string
  tags: string[]
  /**
   * Set to the specific repository URL once published.
   * When null, the GitHub button safely links to your GitHub profile.
   */
  githubUrl: string | null
  /**
   * Set to a live deployment URL when available.
   * The Live Demo button only renders when a real URL is provided.
   */
  liveDemoUrl: string | null
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  location?: string
  period: string
  statusOrScore: string
  highlights: string[]
}

export interface CredentialItem {
  id: string
  type: string
  title: string
  issuer: string
  date: string
  description: string
  /**
   * Button label for viewing the certificate/credential (defaults to 'View Certificate').
   */
  ctaLabel?: string
  /**
   * Replace `null` with your verified certificate or credential URL.
   */
  certificateUrl: string | null
}

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Naga Manikanta Namburi',
  initials: 'NM',
  role: 'Generative AI Developer',
  targetRoles: ['Generative AI Developer Intern', 'AI Automation Intern'],
  location: 'Ongole, Andhra Pradesh, India',
  email: 'namburimani75@gmail.com',
  headlineSummary:
    'B.Tech Computer Science student building practical Generative AI applications, Retrieval-Augmented Generation (RAG) pipelines, agentic workflows, and automated backend systems.',
  profilePhotoPath: '/profile.jpg',
  resumePath: '/resume.pdf',
  resumeFileName: 'Naga_Manikanta_Namburi_Resume.pdf',
  links: {
    github: 'https://github.com/namburimani75-del',
    linkedin: 'https://www.linkedin.com/in/n-nagamanikanta-751b303ba/',
  },
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const ABOUT_CONTENT = {
  intro:
    'I am currently pursuing a B.Tech in Computer Science and Engineering (Lateral Entry) at QIS College of Engineering and Technology, Ongole, following my Diploma in Electronics and Communication Engineering.',
  focus:
    'My primary focus is on Generative AI, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), AI Agents, and AI Automation. I enjoy turning emerging AI capabilities into reliable, practical applications backed by clean APIs and structured workflows.',
  pillars: [
    {
      title: 'RAG & Knowledge Systems',
      description:
        'Designing document retrieval pipelines with vector search and grounded LLM responses for domain-specific assistants.',
    },
    {
      title: 'Agentic & Workflow Automation',
      description:
        'Building multi-step reasoning flows and connecting APIs using LangGraph and n8n to automate repetitive operational tasks.',
    },
    {
      title: 'Full-Stack AI Integration',
      description:
        'Pairing Python AI services and FastAPI or Node.js backends with clean, accessible web interfaces.',
    },
  ],
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'generative-ai',
    title: 'Generative AI',
    description: 'Core frameworks and architectures for LLM-powered systems.',
    skills: ['LLMs', 'RAG', 'AI Agents', 'LangChain', 'LangGraph'],
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    description: 'Orchestrating automated pipelines and event-driven workflows.',
    skills: ['n8n', 'Workflow Automation'],
  },
  {
    id: 'programming',
    title: 'Programming',
    description: 'Languages used across AI scripting, backend logic, and core CS.',
    skills: ['Python', 'Java', 'C++', 'JavaScript'],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Building RESTful services and APIs to serve AI models.',
    skills: ['FastAPI', 'Node.js', 'Express'],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Structured and document data persistence for applications.',
    skills: ['MongoDB', 'SQLite'],
  },
  {
    id: 'tools',
    title: 'Tools & Vector Search',
    description: 'Version control, embeddings, and model ecosystem tooling.',
    skills: ['Git', 'GitHub', 'FAISS', 'Hugging Face'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'carepilot-ai',
    title: 'CarePilot-AI – AI Health Copilot',
    category: 'Generative AI Application',
    description:
      'An AI health copilot concept focused on structured health-query assistance and clear, user-friendly guidance powered by LLM workflows and a Python backend.',
    tags: ['Python', 'LLMs', 'LangChain', 'FastAPI'],
    githubUrl: null, // Update with repository URL, e.g. 'https://github.com/namburimani75-del/carepilot-ai'
    liveDemoUrl: null, // Add live URL only when deployed
  },
  {
    id: 'intelligent-rag-hr',
    title: 'Intelligent RAG – HR Help Desk Chatbot',
    category: 'Retrieval-Augmented Generation',
    description:
      'A RAG-based HR help desk assistant designed to index policy documents with vector embeddings and answer employee questions using retrieved context.',
    tags: ['Python', 'RAG', 'FAISS', 'LangChain', 'FastAPI'],
    githubUrl: null,
    liveDemoUrl:
      'https://intelligent-hr-rag-assistant-heqivzpjbjsbjdjwf8fsb3.streamlit.app/',
  },
  {
    id: 'ai-study-assistant',
    title: 'AI Study Assistant',
    category: 'AI Agents & Learning',
    description:
      'An interactive study companion built to help students break down technical topics, clarify concepts, and organize structured learning sessions with LLMs.',
    tags: ['Python', 'LLMs', 'AI Agents', 'Hugging Face'],
    githubUrl: null,
    liveDemoUrl: 'https://huggingface.co/spaces/maniruthless/study23',
  },
  {
    id: 'ai-study-notes-assistant',
    title: 'AI Study Notes Assistant',
    category: 'Document Intelligence',
    description:
      'A study notes workflow assistant focused on summarizing academic material and organizing key takeaways for faster revision.',
    tags: ['Python', 'RAG', 'LangChain', 'SQLite'],
    githubUrl: null,
    liveDemoUrl:
      'https://ai-study-notes-assistant-mg8b4pcmsa9keg79bgahs7.streamlit.app/',
  },
  {
    id: 'ai-automation-workflows',
    title: 'AI Automation Workflows',
    category: 'Workflow Automation',
    description:
      'Modular n8n and API-driven automation workflows connecting LLM processing steps with external webhooks, notifications, and data routing.',
    tags: ['n8n', 'Workflow Automation', 'LLMs', 'Node.js'],
    githubUrl: null,
    liveDemoUrl: null,
  },
]

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-cse',
    degree: 'B.Tech in Computer Science and Engineering (Lateral Entry)',
    institution: 'QIS College of Engineering and Technology',
    location: 'Ongole',
    period: '2025 – 2028',
    statusOrScore: 'Currently Pursuing',
    highlights: [
      'Direct second-year lateral entry into Computer Science and Engineering.',
      'Focusing coursework and self-directed projects on Generative AI, RAG systems, and backend engineering.',
    ],
  },
  {
    id: 'diploma-ece',
    degree: 'Diploma in Electronics and Communication Engineering (ECE)',
    institution: 'Smt. Seetha Polytechnic',
    period: '2021 – 2024',
    statusOrScore: '72.06%',
    highlights: [
      'Built a strong foundation in engineering problem-solving, digital systems, and structured programming.',
    ],
  },
  {
    id: 'ssc-10th',
    degree: 'SSC – 10th Class',
    institution: 'Geetanjali English Medium High School',
    // location: 'City (Optional — add if desired)',
    period: '2021',
    statusOrScore: 'GPA: 9.7/10',
    highlights: [], // Optional: add achievements or coursework highlights here
  },
]

/**
 * Verified credentials, academy participation, and hackathon achievements.
 */
export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'nxtwave-ai-vision-chatbot',
    type: 'Project Completion',
    title: 'Build Your Own AI Vision Chatbot – Project Completion',
    issuer: 'NxtWave Academy (CCBP 4.0)',
    date: 'October 2026',
    description:
      'Completed the "Build Your Own AI Vision Chatbot" project through NxtWave Academy.',
    ctaLabel: 'View Certificate',
    certificateUrl:
      'https://cdn1.ccbp.in/misc/skill-build-your-own-ai-vision-workshop-completion/KEJEWCAMB6.png',
  },
  {
    id: 'nxtwave-ai-first-engineer',
    type: 'Academy Event / Participation',
    title: 'Becoming an AI-First Engineer',
    issuer: 'NxtWave Academy (CCBP 4.0)',
    date: 'October 2026',
    description:
      'Participated in the NxtWave Academy session "Becoming an AI-First Engineer."',
    ctaLabel: 'View Credential',
    certificateUrl:
      'https://cdn1.ccbp.in/misc/acad-becoming-an-ai-first-engineer/DO5PHH71G7.png',
  },
  {
    id: 'hacxlerate-2026',
    type: 'Hackathon – Certificate of Participation',
    title: 'HacXLerate 2026',
    issuer: 'Organizer: byteXL',
    date: 'November 2026',
    description: 'Project: AI-Powered Personal Health Copilot (CarePilot-AI).',
    certificateUrl:
      'https://drive.google.com/file/d/14kfhUC5sprXSo-VpzM_F3H5HN-NPtGem/view?usp=drive_link',
  },
]
