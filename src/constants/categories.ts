import { CategoryDefinition } from '@/types/project';

export const PROJECT_CATEGORIES: CategoryDefinition[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai-ml', label: 'AI / ML' },
  { id: 'llm-genai', label: 'LLM / Generative AI' },
  { id: 'backend', label: 'Backend' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'mobile', label: 'Mobile Applications' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'other', label: 'Other Engineering Projects' },
];

export const CATEGORY_LABELS: Record<CategoryDefinition['id'], string> = {
  all: 'All Projects',
  'ai-ml': 'AI / ML',
  'llm-genai': 'LLM / Generative AI',
  backend: 'Backend',
  fullstack: 'Full Stack',
  mobile: 'Mobile Applications',
  cybersecurity: 'Cybersecurity',
  other: 'Other Engineering Projects',
};
