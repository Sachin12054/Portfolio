import React from 'react';
import { BrainCircuit, Cpu, Database, Layers, Server } from 'lucide-react';

const NODES = [
  { label: 'AI / ML', icon: BrainCircuit, pos: 'top-6 left-1/2 -translate-x-1/2', color: 'text-sky-300 border-sky-400/35' },
  { label: 'LLMs', icon: Cpu, pos: 'top-1/3 right-4', color: 'text-violet-300 border-violet-400/35' },
  { label: 'Backend', icon: Server, pos: 'bottom-12 right-8', color: 'text-cyan-300 border-cyan-400/35' },
  { label: 'Data', icon: Database, pos: 'bottom-12 left-8', color: 'text-emerald-300 border-emerald-400/35' },
  { label: 'Full-Stack', icon: Layers, pos: 'top-1/3 left-4', color: 'text-sky-300 border-sky-400/35' },
];

const HeroVisualFallback = () => {
  return (
    <div className="relative flex h-[380px] w-full items-center justify-center overflow-hidden rounded-3xl border border-slate-800/80 bg-[#0B1020]/70 backdrop-blur-xl sm:h-[440px]">
      <div className="pointer-events-none absolute inset-0 subtle-grid-bg opacity-45" />
      <div className="pointer-events-none absolute h-56 w-56 rounded-full bg-sky-500/15 blur-3xl" />
      <div className="pointer-events-none absolute h-44 w-44 rounded-full bg-violet-500/15 blur-3xl" />

      {/* Orbital Rings */}
      <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
        <div className="absolute inset-0 animate-[spin_24s_linear_infinite] rounded-full border border-dashed border-sky-400/25" />
        <div className="absolute inset-6 animate-[spin_18s_linear_infinite_reverse] rounded-full border border-violet-400/30" />
        <div className="absolute inset-14 rounded-full border border-cyan-400/30 bg-[#070910]/80 shadow-glow-sky" />

        {/* Central Core */}
        <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-sky-400/40 bg-[#0B1020]/90 shadow-glow-sky">
          <span className="bg-gradient-to-br from-sky-300 to-violet-400 bg-clip-text font-mono text-lg font-bold text-transparent">
            AI CORE
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            ORCHESTRATOR
          </span>
        </div>
      </div>

      {/* Connected Nodes */}
      {NODES.map((node) => {
        const Icon = node.icon;
        return (
          <div
            key={node.label}
            className={`absolute ${node.pos} flex items-center gap-1.5 rounded-full border bg-[#070910]/90 px-3 py-1.5 font-mono text-[11px] shadow-md backdrop-blur-md ${node.color}`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{node.label}</span>
          </div>
        );
      })}
    </div>
  );
};

export default HeroVisualFallback;
