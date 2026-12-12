import { FaInstagram, FaYoutube, FaBehance, FaLinkedinIn } from 'react-icons/fa';
import { siteConfig } from '../data/siteConfig';

const socialIcons = {
  Instagram: FaInstagram,
  YouTube: FaYoutube,
  Behance: FaBehance,
  LinkedIn: FaLinkedinIn,
};

export default function Footer() {
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#070709] py-12 text-[#a69f93]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center md:px-10">
        {/* Brand + Email */}
        <div>
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="font-serif-editorial text-2xl text-[#f4efe6]"
          >
            {siteConfig.brand.name}
          </a>
          <p className="mt-2 text-xs tracking-wider text-[#a69f93]">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="transition-colors hover:text-[#c8a97e]"
            >
              {siteConfig.contact.email}
            </a>
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex flex-wrap gap-6" aria-label="Footer Navigation">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-xs uppercase tracking-[0.18em] transition-colors hover:text-[#f4efe6]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Socials & Copyright */}
        <div className="flex flex-col items-start gap-3 md:items-end">
          <div className="flex items-center gap-4">
            {siteConfig.socials.map((s) => {
              const Icon = socialIcons[s.name] || FaInstagram;
              return (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-sm text-[#a69f93] transition-colors hover:border-[#c8a97e] hover:text-[#c8a97e]"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
          <p className="text-[11px] tracking-wider text-[#736e66]">
            © {siteConfig.brand.year} {siteConfig.brand.name} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
