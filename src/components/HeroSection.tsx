import React, { Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import ErrorBoundary from '@/components/ErrorBoundary';
import ResumeButton from '@/components/ResumeButton';
import HeroVisualFallback from '@/components/hero/HeroVisualFallback';
import { profile } from '@/data/profile';

gsap.registerPlugin(ScrollTrigger);

const HeroCanvas3D = React.lazy(() => import('@/components/hero/HeroCanvas3D'));

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

interface RevealLineProps {
  text: string;
  baseDelay: number;
  className?: string;
  perCharGradient?: boolean;
}

const CharacterRevealLine = ({
  text,
  baseDelay,
  className = '',
  perCharGradient = false,
}: RevealLineProps) => {
  const chars = Array.from(text);

  return (
    <span
      className="block whitespace-nowrap overflow-hidden py-1"
      aria-hidden="true"
    >
      {chars.map((char, index) => {
        const ratio =
          chars.length > 1 ? Math.round((index / (chars.length - 1)) * 100) : 0;

        return (
          <span
            key={`${text}-${index}`}
            className="inline-block overflow-hidden align-bottom"
          >
            <motion.span
              initial={{ y: '108%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                duration: 0.55,
                delay: baseDelay + index * 0.028,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={
                perCharGradient
                  ? {
                      backgroundImage:
                        'linear-gradient(105deg, #F8FAFC 0%, #7DD3FC 30%, #38BDF8 55%, #A78BFA 82%, #22D3EE 100%)',
                      backgroundSize: `${chars.length * 100}% 100%`,
                      backgroundPosition: `${ratio}% 50%`,
                    }
                  : undefined
              }
              className={`inline-block will-change-transform ${
                char === ' ' ? 'w-[0.26em]' : ''
              } ${
                perCharGradient ? 'bg-clip-text text-transparent' : ''
              } ${className}`}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
};

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const visualWrapRef = useRef<HTMLDivElement>(null);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!reducedMotion && hasWebGLSupport()) {
      setEnable3D(true);
    }
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion || !sectionRef.current || !visualWrapRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(visualWrapRef.current, {
        y: 36,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#070910] pb-16 pt-28 sm:pb-20 sm:pt-32"
    >
      {/* Subtle Ambient Background & Typography Lighting */}
      <div className="pointer-events-none absolute inset-0 subtle-grid-bg opacity-40" />
      <div className="pointer-events-none absolute -left-24 top-16 h-[420px] w-[420px] animate-mesh-shift rounded-full bg-sky-500/14 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-10 right-[8%] h-96 w-96 animate-mesh-shift rounded-full bg-violet-500/12 blur-[140px]" />

      <div className="container relative z-20 mx-auto px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Monumental Name & Brand Identity */}
          <div className="relative z-20 lg:col-span-7">
            {/* Subtle backlit glow behind name typography */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-10 top-4 -z-10 h-56 w-[90%] rounded-full bg-gradient-to-r from-sky-500/15 via-cyan-400/10 to-violet-500/15 blur-3xl"
            />

            {/* Monumental Two-Line Name */}
            <h1
              aria-label={profile.upperName}
              className="font-display text-[2.6rem] font-extrabold uppercase leading-[0.94] tracking-[-0.035em] sm:text-6xl md:text-7xl lg:text-[4.35rem] xl:text-[5.25rem]"
            >
              <CharacterRevealLine
                text={profile.heroNameLine1}
                baseDelay={0.05}
                className="text-slate-50 drop-shadow-[0_6px_32px_rgba(248,250,252,0.12)]"
              />
              <CharacterRevealLine
                text={profile.heroNameLine2}
                baseDelay={0.22}
                perCharGradient
                className="drop-shadow-[0_6px_32px_rgba(56,189,248,0.18)]"
              />
            </h1>

            {/* Role Identity Line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex items-center gap-3"
            >
              <span
                aria-hidden="true"
                className="h-[2px] w-8 shrink-0 rounded-full bg-gradient-to-r from-sky-400 to-violet-400"
              />
              <p className="font-mono text-xs font-semibold tracking-wider text-sky-300 sm:text-sm">
                {profile.identity}
              </p>
            </motion.div>

            {/* Professional Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-xl font-semibold tracking-tight text-slate-100 sm:text-2xl"
            >
              {profile.tagline}
            </motion.p>

            {/* Concise Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              {profile.heroIntro}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button
                asChild
                size="lg"
                className="group rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-6 font-semibold text-slate-950 shadow-glow-sky transition-all duration-200 hover:-translate-y-0.5 hover:from-sky-400 hover:to-cyan-300"
              >
                <a href="#projects">
                  Explore Projects
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </Button>

              <ResumeButton
                variant="outline"
                size="lg"
                label="Download Resume"
                className="rounded-xl border-slate-700/80 bg-[#0B1020]/85 px-6 text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-slate-900"
              />
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.92 }}
              className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-6"
            >
              <a
                href={profile.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0B1020]/90 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-300"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0B1020]/90 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:border-violet-400/50 hover:text-violet-300"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                aria-label="Email Kishore Sachin J G"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0B1020]/90 px-3.5 py-2 text-xs font-medium text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Complementary 3D Intelligence Core */}
          <motion.div
            ref={visualWrapRef}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="relative z-10 lg:col-span-5"
          >
            {enable3D ? (
              <ErrorBoundary fallback={<HeroVisualFallback />}>
                <Suspense fallback={<HeroVisualFallback />}>
                  <HeroCanvas3D />
                </Suspense>
              </ErrorBoundary>
            ) : (
              <HeroVisualFallback />
            )}
          </motion.div>
        </div>

        {/* Scroll Prompt */}
        <div className="mt-12 flex justify-center lg:mt-16">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-slate-500 transition-colors hover:text-sky-300"
          >
            <span>Scroll</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
