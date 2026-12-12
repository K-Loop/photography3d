import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineMenuAlt4, HiX } from 'react-icons/hi';
import { FiArrowUpRight } from 'react-icons/fi';
import { siteConfig } from '../data/siteConfig';

export default function Navbar({ onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);

      const sections = siteConfig.navLinks.map((l) => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            setActiveSection(`#${sections[i]}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: 0, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? 'bg-[#09090b]/85 border-b border-white/10 backdrop-blur-md py-3.5'
          : 'bg-transparent py-6'
      }`}
    >
      {/* Top Scroll Progress Indicator */}
      <div
        className="absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-[#c8a97e]/40 via-[#c8a97e] to-[#f4efe6] transition-transform duration-75 origin-left"
        style={{ width: '100%', transform: `scaleX(${scrollProgress})` }}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="group flex items-center gap-2.5 text-[#f4efe6]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#c8a97e]/50 transition-transform duration-500 group-hover:rotate-90">
            <span className="h-2 w-2 rounded-full bg-[#c8a97e]" />
          </span>
          <span className="font-serif-editorial text-2xl font-medium tracking-wide">
            {siteConfig.brand.name}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {siteConfig.navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                  isActive ? 'text-[#f4efe6]' : 'text-[#a69f93] hover:text-[#f4efe6]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#c8a97e]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onOpenContact?.()}
            className="group hidden items-center gap-2 rounded-full border border-[#c8a97e]/45 bg-[#121215]/70 px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#f4efe6] transition-all duration-300 hover:border-[#c8a97e] hover:bg-[#c8a97e] hover:text-[#09090b] md:inline-flex"
          >
            <span>{siteConfig.cta.label}</span>
            <FiArrowUpRight className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#f4efe6] md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <HiX className="text-xl" /> : <HiOutlineMenuAlt4 className="text-xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-white/10 bg-[#09090b]/95 px-6 py-6 backdrop-blur-lg md:hidden"
        >
          <div className="flex flex-col gap-4">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-serif-editorial text-2xl text-[#f4efe6] transition-colors hover:text-[#c8a97e]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact?.();
              }}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#c8a97e] bg-[#c8a97e]/15 py-3 text-xs uppercase tracking-[0.2em] text-[#f4efe6]"
            >
              {siteConfig.cta.label}
              <FiArrowUpRight />
            </button>
          </div>
        </motion.div>
      )}
    </header>
  );
}
