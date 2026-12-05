import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE_DATA } from '../data/portfolioData';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="no-print fixed top-3.5 md:top-4 inset-x-0 z-50 px-4 pointer-events-none">
      <div
        className={`mx-auto pointer-events-auto transition-all duration-300 ease-out ${
          scrolled ? 'max-w-4xl' : 'max-w-5xl'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="glass-island rounded-full px-3 sm:px-4 h-13 md:h-14 flex items-center justify-between gap-4"
        >
          {/* Brand */}
          <a
            href="#top"
            className="inline-flex items-center gap-2 pl-2 pr-1 text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
          >
            <span className="font-headline text-title-md tracking-tight">{PROFILE_DATA.name}</span>
          </a>

          {/* Floating iOS Gesture Pill Links */}
          <div className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/[0.06]">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-full font-body text-[13.5px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? 'bg-white/14 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]'
                      : 'text-on-surface-muted hover:text-on-surface hover:bg-white/[0.06]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-primary text-on-primary font-body text-label-lg transition-all duration-150 hover:opacity-90 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Hire Me
            </a>

            <button
              id="mobile-menu-toggle"
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.08] text-on-surface border border-white/12 hover:border-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {mobileMenuOpen ? (
                <X className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Floating iOS-style Mobile Sheet */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden mt-2.5 glass-island rounded-3xl px-4 pt-3 pb-3.5"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-2xl font-body text-body-md transition-colors duration-150 ${
                      isActive || link.id === 'contact'
                        ? 'bg-white/10 text-primary font-medium'
                        : 'text-on-surface hover:bg-white/[0.06] hover:text-primary'
                    }`}
                  >
                    {link.id === 'education'
                      ? 'Education & Certifications'
                      : link.id === 'contact'
                        ? 'Contact Me'
                        : link.label}
                  </a>
                );
              })}
            </div>
            {/* iPhone gesture home-bar affordance */}
            <div className="mt-3 flex justify-center" aria-hidden="true">
              <span className="w-12 h-1 rounded-full bg-white/25" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
