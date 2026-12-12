import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_WORKS } from '../data/portfolio';

export default function FeaturedWorks({ onSelectImage }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredWorks =
    activeCategory === 'All'
      ? PORTFOLIO_WORKS
      : PORTFOLIO_WORKS.filter((w) => w.category === activeCategory);

  return (
    <section
      id="featured-works"
      className="relative border-t border-white/10 bg-[#09090b] py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Header + Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-[#c8a97e]">
              FEATURED WORKS · {filteredWorks.length} FRAMES
            </p>
            <h2 className="font-serif-editorial mt-3 text-4xl font-light text-[#f4efe6] sm:text-6xl">
              Selected <span className="italic text-[#d6be9b]">Works.</span>
            </h2>
            <p className="mt-3 max-w-md text-sm text-[#a69f93]">
              A curated collection of portraits, fashion, weddings, commercial studies, and fine
              art — framed forever.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Portfolio categories">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-all duration-300 ${
                    active
                      ? 'border border-[#c8a97e] bg-[#c8a97e] font-medium text-[#09090b]'
                      : 'border border-white/10 bg-[#121215] text-[#a69f93] hover:border-[#c8a97e]/45 hover:text-[#f4efe6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Asymmetric Editorial Gallery (All 12 Portfolio Works with whileInView) */}
        <motion.div
          layout
          className="mt-16 grid grid-cols-1 gap-y-14 md:grid-cols-12 md:gap-x-8 md:gap-y-20"
        >
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((work, idx) => {
              const layoutPatterns = [
                'md:col-span-5 md:mt-0',
                'md:col-span-7 md:mt-14',
                'md:col-span-7 md:-mt-4',
                'md:col-span-5 md:mt-10',
                'md:col-span-6 md:mt-0',
                'md:col-span-6 md:mt-16',
              ];
              const colClass = layoutPatterns[idx % layoutPatterns.length];
              const aspectClass =
                work.aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-[3/2]';

              return (
                <motion.article
                  key={work.id}
                  layout
                  initial={{ opacity: 0, y: 44, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: false, amount: 0.16 }}
                  transition={{
                    duration: 0.65,
                    delay: (idx % 3) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative ${colClass}`}
                >
                  <button
                    type="button"
                    data-cursor="photo"
                    data-cursor-label="VIEW"
                    onClick={() => onSelectImage?.(work)}
                    className="block w-full text-left focus:outline-none"
                  >
                    <div className="relative overflow-hidden border border-white/10 bg-[#111114] shadow-[0_25px_60px_rgba(0,0,0,0.8)]">
                      <img
                        src={work.image}
                        alt={work.title}
                        loading="lazy"
                        decoding="async"
                        className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${aspectClass}`}
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-transparent to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-80" />

                      <span className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#09090b]/60 text-[#f4efe6] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                        <FiArrowUpRight />
                      </span>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.28em] text-[#c8a97e]">
                          {work.category} · {work.location}
                        </span>
                        <h3 className="font-serif-editorial mt-1 text-2xl font-normal text-[#f4efe6] transition-colors group-hover:text-[#d6be9b] sm:text-3xl">
                          {work.title}
                        </h3>
                      </div>
                      <span className="text-xs tracking-widest text-[#736e66]">{work.year}</span>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
