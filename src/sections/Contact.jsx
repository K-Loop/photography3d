import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FiArrowRight, FiMail, FiMapPin } from 'react-icons/fi';
import { ABOUT_ASSETS, BACKGROUND_ASSETS } from '../data/assets';
import { siteConfig } from '../data/siteConfig';

export default function Contact({ onOpenContact }) {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!contentRef.current) return;
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative flex min-h-[82vh] items-center overflow-hidden border-t border-white/10 bg-[#09090b] py-28 md:py-36"
    >
      {/* Cinematic Gallery Background */}
      <img
        src={ABOUT_ASSETS.exhibitionSpace}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <img
        src={BACKGROUND_ASSETS.charcoalPlasterBg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-multiply"
      />
      <div className="studio-vignette pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center md:px-10">
        <div ref={contentRef} className="flex flex-col items-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.38em] text-[#c8a97e]">
            {siteConfig.contact.availability}
          </p>

          <h2 className="font-serif-editorial mt-5 text-4xl font-light leading-[1.02] tracking-tight text-[#f4efe6] sm:text-6xl lg:text-7xl">
            LET&apos;S CREATE
            <span className="block text-[#d6be9b]">SOMETHING TIMELESS.</span>
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#a69f93] sm:text-base">
            Have a story worth capturing? Let&apos;s bring it to life.
          </p>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => onOpenContact?.()}
              className="group inline-flex items-center gap-3 rounded-full border border-[#c8a97e] bg-[#c8a97e]/15 px-8 py-4 text-xs uppercase tracking-[0.22em] text-[#f4efe6] backdrop-blur-sm transition-all duration-300 hover:bg-[#c8a97e] hover:text-[#09090b]"
            >
              <span>Start a Project</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current transition-transform duration-300 group-hover:translate-x-1">
                <FiArrowRight className="text-xs" />
              </span>
            </button>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-8 text-xs tracking-wider text-[#a69f93]">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-[#f4efe6]"
            >
              <FiMail className="text-[#c8a97e]" />
              <span>{siteConfig.contact.email}</span>
            </a>
            <span className="inline-flex items-center gap-2">
              <FiMapPin className="text-[#c8a97e]" />
              <span>{siteConfig.contact.location}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
