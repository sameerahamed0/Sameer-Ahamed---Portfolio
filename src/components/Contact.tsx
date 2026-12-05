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
    <section id="contact" className="bg-surface py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="bg-surface-card border border-outline-variant rounded-xl p-8 md:p-12 flex flex-col gap-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="font-label text-label-md text-primary uppercase tracking-wider">
                Get In Touch
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Let&apos;s Build Something Intelligent.
              </h2>
              <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
                I&apos;m always interested in connecting with people, exploring innovative AI solutions, and discussing opportunities in AI/ML Engineering.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-primary text-on-primary font-body text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Mail className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Send Me an Email</span>
                </a>

                <a
                  href={PROFILE_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-surface-secondary text-on-surface-secondary border border-outline-variant font-body text-label-lg hover:border-secondary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-surface-secondary text-on-surface-secondary border border-outline-variant font-body text-label-lg hover:border-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Explore My GitHub</span>
                  <ArrowUpRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="lg:col-span-5 bg-surface-secondary border border-outline-variant rounded-lg p-6 flex flex-col gap-4">
              <h3 className="font-title text-title-md text-on-surface">Direct Contact</h3>

              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="flex items-center gap-3 text-on-surface-muted hover:text-primary transition-colors duration-150 min-w-0"
                >
                  <Mail className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="font-body text-body-md truncate">{PROFILE_DATA.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_DATA.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-card border border-outline-variant font-label text-label-sm text-on-surface-muted hover:text-primary hover:border-primary transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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

              <div className="flex items-center justify-between gap-3">
                <a
                  href={`tel:${PROFILE_DATA.phone.replace(/-/g, '')}`}
                  className="flex items-center gap-3 text-on-surface-muted hover:text-primary transition-colors duration-150"
                >
                  <Phone className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="font-label text-label-md tabular-nums">{PROFILE_DATA.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_DATA.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface-card border border-outline-variant font-label text-label-sm text-on-surface-muted hover:text-primary hover:border-primary transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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

              <div className="flex items-center gap-3 text-on-surface-muted">
                <MapPin className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
                <span className="font-body text-body-md">{PROFILE_DATA.location}</span>
              </div>

              <div className="pt-3 border-t border-outline-variant">
                <a
                  href={PROFILE_DATA.resumeUrl}
                  download={PROFILE_DATA.resumeFileName}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-surface-card border border-outline-variant text-on-surface hover:border-primary hover:text-primary font-body text-label-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
