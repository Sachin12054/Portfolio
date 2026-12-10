import React, { useState } from 'react';
import { Download, FileText, Mail, ExternalLink } from 'lucide-react';
import { Button, ButtonProps } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { profile } from '@/data/profile';

interface ResumeButtonProps {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  className?: string;
  label?: string;
}

const ResumeButton = ({
  variant = 'outline',
  size = 'lg',
  className = '',
  label = 'Download Resume',
}: ResumeButtonProps) => {
  const [dialogOpen, setDialogOpen] = useState(false);

  if (profile.resume.available) {
    return (
      <Button asChild variant={variant} size={size} className={className}>
        <a
          href={profile.resume.url}
          download={profile.resume.fileName}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download Kishore Sachin J G Resume PDF"
        >
          <Download className="h-4 w-4" />
          {label}
        </a>
      </Button>
    );
  }

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        onClick={() => setDialogOpen(true)}
        className={className}
      >
        <Download className="h-4 w-4" />
        {label}
      </Button>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="border-slate-800 bg-[#0B1020] text-slate-100 sm:max-w-md">
          <DialogHeader>
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-300">
              <FileText className="h-5 w-5" />
            </div>
            <DialogTitle className="text-slate-50">
              Resume PDF Configuration
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              The updated local resume PDF has not been attached to this build yet.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 rounded-xl border border-slate-800 bg-[#070910] p-4 text-xs text-slate-300">
            <p className="font-medium text-slate-200">For site owner setup:</p>
            <p className="leading-relaxed text-slate-400">
              Place your verified resume PDF at{' '}
              <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-sky-300">
                public{profile.resume.url}
              </code>{' '}
              and set{' '}
              <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-sky-300">
                profile.resume.available = true
              </code>{' '}
              in <code className="font-mono text-slate-300">src/data/profile.ts</code>.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              asChild
              className="flex-1 bg-sky-500 text-slate-950 hover:bg-sky-400"
            >
              <a
                href={`mailto:${profile.contact.email}?subject=${encodeURIComponent(
                  'Resume Request — Kishore Sachin J G'
                )}`}
              >
                <Mail className="h-4 w-4" />
                Request via Email
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-slate-700 bg-slate-900/60 text-slate-200 hover:bg-slate-800"
            >
              <a
                href={profile.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4" />
                LinkedIn
              </a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ResumeButton;
