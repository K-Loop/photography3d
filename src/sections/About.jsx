import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { ABOUT_ASSETS, BACKGROUND_ASSETS } from '../data/assets';

export default function About({ onOpenContact }) {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/10 bg-[#0b0b0e] py-24 md:py-36"
    >
      <img
        src={BACKGROUND_ASSETS.blackStudioBg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <img
        src={BACKGROUND_ASSETS.dustCharcoalBg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-screen"
      />

      {/* Subtle Giant Watermark */}
      <span
        aria-hidden="true"
        className="font-serif-editorial pointer-events-none absolute -left-8 top-12 select-none text-[12rem] font-light leading-none text-white/[0.025] md:text-[18rem]"
      >
        About
      </span>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-12 md:gap-12 md:px-10">
        {/* Photographer Image with Framer Motion whileInView */}
        <motion.div
          initial={{ opacity: 0, y: 44, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.22 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative md:col-span-6"
        >
          <div className="relative mx-auto max-w-md md:max-w-none">
            <div className="overflow-hidden border border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.85)]">
              <motion.img
                src={ABOUT_ASSETS.photographerPortrait}
                alt="Photographer holding DSLR camera in studio"
                loading="lazy"
                decoding="async"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-[#a69f93]">
              <span>Behind the Lens</span>
              <span className="text-[#c8a97e]">Est. 2016 · New York</span>
            </div>
          </div>
        </motion.div>

        {/* Editorial Copy with Framer Motion whileInView */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-6 md:pl-8"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-[#c8a97e]">
            ABOUT ME
          </p>

          <h2 className="font-serif-editorial mt-4 text-4xl font-light leading-[1.08] text-[#f4efe6] sm:text-5xl lg:text-6xl">
            I&apos;m a Photographer with a Passion for{' '}
            <span className="italic text-[#d6be9b]">Real Stories.</span>
          </h2>

          <p className="mt-7 max-w-lg text-sm leading-relaxed text-[#a69f93] sm:text-base">
            Through my lens, I capture emotions, beauty, and the quiet, unscripted moments that
            make life extraordinary. Every frame is composed like cinema — sculpted with
            natural shadow, warm highlights, and human presence.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-y border-white/10 py-6">
            <div>
              <p className="font-serif-editorial text-3xl text-[#f4efe6]">120+</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#a69f93]">
                Exhibitions &amp; Campaigns
              </p>
            </div>
            <div>
              <p className="font-serif-editorial text-3xl text-[#f4efe6]">18</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#a69f93]">
                Countries Shot
              </p>
            </div>
            <div>
              <p className="font-serif-editorial text-3xl text-[#f4efe6]">09</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#a69f93]">
                Years in Studio
              </p>
            </div>
          </div>

          <div className="mt-9">
            <button
              type="button"
              onClick={() => onOpenContact?.()}
              className="group inline-flex items-center gap-3 rounded-full border border-[#c8a97e]/45 px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#f4efe6] transition-all duration-300 hover:border-[#c8a97e] hover:bg-[#c8a97e] hover:text-[#09090b]"
            >
              <span>Discover More</span>
              <FiArrowUpRight className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
