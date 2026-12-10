import { ProjectStatus } from '@/types/project';

export interface CurrentWorkItem {
  id: string;
  title: string;
  domain: string;
  status: ProjectStatus;
  summary: string;
  focusPoints: string[];
  githubUrl?: string;
}

export const currentWorkItems: CurrentWorkItem[] = [
  {
    id: 'finze-active',
    title: 'Finze Personal Finance & Receipt Intelligence',
    domain: 'Mobile & Applied NLP',
    status: 'Completed',
    summary:
      'Cross-platform personal finance app with DistilBERT expense categorization, OCR receipt extraction, budgets, goals, and analytics.',
    focusPoints: ['React Native + Expo', 'DistilBERT categorization', 'Firestore sync'],
    githubUrl: 'https://github.com/Sachin12054/Finze',
  },
  {
    id: 'llm-orchestration-work',
    title: 'Adaptive Multi-LLM Orchestration',
    domain: 'LLM Systems & RL',
    status: 'Completed',
    summary:
      'Contextual bandit routing system (LinUCB & Thompson Sampling) with BGE-M3 embeddings and FastAPI + Ollama integration.',
    focusPoints: ['12-dim state routing', '269 automated tests', 'Latency benchmarking'],
    githubUrl: 'https://github.com/Sachin12054/adaptive-llm-orchestrator',
  },
  {
    id: 'gene-copilot-work',
    title: 'Gene Copilot AI',
    domain: 'Bioinformatics & Explainable AI',
    status: 'Completed',
    summary:
      'VCF variant processing, pathogenicity scoring, SHAP attributions, and RAG retrieval for genomic variant research exploration.',
    focusPoints: ['VCF pipeline', 'SHAP + RAG', 'FastAPI + PostgreSQL'],
    githubUrl: 'https://github.com/Sachin12054/Gene-Copilot',
  },
  {
    id: 'interviewsense-work',
    title: 'InterviewSense AI',
    domain: 'Multimodal Speech & Audio AI',
    status: 'Completed',
    summary:
      'Faster-Whisper transcription and Praat-Parselmouth / Wav2Vec2 acoustic analysis backed by FastAPI and React 19.',
    focusPoints: ['Faster-Whisper', 'Acoustic prosody', '102 total tests'],
  },
  {
    id: 'agentic-grid-work',
    title: 'AgenticGrid',
    domain: 'Agent Workflows',
    status: 'Completed',
    summary:
      'Structured AI workflow and modular orchestration repository under Sachin12054/AgenticGrid.',
    focusPoints: ['Modular nodes', 'Workflow execution', 'GitHub'],
    githubUrl: 'https://github.com/Sachin12054/AgenticGrid',
  },
];
