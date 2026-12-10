import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Info,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Reveal, SectionHeading } from '@/components/motion/MotionPrimitives';
import TiltCard from '@/components/motion/TiltCard';
import { profile } from '@/data/profile';
import { useToast } from '@/hooks/use-toast';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT as
  | string
  | undefined;

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'submitting' | 'sent' | 'mailto-opened' | 'error'
  >('idle');
  const [submitFeedback, setSubmitFeedback] = useState('');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!formData.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) next.subject = 'Please add a short subject.';
    if (formData.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
      setSubmitFeedback('');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopiedEmail(true);
      toast({
        title: 'Email copied',
        description: `${profile.contact.email} copied to your clipboard.`,
      });
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast({
        title: 'Copy unavailable',
        description: `Email: ${profile.contact.email}`,
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (CONTACT_ENDPOINT && CONTACT_ENDPOINT.trim().length > 0) {
      setSubmitStatus('submitting');
      try {
        const response = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        setSubmitStatus('sent');
        setSubmitFeedback(
          'Your message was delivered successfully. Thank you for reaching out.'
        );
        setFormData({ name: '', email: '', subject: '', message: '' });
      } catch (err) {
        setSubmitStatus('error');
        setSubmitFeedback(
          err instanceof Error
            ? `Delivery failed (${err.message}). You can reach me directly at ${profile.contact.email}.`
            : `Delivery failed. Please email me directly at ${profile.contact.email}.`
        );
      }
      return;
    }

    const mailtoSubject = encodeURIComponent(
      `[Portfolio] ${formData.subject.trim()}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${profile.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setSubmitStatus('mailto-opened');
    setSubmitFeedback(
      `No direct email API endpoint is configured, so your default mail client was opened to send this message to ${profile.contact.email}.`
    );
  };

  return (
    <section
      id="contact"
      className="relative border-t border-slate-900/80 bg-[#0B1020]/45 py-24 sm:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's"
          highlight="Connect"
          subtitle="Open to AI/ML engineering internships, Python backend roles, campus and off-campus opportunities, and technical collaborations."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <TiltCard maxTilt={4} className="h-full">
              <div className="glass-panel flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-100">
                    Direct Channels
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Reach out via email, phone, or professional profiles.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#070910]/90 p-3.5">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-400/10 text-sky-300">
                          <Mail className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                            Email
                          </p>
                          <a
                            href={`mailto:${profile.contact.email}`}
                            className="block truncate text-sm font-medium text-slate-200 hover:text-sky-300"
                          >
                            {profile.contact.email}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400/40 hover:text-sky-300"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#070910]/90 p-3.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-400/10 text-violet-300">
                        <Phone className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          Phone
                        </p>
                        <a
                          href={`tel:${profile.contact.phone.replace(/\s+/g, '')}`}
                          className="text-sm font-medium text-slate-200 hover:text-sky-300"
                        >
                          {profile.contact.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#070910]/90 p-3.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          Location
                        </p>
                        <p className="text-sm font-medium text-slate-200">
                          {profile.contact.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-5">
                  <a
                    href={profile.contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-[#070910] py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/45 hover:text-sky-300"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={profile.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-[#070910] py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-violet-400/45 hover:text-violet-300"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-slate-100">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Complete the fields below to submit a message or open a pre-filled email draft.
              </p>

              {!CONTACT_ENDPOINT && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-800 bg-[#070910]/90 p-3.5 text-xs leading-relaxed text-slate-400">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <span>
                    Optional direct API delivery: configure{' '}
                    <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-sky-300">
                      VITE_CONTACT_FORM_ENDPOINT
                    </code>{' '}
                    to submit directly. Otherwise, submitting opens a pre-filled{' '}
                    <code className="font-mono text-slate-300">mailto:</code> draft.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Name
                    </label>
                    <Input
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="border-slate-800 bg-[#070910] text-slate-100 placeholder:text-slate-500 transition-colors focus-visible:border-sky-400/60 focus-visible:ring-sky-400"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Email
                    </label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="border-slate-800 bg-[#070910] text-slate-100 placeholder:text-slate-500 transition-colors focus-visible:border-sky-400/60 focus-visible:ring-sky-400"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Subject
                  </label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Internship opportunity, AI/backend collaboration, etc."
                    aria-invalid={Boolean(errors.subject)}
                    className="border-slate-800 bg-[#070910] text-slate-100 placeholder:text-slate-500 transition-colors focus-visible:border-sky-400/60 focus-visible:ring-sky-400"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Message
                  </label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share context about the role, project, or inquiry..."
                    aria-invalid={Boolean(errors.message)}
                    className="border-slate-800 bg-[#070910] text-slate-100 placeholder:text-slate-500 transition-colors focus-visible:border-sky-400/60 focus-visible:ring-sky-400"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                {submitStatus === 'sent' && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3.5 text-xs text-emerald-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{submitFeedback}</span>
                  </div>
                )}

                {submitStatus === 'mailto-opened' && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-sky-400/30 bg-sky-400/10 p-3.5 text-xs text-sky-200">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    <span>{submitFeedback}</span>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-red-400/30 bg-red-400/10 p-3.5 text-xs text-red-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                    <span>{submitFeedback}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={submitStatus === 'submitting'}
                  className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 py-5 font-semibold text-slate-950 shadow-glow-sky hover:from-sky-400 hover:to-cyan-300"
                >
                  {submitStatus === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      {CONTACT_ENDPOINT
                        ? 'Send Message'
                        : 'Compose Email Draft'}
                    </>
                  )}
                </Button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
