import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Cpu,
  Database,
  Layers,
  Server,
} from 'lucide-react';
import {
  Reveal,
  SectionHeading,
} from '@/components/motion/MotionPrimitives';
import TiltCard from '@/components/motion/TiltCard';
import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';

interface TechNode {
  id: string;
  label: string;
  shortDesc: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
  x: number;
  y: number;
  accent: string;
  connections: string[];
}

const TECH_NODES: TechNode[] = [
  {
    id: 'ai-ml',
    label: 'AI / ML',
    shortDesc: 'Predictive Modeling & Explainability',
    detail:
      'Ensemble methods, time-series forecasting, SHAP feature attributions, and rigorous leakage-free evaluation.',
    icon: BrainCircuit,
    x: 50,
    y: 16,
    accent: 'text-sky-300 border-sky-400/40 bg-sky-400/10',
    connections: ['llms', 'databases', 'backend'],
  },
  {
    id: 'llms',
    label: 'LLMs',
    shortDesc: 'Orchestration, RAG & Speech',
    detail:
      'Contextual bandit LLM routing (LinUCB, Thompson Sampling), BGE-M3 embeddings, RAG pipelines, and Faster-Whisper.',
    icon: Cpu,
    x: 84,
    y: 44,
    accent: 'text-violet-300 border-violet-400/40 bg-violet-400/10',
    connections: ['ai-ml', 'backend', 'fullstack'],
  },
  {
    id: 'backend',
    label: 'Backend Systems',
    shortDesc: 'Django DRF, FastAPI & Flask',
    detail:
      'RESTful APIs, JWT authentication, role-based access control, and transactional concurrency handling.',
    icon: Server,
    x: 68,
    y: 82,
    accent: 'text-cyan-300 border-cyan-400/40 bg-cyan-400/10',
    connections: ['ai-ml', 'llms', 'databases', 'fullstack'],
  },
  {
    id: 'databases',
    label: 'Databases',
    shortDesc: 'PostgreSQL, AWS RDS & Firestore',
    detail:
      'Relational schema design, atomic transactions, duplicate-prevention on concurrent writes, and document sync.',
    icon: Database,
    x: 24,
    y: 80,
    accent: 'text-emerald-300 border-emerald-400/40 bg-emerald-400/10',
    connections: ['ai-ml', 'backend'],
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Dev',
    shortDesc: 'React, TypeScript & React Native',
    detail:
      'Responsive web dashboards and cross-platform Expo mobile apps built to surface AI workflows cleanly.',
    icon: Layers,
    x: 16,
    y: 42,
    accent: 'text-sky-300 border-sky-400/40 bg-sky-400/10',
    connections: ['llms', 'backend'],
  },
];

const EDGES: [string, string][] = [
  ['ai-ml', 'llms'],
  ['ai-ml', 'databases'],
  ['ai-ml', 'backend'],
  ['llms', 'backend'],
  ['llms', 'fullstack'],
  ['backend', 'databases'],
  ['backend', 'fullstack'],
];

const SPECIALIZATIONS = [
  {
    title: 'Applied AI & LLM Systems',
    body: 'Designing bandit-driven LLM routing, genomic ML scoring, and speech/acoustic feedback pipelines.',
  },
  {
    title: 'Backend & API Engineering',
    body: 'Building structured Python services in Django DRF, FastAPI, and Flask with clean auth and persistence.',
  },
  {
    title: 'Engineering Philosophy',
    body: 'Prefer measurable evaluation, transactional safety, and maintainable abstractions over superficial hype.',
  },
  {
    title: 'Full-Stack Execution',
    body: 'Translating backend and ML capabilities into responsive React web apps and Expo mobile experiences.',
  },
];

const AboutSection = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('llms');
  const activeNode =
    TECH_NODES.find((node) => node.id === selectedNodeId) ?? TECH_NODES[0];

  return (
    <section
      id="about"
      className="relative border-t border-slate-900/80 bg-[#070910] py-24 sm:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="About & Technical Focus"
          title="Where"
          highlight="AI Research Meets Backend Engineering"
          subtitle="Combining machine learning systems with dependable Python APIs, relational data integrity, and interactive product interfaces."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Editorial Intro + Layered 3D Tilt Cards */}
          <div className="space-y-5 lg:col-span-6">
            <Reveal>
              <TiltCard maxTilt={5}>
                <div className="glass-panel p-6 sm:p-8">
                  <span className="font-mono text-xs uppercase tracking-wider text-sky-300">
                    Introduction
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {profile.summary}
                  </p>
                  <blockquote className="mt-5 rounded-xl border border-slate-800 bg-[#070910]/85 p-4 text-sm italic leading-relaxed text-slate-300">
                    “{profile.statement}”
                  </blockquote>
                </div>
              </TiltCard>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {SPECIALIZATIONS.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <TiltCard maxTilt={6} className="h-full">
                    <div className="surface-card-hover flex h-full flex-col justify-between p-5">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-100">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Interactive Connected System Architecture Graph */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="glass-panel flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-violet-300">
                    Interactive System Map
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    Select any node to inspect
                  </span>
                </div>

                {/* Connected Nodes Canvas */}
                <div className="relative mt-4 h-[300px] w-full overflow-hidden rounded-2xl border border-slate-800/80 bg-[#070910]/90 sm:h-[320px]">
                  <div className="pointer-events-none absolute inset-0 subtle-grid-bg opacity-35" />

                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    {EDGES.map(([fromId, toId]) => {
                      const from = TECH_NODES.find((n) => n.id === fromId);
                      const to = TECH_NODES.find((n) => n.id === toId);
                      if (!from || !to) return null;
                      const isHighlighted =
                        fromId === selectedNodeId || toId === selectedNodeId;
                      return (
                        <g key={`${fromId}-${toId}`}>
                          <line
                            x1={from.x}
                            y1={from.y}
                            x2={to.x}
                            y2={to.y}
                            stroke={isHighlighted ? '#38BDF8' : '#334155'}
                            strokeWidth={isHighlighted ? '0.65' : '0.35'}
                            strokeOpacity={isHighlighted ? 0.85 : 0.5}
                            strokeDasharray={isHighlighted ? '2 1.5' : undefined}
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {TECH_NODES.map((node) => {
                    const Icon = node.icon;
                    const isSelected = node.id === selectedNodeId;
                    const isConnected = activeNode.connections.includes(node.id);
                    return (
                      <motion.button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        onMouseEnter={() => setSelectedNodeId(node.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        style={{
                          left: `${node.x}%`,
                          top: `${node.y}%`,
                        }}
                        className={cn(
                          'absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-2.5 py-2 text-left transition-all duration-200 backdrop-blur-md sm:px-3',
                          isSelected
                            ? `${node.accent} shadow-glow-sky ring-1 ring-sky-400/50`
                            : isConnected
                              ? 'border-sky-400/35 bg-[#0B1020]/95 text-slate-100'
                              : 'border-slate-800 bg-[#0B1020]/90 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                        )}
                      >
                        <div className="flex items-center gap-1.5">
                          <Icon className="h-3.5 w-3.5 shrink-0" />
                          <span className="whitespace-nowrap font-mono text-[11px] font-semibold sm:text-xs">
                            {node.label}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Active Node Inspection Panel */}
              <div className="mt-5 rounded-xl border border-slate-800/90 bg-[#070910]/85 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <activeNode.icon className="h-4 w-4 text-sky-400" />
                    <h3 className="text-sm font-semibold text-slate-100">
                      {activeNode.label}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-violet-300">
                    {activeNode.shortDesc}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {activeNode.detail}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
