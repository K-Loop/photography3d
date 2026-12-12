import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { SERVICES_DATA } from '../data/portfolio';

export default function Services({ onSelectService }) {
  const [hoveredId, setHoveredId] = useState(SERVICES_DATA[0].id);
  const activeService = SERVICES_DATA.find((s) => s.id === hoveredId) || SERVICES_DATA[0];

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-white/10 bg-[#09090b] py-24 md:py-36"
    >
      {/* Subtle Ambient Background Image Linked to Hovered Service */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          key={activeService.id}
          src={activeService.image}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-15 blur-sm transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b] via-[#09090b]/85 to-[#09090b]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-[#c8a97e]">
              COMMISSIONS &amp; CRAFT
            </p>
            <h2 className="font-serif-editorial mt-3 text-4xl font-light text-[#f4efe6] sm:text-6xl">
              Photography <span className="italic text-[#d6be9b]">Services.</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#a69f93] sm:text-sm">
            Bespoke production from creative direction and studio lighting to archival fine-art
            finishing.
          </p>
        </div>

        {/* Editorial Service Rows */}
        <div className="mt-6 divide-y divide-white/10">
          {SERVICES_DATA.map((service, idx) => {
            const isActive = hoveredId === service.id;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setHoveredId(service.id)}
                onClick={() => onSelectService?.(service.title)}
                className="group relative cursor-pointer py-8 transition-colors duration-300 md:py-10"
                whileHover={{ x: 6 }}
              >
                <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                  <div className="flex items-baseline gap-5 md:col-span-5">
                    <span className="font-serif-editorial text-lg text-[#c8a97e]">
                      {service.number}
                    </span>
                    <h3
                      className={`font-serif-editorial text-2xl font-light transition-colors duration-300 sm:text-4xl ${
                        isActive ? 'text-[#f4efe6]' : 'text-[#a69f93] group-hover:text-[#f4efe6]'
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[#a69f93] md:col-span-4">
                    {service.description}
                  </p>

                  <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                    <div className="flex flex-wrap gap-2">
                      {service.deliverables.slice(0, 2).map((d) => (
                        <span
                          key={d}
                          className="border border-white/10 px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#a69f93]"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c8a97e]/40 text-[#f4efe6] transition-all duration-300 group-hover:border-[#c8a97e] group-hover:bg-[#c8a97e] group-hover:text-[#09090b]">
                      <FiArrowUpRight />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
