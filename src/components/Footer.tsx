import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { navItems, profile } from '@/data/profile';

const Footer = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-[#070910] py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-[#0B1020]">
                <span className="bg-gradient-to-br from-sky-400 to-violet-400 bg-clip-text font-mono text-xs font-bold text-transparent">
                  {profile.monogram}
                </span>
              </div>
              <div>
                <span className="font-display text-base font-bold tracking-tight text-slate-100">
                  {profile.upperName}
                </span>
                <p className="text-xs text-slate-400">
                  {profile.identity} • {profile.contact.location}
                </p>
              </div>
            </div>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-400"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-sky-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-[#0B1020] text-slate-400 transition-colors hover:border-sky-400/45 hover:text-sky-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-[#0B1020] text-slate-400 transition-colors hover:border-violet-400/45 hover:text-violet-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-[#0B1020] text-slate-400 transition-colors hover:border-cyan-400/45 hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-900 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            React • TypeScript • Three.js • GSAP • Lenis • Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
