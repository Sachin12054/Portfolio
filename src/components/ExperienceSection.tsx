import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronUp,
  Layers,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/motion/MotionPrimitives';
import TiltCard from '@/components/motion/TiltCard';
import { experiences } from '@/data/experience';

gsap.registerPlugin(ScrollTrigger);

const ExperienceSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(
    experiences[0]?.id ?? null
  );

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion || !sectionRef.current || !progressLineRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 75%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative border-t border-slate-900/80 bg-[#0B1020]/45 py-24 sm:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Internship"
          highlight="Engineering Timeline"
          subtitle="Applied backend engineering, authentication, and relational telemetry pipelines in an industry internship."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Base Timeline Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-[2px] rounded-full bg-slate-800/80 sm:left-6"
          />
          {/* GSAP Scroll-Driven Timeline Line */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-sky-400 via-cyan-300 to-violet-500 sm:left-6"
          />

          <div className="space-y-8">
            {experiences.map((exp) => {
              const isExpanded = expandedId === exp.id;
              return (
                <Reveal key={exp.id} className="relative pl-12 sm:pl-16">
                  {/* Animated Milestone Node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-[9px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-sky-400 bg-[#070910] shadow-glow-sky sm:left-[17px]"
                  >
                    <span className="h-2 w-2 rounded-full bg-sky-400" />
                  </div>

                  <TiltCard maxTilt={3.5}>
                    <article className="glass-panel overflow-hidden p-6 sm:p-8">
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-xs font-medium text-sky-300">
                              <Briefcase className="h-3.5 w-3.5" />
                              {exp.role}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 font-mono text-xs text-violet-300">
                              <Layers className="h-3.5 w-3.5" />
                              {exp.productName}
                            </span>
                          </div>

                          <h3 className="mt-3 font-display text-xl font-bold text-slate-50 sm:text-2xl">
                            {exp.company}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-slate-300">
                            {exp.summary}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-col gap-1.5 font-mono text-xs text-slate-400 sm:text-right">
                          <span className="inline-flex items-center gap-1.5 sm:justify-end">
                            <Calendar className="h-3.5 w-3.5 text-sky-400" />
                            {exp.duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5 sm:justify-end">
                            <MapPin className="h-3.5 w-3.5 text-slate-500" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4">
                        <span className="font-mono text-xs text-slate-400">
                          Engineering Responsibilities &amp; AirSensAI Scope
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : exp.id)
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#070910] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/40 hover:text-sky-300"
                        >
                          {isExpanded ? 'Hide Details' : 'Expand Details'}
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-4 space-y-2.5">
                              {exp.responsibilities.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                                >
                                  <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-sky-400" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>

                            {exp.note && (
                              <p className="mt-4 rounded-xl border border-slate-800 bg-[#070910]/85 px-3.5 py-2.5 font-mono text-xs text-slate-400">
                                {exp.note}
                              </p>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span key={tech} className="tech-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </article>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
