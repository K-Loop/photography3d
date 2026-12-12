import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_WORKS } from '../data/portfolio';
import { BACKGROUND_ASSETS } from '../data/assets';

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalGallery({ onSelectImage }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const exhibitionWorks = PORTFOLIO_WORKS.slice(6, 12);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.abs(getScrollAmount())}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              exhibitionWorks.length - 1,
              Math.floor(self.progress * exhibitionWorks.length)
            );
            setActiveIndex(idx);
          },
        },
      });
    });

    return () => mm.revert();
  }, [exhibitionWorks.length]);

  return (
    <section
      id="exhibition"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#0b0b0e] md:h-screen"
    >
      <img
        src={BACKGROUND_ASSETS.darkTexturedBg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
      />

      {/* Top Exhibition Bar */}
      <div className="relative z-20 mx-auto flex max-w-7xl items-end justify-between px-6 pt-16 md:px-10 md:pt-20">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-[#c8a97e]">
            EXPLORE GALLERY
          </p>
          <h2 className="font-serif-editorial mt-2 text-3xl font-light text-[#f4efe6] sm:text-5xl">
            A Journey Through <span className="italic text-[#d6be9b]">Lens.</span>
          </h2>
        </div>

        <div className="hidden items-baseline gap-1 font-serif-editorial text-2xl text-[#f4efe6] md:flex">
          <span>{String(activeIndex + 1).padStart(2, '0')}</span>
          <span className="text-sm text-[#a69f93]">
            / {String(exhibitionWorks.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Desktop Pinned Horizontal Track */}
      <div className="hidden h-[calc(100vh-145px)] items-center md:flex">
        <div
          ref={trackRef}
          className="flex items-center gap-14 px-[10vw] will-change-transform"
        >
          {exhibitionWorks.map((work, idx) => {
            const isFocused = idx === activeIndex;
            return (
              <button
                key={work.id}
                type="button"
                data-cursor="photo"
                data-cursor-label="INSPECT"
                onClick={() => onSelectImage?.(work)}
                className={`group relative shrink-0 text-left transition-all duration-700 focus:outline-none ${
                  isFocused ? 'scale-100 opacity-100' : 'scale-90 opacity-55 hover:opacity-90'
                }`}
                style={{ width: work.aspect === 'portrait' ? '360px' : '540px' }}
              >
                <div className="overflow-hidden border border-white/15 bg-[#121215] shadow-[0_30px_70px_rgba(0,0,0,0.9)]">
                  <img
                    src={work.image}
                    alt={work.title}
                    loading="lazy"
                    decoding="async"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      work.aspect === 'portrait' ? 'h-[440px]' : 'h-[360px]'
                    }`}
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.28em] text-[#c8a97e]">
                      {work.category} · {work.location}
                    </span>
                    <h3 className="font-serif-editorial mt-1 text-2xl text-[#f4efe6]">
                      {work.title}
                    </h3>
                  </div>
                  <span className="text-xs text-[#736e66]">{work.camera}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Vertical Exhibition Fallback with whileInView */}
      <div className="relative z-10 mx-auto mt-10 flex max-w-2xl flex-col gap-10 px-6 pb-20 md:hidden">
        {exhibitionWorks.map((work, idx) => (
          <motion.button
            key={work.id}
            type="button"
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6, delay: (idx % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => onSelectImage?.(work)}
            className="text-left focus:outline-none"
          >
            <div className="overflow-hidden border border-white/10 bg-[#121215]">
              <img
                src={work.image}
                alt={work.title}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <h3 className="font-serif-editorial text-2xl text-[#f4efe6]">{work.title}</h3>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#c8a97e]">
                {work.category}
              </span>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
