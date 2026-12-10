import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Server,
  Smartphone,
} from 'lucide-react';
import {
  Reveal,
  SectionHeading,
  StaggerCard,
  StaggerGrid,
} from '@/components/motion/MotionPrimitives';
import TiltCard from '@/components/motion/TiltCard';
import { skillGroups } from '@/data/skills';
import { SkillGroup } from '@/types/project';
import { cn } from '@/lib/utils';

const ICON_MAP: Record<
  SkillGroup['iconName'],
  React.ComponentType<{ className?: string }>
> = {
  code: Code2,
  brain: BrainCircuit,
  server: Server,
  database: Database,
  smartphone: Smartphone,
  cloud: Cloud,
};

const SkillsSection = () => {
  const [selectedGroupId, setSelectedGroupId] = useState<string>('all');

  const visibleGroups =
    selectedGroupId === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === selectedGroupId);

  return (
    <section
      id="skills"
      className="relative border-t border-slate-900/80 bg-[#070910] py-24 sm:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical Capabilities"
          title="Interactive"
          highlight="Skills Matrix"
          subtitle="Structured technology clusters spanning languages, AI/ML modeling, Python backends, relational/NoSQL databases, mobile apps, and cloud tooling."
        />

        {/* Cluster Filter */}
        <Reveal className="mb-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedGroupId('all')}
            className={cn(
              'rounded-full border px-4 py-1.5 text-xs font-medium transition-colors',
              selectedGroupId === 'all'
                ? 'border-sky-400/45 bg-sky-400/15 text-sky-200'
                : 'border-slate-800 bg-[#0B1020] text-slate-400 hover:border-slate-700 hover:text-slate-200'
            )}
          >
            All Clusters
          </button>
          {skillGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedGroupId(group.id)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-xs font-medium transition-colors',
                selectedGroupId === group.id
                  ? 'border-sky-400/45 bg-sky-400/15 text-sky-200'
                  : 'border-slate-800 bg-[#0B1020] text-slate-400 hover:border-slate-700 hover:text-slate-200'
              )}
            >
              {group.title}
            </button>
          ))}
        </Reveal>

        <StaggerGrid className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group) => {
            const Icon = ICON_MAP[group.iconName];
            return (
              <StaggerCard key={group.id}>
                <TiltCard maxTilt={5} className="h-full">
                  <article className="glass-panel flex h-full flex-col justify-between p-6 transition-colors hover:border-sky-400/35">
                    <div>
                      <div className="flex items-center gap-3">
                        <motion.div
                          whileHover={{ rotate: 8, scale: 1.06 }}
                          transition={{ duration: 0.2 }}
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300"
                        >
                          <Icon className="h-5 w-5" />
                        </motion.div>
                        <div>
                          <h3 className="font-display text-base font-semibold text-slate-100">
                            {group.title}
                          </h3>
                          <span className="font-mono text-[11px] text-slate-500">
                            {group.skills.length} technologies
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-slate-400">
                        {group.subtitle}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <span
                            key={skill.name}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#070910]/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/40 hover:text-sky-200"
                          >
                            <span>{skill.name}</span>
                            {skill.context && (
                              <span className="font-mono text-[10px] text-slate-500">
                                • {skill.context}
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </StaggerCard>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default SkillsSection;
