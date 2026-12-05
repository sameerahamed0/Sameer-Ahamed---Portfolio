import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

export function Contact() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField((current) => (current === field ? null : current)), 2000);
    } catch {
      // Fallback ignored if clipboard permission denied
    }
  };

  return (
    <section id="contact" className="bg-surface py-16 md:py-24 hero-ambient">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="glass-island rounded-3xl p-6 sm:p-8 md:p-11 flex flex-col gap-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Copy + Single Straight Row of Mail / LinkedIn / GitHub */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <span className="font-label text-label-md text-primary uppercase tracking-wider">
                  Get In Touch
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg gradient-text text-balance">
                  Let&apos;s Build Something Intelligent.
                </h2>
                <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
                  I&apos;m always interested in connecting with people, exploring innovative AI solutions, and discussing opportunities in AI/ML Engineering.
                </p>
              </div>

              {/* Mail, LinkedIn, GitHub aligned in one straight horizontal row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-primary text-on-primary font-body text-[13.5px] font-semibold hover:opacity-90 active:scale-[0.98] transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Send Email</span>
                </a>

                <a
                  href={PROFILE_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white/[0.06] text-on-surface border border-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] font-body text-[13.5px] font-semibold hover:border-secondary hover:text-secondary transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white/[0.06] text-on-surface border border-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] font-body text-[13.5px] font-semibold hover:border-primary hover:text-primary transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Separate Elevated Direct Contact Glass Box inside the big container */}
            <div className="lg:col-span-5 glass-island rounded-2xl p-6 flex flex-col justify-between gap-5 card-glow">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h3 className="font-title text-title-md text-on-surface">Direct Contact</h3>
                  <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                    Quick Reach
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
                    <a
                      href={`mailto:${PROFILE_DATA.email}`}
                      className="flex items-center gap-3 text-on-surface-muted hover:text-primary transition-colors duration-150 min-w-0"
                    >
                      <span className="w-8 h-8 rounded-lg bg-cyan-tint/90 border border-primary/25 text-primary flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="font-body text-body-sm text-on-surface truncate">
                        {PROFILE_DATA.email}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PROFILE_DATA.email, 'email')}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/12 font-label text-label-sm text-on-surface-muted hover:text-primary hover:border-primary transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                          <span className="text-primary">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
                    <a
                      href={`tel:${PROFILE_DATA.phone.replace(/-/g, '')}`}
                      className="flex items-center gap-3 text-on-surface-muted hover:text-primary transition-colors duration-150"
                    >
                      <span className="w-8 h-8 rounded-lg bg-cyan-tint/90 border border-primary/25 text-primary flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="font-label text-label-md text-on-surface tabular-nums">
                        {PROFILE_DATA.phone}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PROFILE_DATA.phone, 'phone')}
                      aria-label="Copy phone number"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/12 font-label text-label-sm text-on-surface-muted hover:text-primary hover:border-primary transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                          <span className="text-primary">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
                    <span className="w-8 h-8 rounded-lg bg-blue-tint/90 border border-secondary/25 text-secondary flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="font-body text-body-sm text-on-surface">
                      {PROFILE_DATA.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10">
                <a
                  href={PROFILE_DATA.resumeUrl}
                  download={PROFILE_DATA.resumeFileName}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-on-surface hover:border-primary hover:text-primary font-body text-label-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Download className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
