import { ProjectAccent } from '@/types/project';

export const projectAccentStyles: Record<
  ProjectAccent,
  {
    badge: string;
    border: string;
    dot: string;
    text: string;
    glow: string;
  }
> = {
  sky: {
    badge: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
    border: 'hover:border-sky-400/45',
    dot: 'bg-sky-400',
    text: 'text-sky-400',
    glow: 'from-sky-500/15 via-transparent to-transparent',
  },
  violet: {
    badge: 'border-violet-400/30 bg-violet-400/10 text-violet-300',
    border: 'hover:border-violet-400/45',
    dot: 'bg-violet-400',
    text: 'text-violet-400',
    glow: 'from-violet-500/15 via-transparent to-transparent',
  },
  cyan: {
    badge: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
    border: 'hover:border-cyan-400/45',
    dot: 'bg-cyan-400',
    text: 'text-cyan-400',
    glow: 'from-cyan-500/15 via-transparent to-transparent',
  },
  emerald: {
    badge: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    border: 'hover:border-emerald-400/45',
    dot: 'bg-emerald-400',
    text: 'text-emerald-400',
    glow: 'from-emerald-500/15 via-transparent to-transparent',
  },
  amber: {
    badge: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    border: 'hover:border-amber-400/45',
    dot: 'bg-amber-400',
    text: 'text-amber-400',
    glow: 'from-amber-500/15 via-transparent to-transparent',
  },
};
