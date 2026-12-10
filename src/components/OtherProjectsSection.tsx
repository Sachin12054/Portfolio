import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Github,
} from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/motion/MotionPrimitives';
import TiltCard from '@/components/motion/TiltCard';
import ProjectDetailDialog from '@/components/ProjectDetailDialog';
import { CATEGORY_LABELS, PROJECT_CATEGORIES } from '@/constants/categories';
import { projects } from '@/data/projects';
import { projectAccentStyles } from '@/styles/projectColors';
import { Project, ProjectCategory } from '@/types/project';
import { cn } from '@/lib/utils';

const OtherProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProjectCategory>('all');
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const secondaryProjects = useMemo(
    () => projects.filter((project) => !project.featured),
    []
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') return secondaryProjects;
    return secondaryProjects.filter((p) => p.category === selectedCategory);
  }, [secondaryProjects, selectedCategory]);

  const visibleProjects =
    showAll || selectedCategory !== 'all'
      ? filteredProjects
      : filteredProjects.slice(0, 6);

  return (
    <section
      id="other-projects"
      className="relative border-t border-slate-900/80 bg-[#0B1020]/45 py-24 sm:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Additional Engineering Builds"
          title="Other Selected"
          highlight="Projects"
          subtitle="Applied ML systems, backend services, cybersecurity pipelines, and full-stack web builds."
        />

        {/* Category Filter Tabs */}
        <Reveal className="mb-8 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((category) => {
            const count =
              category.id === 'all'
                ? secondaryProjects.length
                : secondaryProjects.filter((p) => p.category === category.id)
                    .length;

            if (count === 0 && category.id !== 'all') return null;
            const isSelected = selectedCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                  isSelected
                    ? 'border-sky-400/45 bg-sky-400/15 text-sky-200'
                    : 'border-slate-800 bg-[#070910] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                )}
              >
                <span>{category.label}</span>
                <span className="font-mono text-[10px] opacity-75">{count}</span>
              </button>
            );
          })}
        </Reveal>

        <motion.div
          layout
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => {
              const accent = projectAccentStyles[project.accent];
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                >
                  <TiltCard maxTilt={5} className="h-full">
                    <article
                      className={`surface-card-hover flex h-full flex-col justify-between p-5 ${accent.border}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${accent.badge}`}
                          >
                            {CATEGORY_LABELS[project.category]}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                            <CheckCircle2 className="h-2.5 w-2.5" />
                            {project.status}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-lg font-semibold text-slate-100">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-slate-800/80 pt-4">
                        <div className="mb-3 flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span key={tech} className="tech-pill">
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300 transition-colors hover:text-sky-200"
                            >
                              <Github className="h-3.5 w-3.5" />
                              GitHub
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-white"
                          >
                            Details
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {selectedCategory === 'all' && filteredProjects.length > 6 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#070910] px-5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/45 hover:text-sky-300"
            >
              {showAll
                ? 'Collapse Project Grid'
                : `Show All Selected Projects (${filteredProjects.length})`}
              {showAll ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>
        )}
      </div>

      <ProjectDetailDialog
        project={selectedProject}
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      />
    </section>
  );
};

export default OtherProjectsSection;
