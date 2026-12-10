import { ArchiveRepository } from '@/types/project';

const GITHUB_BASE = 'https://github.com/Sachin12054';

/**
 * Verified deduplicated repository inventory from Sachin12054.
 * AgenticGrid is deduplicated into a single canonical entry and Chiven is excluded.
 */
export const buildArchiveRepositories: ArchiveRepository[] = [
  {
    name: 'adaptive-llm-orchestrator',
    description:
      'Adaptive multi-LLM routing system using LinUCB & Thompson Sampling contextual bandits with BGE-M3 embeddings and Ollama.',
    category: 'llm-genai',
    language: 'Python',
    technologies: ['Python', 'FastAPI', 'React', 'Ollama', 'LinUCB'],
    githubUrl: `${GITHUB_BASE}/adaptive-llm-orchestrator`,
    featured: true,
    status: 'Completed',
  },
  {
    name: 'Gene-Copilot',
    description:
      'Genomic variant interpretation platform with VCF processing, ML/DL pathogenicity prediction, SHAP explainability, and RAG.',
    category: 'ai-ml',
    language: 'Python',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'SHAP', 'RAG'],
    githubUrl: `${GITHUB_BASE}/Gene-Copilot`,
    featured: true,
    status: 'Completed',
  },
  {
    name: 'Finze',
    description:
      'Cross-platform AI personal finance application with receipt scanning, DistilBERT categorization, budgets, and analytics.',
    category: 'mobile',
    language: 'TypeScript',
    technologies: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'DistilBERT'],
    githubUrl: `${GITHUB_BASE}/Finze`,
    featured: true,
    status: 'Completed',
  },
  {
    name: 'DJ_Org',
    description:
      'Relax cross-platform DJ event, booking, payment dues, calendar, and PDF invoice app built with Expo SDK 54.',
    category: 'mobile',
    language: 'TypeScript',
    technologies: ['React Native', 'Expo', 'TypeScript', 'Firestore'],
    githubUrl: `${GITHUB_BASE}/DJ_Org`,
    featured: true,
    status: 'Completed',
  },
  {
    name: 'AgenticGrid',
    description:
      'Structured AI workflow and modular orchestration repository under Sachin12054.',
    category: 'llm-genai',
    technologies: ['Python', 'AI Workflows'],
    githubUrl: `${GITHUB_BASE}/AgenticGrid`,
    featured: true,
    status: 'Completed',
  },
  {
    name: 'IDS_Project',
    description:
      'Time-series network intrusion detection system on CSE-CIC-IDS2018 comparing SARIMA, XGBoost, Random Forest, and LSTM.',
    category: 'cybersecurity',
    language: 'Python',
    technologies: ['Python', 'PyTorch', 'XGBoost', 'SARIMA', 'LSTM'],
    githubUrl: `${GITHUB_BASE}/IDS_Project`,
    status: 'Completed',
  },
  {
    name: 'IDS_Project-main',
    description:
      'Main-branch mirror of the network intrusion detection research pipeline and streaming experiments.',
    category: 'cybersecurity',
    language: 'Python',
    technologies: ['BiLSTM', 'XGBoost', 'Kafka'],
    githubUrl: `${GITHUB_BASE}/IDS_Project-main`,
    status: 'Completed',
  },
  {
    name: 'Sepsis_Prediction',
    description:
      'Clinical decision-support prototype for early sepsis risk screening using STFT features and a 9-algorithm ensemble.',
    category: 'ai-ml',
    language: 'Python',
    technologies: ['Python', 'Flask', 'XGBoost', 'LightGBM', 'SMOTE'],
    githubUrl: `${GITHUB_BASE}/Sepsis_Prediction`,
    status: 'Completed',
  },
  {
    name: 'RNA-Structure-Prediction',
    description:
      'Desktop RNA secondary structure prediction tool using Nussinov dynamic programming and an interactive Tkinter GUI.',
    category: 'ai-ml',
    language: 'Python',
    technologies: ['Python', 'Dynamic Programming', 'Tkinter', 'draw_rna'],
    githubUrl: `${GITHUB_BASE}/RNA-Structure-Prediction`,
    status: 'Completed',
  },
  {
    name: 'Cognito',
    description:
      'Academic workflow application combining Expo React Native, FastAPI, Supabase, pgvector, LangGraph, and Neo4j.',
    category: 'mobile',
    language: 'TypeScript',
    technologies: ['React Native', 'FastAPI', 'Supabase', 'pgvector', 'LangGraph'],
    githubUrl: `${GITHUB_BASE}/Cognito`,
    status: 'Completed',
  },
  {
    name: 'Finze_Backend',
    description:
      'Backend API services supporting the Finze personal finance ecosystem.',
    category: 'backend',
    language: 'JavaScript',
    technologies: ['Node.js', 'Firebase', 'REST APIs'],
    githubUrl: `${GITHUB_BASE}/Finze_Backend`,
    status: 'Completed',
  },
  {
    name: 'Skill_Surge_Backend',
    description:
      'Node.js REST API and database persistence service for Skill Surge.',
    category: 'backend',
    language: 'JavaScript',
    technologies: ['Node.js', 'REST APIs', 'Database'],
    githubUrl: `${GITHUB_BASE}/Skill_Surge_Backend`,
    status: 'Completed',
  },
  {
    name: 'Electroneum_MicroUtility_Payment_System',
    description:
      'Micro-utility digital payment workflow and API transaction handling repository.',
    category: 'backend',
    technologies: ['Payments', 'Backend', 'APIs'],
    githubUrl: `${GITHUB_BASE}/Electroneum_MicroUtility_Payment_System`,
    status: 'Completed',
  },
  {
    name: 'Jarvis_V2',
    description:
      'Second-iteration AI assistant repository for automated command handling and conversational workflows.',
    category: 'llm-genai',
    language: 'Python',
    technologies: ['Python', 'AI Assistant', 'Automation'],
    githubUrl: `${GITHUB_BASE}/Jarvis_V2`,
    status: 'Completed',
  },
  {
    name: 'Jarvis',
    description:
      'Initial AI assistant automation prototype.',
    category: 'llm-genai',
    language: 'Python',
    technologies: ['Python', 'Automation'],
    githubUrl: `${GITHUB_BASE}/Jarvis`,
    status: 'Completed',
  },
  {
    name: 'NovaSpark',
    description:
      'Software engineering project repository in the Sachin12054 GitHub archive.',
    category: 'other',
    technologies: ['Software Engineering'],
    githubUrl: `${GITHUB_BASE}/NovaSpark`,
    status: 'Completed',
  },
  {
    name: 'Github-Find',
    description:
      'GitHub user and repository lookup utility built with web frontend tooling.',
    category: 'fullstack',
    language: 'JavaScript',
    technologies: ['JavaScript', 'GitHub API'],
    githubUrl: `${GITHUB_BASE}/Github-Find`,
    status: 'Completed',
  },
  {
    name: 'Portfolio',
    description:
      'Personal developer portfolio web application built with React, TypeScript, Vite, and Tailwind CSS.',
    category: 'fullstack',
    language: 'TypeScript',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    githubUrl: `${GITHUB_BASE}/Portfolio`,
    status: 'Completed',
  },
  {
    name: 'E-Commerce',
    description:
      'Full-stack shopping platform covering product browsing, cart state, and checkout flows.',
    category: 'fullstack',
    language: 'TypeScript',
    technologies: ['React', 'TypeScript', 'REST APIs'],
    githubUrl: `${GITHUB_BASE}/E-Commerce`,
    status: 'Completed',
  },
  {
    name: 'Travel-Website',
    description:
      'Responsive travel discovery website with destination-oriented layouts.',
    category: 'fullstack',
    language: 'JavaScript',
    technologies: ['React', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: `${GITHUB_BASE}/Travel-Website`,
    status: 'Completed',
  },
  {
    name: 'restaurant-menu',
    description:
      'Clean, mobile-first digital restaurant menu web application.',
    category: 'fullstack',
    language: 'JavaScript',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: `${GITHUB_BASE}/restaurant-menu`,
    status: 'Completed',
  },
  {
    name: 'Venket-Enterprises',
    description:
      'Business web application with product showcase and customer contact sections.',
    category: 'fullstack',
    language: 'TypeScript',
    technologies: ['React', 'TypeScript'],
    githubUrl: `${GITHUB_BASE}/Venket-Enterprises`,
    status: 'Completed',
  },
  {
    name: 'AI_Expense_P',
    description:
      'Early prototype exploring OCR and ML classification for expense tracking.',
    category: 'ai-ml',
    language: 'Python',
    technologies: ['Python', 'OCR', 'ML'],
    githubUrl: `${GITHUB_BASE}/AI_Expense_P`,
    status: 'Completed',
  },
  {
    name: 'ExpenseTracker',
    description:
      'Expense tracking web application for recording and reviewing transactions.',
    category: 'fullstack',
    language: 'JavaScript',
    technologies: ['JavaScript', 'Web App'],
    githubUrl: `${GITHUB_BASE}/ExpenseTracker`,
    status: 'Completed',
  },
  {
    name: 'Rfold',
    description:
      'Bioinformatics RNA folding algorithm implementation in Python.',
    category: 'ai-ml',
    language: 'Python',
    technologies: ['Python', 'Bioinformatics', 'Dynamic Programming'],
    githubUrl: `${GITHUB_BASE}/Rfold`,
    status: 'Completed',
  },
  {
    name: 'Computer-security',
    description:
      'Computer and network security implementations and system security exercises.',
    category: 'cybersecurity',
    technologies: ['Security', 'Networking', 'Systems'],
    githubUrl: `${GITHUB_BASE}/Computer-security`,
    status: 'Completed',
  },
  {
    name: 'DemoAQ',
    description:
      'Demonstration repository for air-quality / application prototyping.',
    category: 'other',
    technologies: ['Application Demo'],
    githubUrl: `${GITHUB_BASE}/DemoAQ`,
    status: 'Completed',
  },
  {
    name: 'EduFun',
    description:
      'Education-focused interactive mini web project.',
    category: 'other',
    language: 'JavaScript',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: `${GITHUB_BASE}/EduFun`,
    status: 'Completed',
  },
  {
    name: 'Flappy-Bird',
    description:
      'Arcade game loop implementation using vanilla JavaScript and HTML5 Canvas.',
    category: 'other',
    language: 'JavaScript',
    technologies: ['JavaScript', 'HTML5 Canvas'],
    githubUrl: `${GITHUB_BASE}/Flappy-Bird`,
    status: 'Completed',
  },
  {
    name: 'CB.SC.U4AIE23308',
    description:
      'Academic coursework and lab implementations for B.Tech CSE (Artificial Intelligence).',
    category: 'other',
    technologies: ['Coursework', 'AI Labs'],
    githubUrl: `${GITHUB_BASE}/CB.SC.U4AIE23308`,
    status: 'Completed',
  },
  {
    name: 'Sachin12054',
    description:
      'GitHub profile README repository for Sachin12054.',
    category: 'other',
    language: 'Markdown',
    technologies: ['Markdown', 'GitHub Profile'],
    githubUrl: `${GITHUB_BASE}/Sachin12054`,
    status: 'Completed',
  },
];
