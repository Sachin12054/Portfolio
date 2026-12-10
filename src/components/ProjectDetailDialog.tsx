import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Lock,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CATEGORY_LABELS } from '@/constants/categories';
import { projectAccentStyles } from '@/styles/projectColors';
import { Project } from '@/types/project';

interface ProjectDetailDialogProps {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ProjectDetailDialog = ({
  project,
  open,
  onOpenChange,
}: ProjectDetailDialogProps) => {
  if (!project) return null;

  const accent = projectAccentStyles[project.accent];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[88vh] overflow-y-auto border-slate-800 bg-[#0B1020] text-slate-100 sm:max-w-2xl">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2 pr-6">
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accent.badge}`}
            >
              {CATEGORY_LABELS[project.category]}
            </span>
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
              {project.status}
            </span>
            <span className="font-mono text-xs text-slate-500">
              {project.year}
            </span>
          </div>

          <DialogTitle className="mt-2 font-display text-xl font-bold text-slate-50 sm:text-2xl">
            {project.title}
          </DialogTitle>
          {project.subtitle && (
            <p className={`text-sm font-medium ${accent.text}`}>
              {project.subtitle}
            </p>
          )}
          <DialogDescription className="pt-2 text-sm leading-relaxed text-slate-300">
            {project.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          {project.problem && (
            <div className="rounded-xl border border-slate-800 bg-[#070910] p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Problem Addressed
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {project.problem}
              </p>
            </div>
          )}

          {(project.howItWorks || project.architectureSummary) && (
            <div className="rounded-xl border border-slate-800 bg-[#070910] p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                How It Works &amp; Architecture
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {project.howItWorks ?? project.architectureSummary}
              </p>
            </div>
          )}

          {project.metrics && project.metrics.length > 0 && (
            <div>
              <h4 className="mb-2.5 font-mono text-xs uppercase tracking-wider text-slate-400">
                Verified Evaluation &amp; Test Metrics
              </h4>
              <div className="grid gap-3 sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-slate-800 bg-[#070910] p-3"
                  >
                    <p className="font-mono text-[11px] text-slate-400">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-base font-bold text-slate-100">
                      {metric.value}
                    </p>
                    {metric.context && (
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {metric.context}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.highlights.length > 0 && (
            <div>
              <h4 className="mb-2.5 font-mono text-xs uppercase tracking-wider text-slate-400">
                Engineering Highlights
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="mb-2.5 font-mono text-xs uppercase tracking-wider text-slate-400">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {(project.disclaimer || project.repoNote) && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-400/5 p-3.5 text-xs leading-relaxed text-amber-200/90">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>{project.disclaimer ?? project.repoNote}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 border-t border-slate-800 pt-4">
            {project.githubUrl ? (
              <Button
                asChild
                className="bg-sky-500 text-slate-950 hover:bg-sky-400"
              >
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-4 w-4" />
                  Open Repository
                </a>
              </Button>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#070910] px-3 py-2 font-mono text-xs text-slate-400">
                <Lock className="h-3.5 w-3.5" />
                Repository link pending public release
              </span>
            )}

            {project.liveUrl && (
              <Button
                asChild
                variant="outline"
                className="border-slate-700 bg-slate-900/70 text-slate-100 hover:bg-slate-800"
              >
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDetailDialog;
