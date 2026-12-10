import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import ResumeButton from '@/components/ResumeButton';
import { navItems, profile } from '@/data/profile';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ids = navItems.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveSection(id);
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className={cn(
          'container mx-auto flex items-center justify-between gap-3 rounded-2xl transition-all duration-300',
          isScrolled
            ? 'border border-slate-800/85 bg-[#070910]/85 px-4 py-2.5 shadow-card-elevated backdrop-blur-xl'
            : 'border border-slate-800/40 bg-[#070910]/45 px-4 py-2.5 backdrop-blur-md'
        )}
      >
        {/* Clickable Brand Logo returning to Homepage */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          aria-label="Kishore Sachin J G — Back to top"
          className="group flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-[#0B1020] transition-colors group-hover:border-sky-400/50">
            <span className="bg-gradient-to-br from-sky-400 to-violet-400 bg-clip-text font-mono text-xs font-bold text-transparent">
              {profile.monogram}
            </span>
          </div>
          <span className="font-display text-sm font-semibold tracking-tight text-slate-100 transition-colors group-hover:text-sky-200 sm:text-base">
            {profile.upperName}
          </span>
        </a>

        {/* Minimal Floating Nav Links */}
        <div className="hidden items-center gap-0.5 rounded-full border border-slate-800/80 bg-[#0B1020]/75 p-1 backdrop-blur-md lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleLinkClick(item.id)}
                className={cn(
                  'relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400',
                  isActive
                    ? 'text-slate-50'
                    : 'text-slate-400 hover:text-slate-200'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="floatingNavActive"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full border border-sky-400/35 bg-sky-400/12"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </div>

        {/* Distinctive Resume Action + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <ResumeButton
            variant="outline"
            size="sm"
            label="Resume"
            className="hidden rounded-xl border-sky-400/35 bg-sky-400/10 px-3.5 font-mono text-xs font-semibold text-sky-200 transition-all hover:border-sky-400/60 hover:bg-sky-400/20 hover:text-white sm:inline-flex"
          />

          <button
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0B1020]/90 text-slate-200 transition-colors hover:border-sky-400/40 hover:text-white lg:hidden"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="container mx-auto mt-2 overflow-hidden rounded-2xl border border-slate-800 bg-[#070910]/95 p-3 shadow-card-elevated backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => handleLinkClick(item.id)}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'border border-sky-400/30 bg-sky-400/10 text-sky-300'
                        : 'text-slate-300 hover:bg-slate-900/70 hover:text-white'
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    )}
                  </a>
                );
              })}

              <div className="mt-2 border-t border-slate-800/80 pt-3 sm:hidden">
                <ResumeButton
                  variant="outline"
                  size="sm"
                  label="Download Resume"
                  className="w-full rounded-xl border-sky-400/35 bg-sky-400/10 font-mono text-xs font-semibold text-sky-200 hover:bg-sky-400/20"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
