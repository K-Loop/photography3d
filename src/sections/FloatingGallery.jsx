import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiMaximize2 } from 'react-icons/fi';
import { FLOATING_GALLERY_ITEMS } from '../data/portfolio';
import { BACKGROUND_ASSETS, EFFECT_ASSETS } from '../data/assets';

export default function FloatingGallery({ onSelectImage }) {
  const sectionRef = useRef(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [dragDir, setDragDir] = useState(1);

  // Scroll-driven depth parallax across 3 layers (Desktop)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const layer0Y = useTransform(scrollYProgress, [0, 1], [44, -48]);
  const layer1Y = useTransform(scrollYProgress, [0, 1], [22, -24]);
  const layer2Y = useTransform(scrollYProgress, [0, 1], [8, -10]);
  const layerTransforms = [layer0Y, layer1Y, layer2Y];

  // Smooth spring-damped 3D mouse tilt for desktop spatial stage
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const stageRotateX = useSpring(rawTiltX, { stiffness: 90, damping: 22 });
  const stageRotateY = useSpring(rawTiltY, { stiffness: 90, damping: 22 });

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    rawTiltY.set(nx * 5);
    rawTiltX.set(-ny * 4);
  };

  const handleMouseLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const totalPlates = FLOATING_GALLERY_ITEMS.length;

  const paginateMobile = (dir) => {
    setDragDir(dir);
    setMobileIndex((prev) => (prev + dir + totalPlates) % totalPlates);
  };

  const activePlate = FLOATING_GALLERY_ITEMS[mobileIndex];
  const nextPlate1 = FLOATING_GALLERY_ITEMS[(mobileIndex + 1) % totalPlates];
  const nextPlate2 = FLOATING_GALLERY_ITEMS[(mobileIndex + 2) % totalPlates];

  return (
    <section
      id="floating-gallery"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-scene relative overflow-x-clip bg-[#09090b] py-20 md:py-32"
    >
      {/* Atmospheric Gallery Backdrop with Parallax */}
      <motion.img
        src={BACKGROUND_ASSETS.darkGalleryBg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-40"
      />
      <motion.img
        src={EFFECT_ASSETS.lightParticles}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ y: layer1Y }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28 mix-blend-screen"
      />
      <div className="studio-vignette pointer-events-none absolute inset-0" />

      {/* Editorial Header */}
      <div className="relative z-20 mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-5 border-b border-white/10 pb-7 md:flex-row md:items-end md:gap-6 md:pb-8"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.35em] text-[#c8a97e]">
              SPATIAL ARCHIVE · 24 PLATES
            </p>
            <h2 className="font-serif-editorial mt-3 text-4xl font-light text-[#f4efe6] sm:text-6xl">
              Memories Suspended <span className="italic text-[#d6be9b]">in Light.</span>
            </h2>
          </div>
          <p className="hidden max-w-sm text-xs leading-relaxed text-[#a69f93] sm:text-sm md:block">
            Twenty-four archival prints drifting across three depth planes. Hover to bring any
            plate into focus, or click to inspect full-frame.
          </p>
          <p className="max-w-sm text-xs leading-relaxed text-[#a69f93] md:hidden">
            Swipe through the 24 archival prints or tap any plate to inspect full-frame.
          </p>
        </motion.div>
      </div>

      {/* DESKTOP: Bounded 3D Spatial Grid with Scroll Parallax + Mouse Tilt + Ambient Float */}
      <motion.div
        style={{
          rotateX: stageRotateX,
          rotateY: stageRotateY,
          transformPerspective: 1400,
        }}
        className="preserve-3d relative z-10 mx-auto mt-14 hidden max-w-7xl px-10 md:block"
      >
        <div className="preserve-3d grid grid-cols-6 gap-x-6 gap-y-10">
          {FLOATING_GALLERY_ITEMS.map((item, idx) => {
            const col = idx % 6;
            const yStagger = col % 2 === 0 ? 'mt-0' : 'mt-8';
            const baseScale = item.layer === 0 ? 1.04 : item.layer === 1 ? 0.96 : 0.88;
            const parallaxY = layerTransforms[item.layer];
            const floatAmp = item.layer === 0 ? -9 : item.layer === 1 ? -6 : -4;
            const floatDur = 4.2 + (idx % 5) * 0.55;

            return (
              <motion.div
                key={item.id}
                style={{ y: parallaxY }}
                className={`preserve-3d flex items-center justify-center ${yStagger}`}
              >
                <motion.div
                  className="preserve-3d w-full"
                  initial={{
                    opacity: 0,
                    y: 48,
                    scale: 0.82,
                    rotateX: item.rotateX,
                    rotateY: item.rotateY,
                    rotateZ: item.rotateZ,
                  }}
                  whileInView={{
                    opacity: item.layer === 2 ? 0.82 : 0.98,
                    y: 0,
                    scale: baseScale,
                    rotateX: item.rotateX,
                    rotateY: item.rotateY,
                    rotateZ: item.rotateZ,
                  }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: (idx % 6) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <motion.button
                    type="button"
                    data-cursor="photo"
                    data-cursor-label="INSPECT"
                    animate={{
                      y: [0, floatAmp, 0],
                      rotateZ: [0, idx % 2 === 0 ? 1.6 : -1.6, 0],
                    }}
                    transition={{
                      duration: floatDur,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: (idx % 4) * 0.35,
                    }}
                    whileHover={{
                      scale: 1.18,
                      rotateX: 0,
                      rotateY: 0,
                      rotateZ: 0,
                      y: -10,
                      zIndex: 40,
                      opacity: 1,
                      transition: { duration: 0.28, ease: 'easeOut' },
                    }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() =>
                      onSelectImage?.({
                        image: item.src,
                        title: item.label,
                        category: 'Archival Print',
                      })
                    }
                    aria-label={`Inspect ${item.label}`}
                    className="group relative flex w-full flex-col items-center focus:outline-none"
                    style={{
                      filter: 'drop-shadow(0 18px 32px rgba(0, 0, 0, 0.82))',
                    }}
                  >
                    <img
                      src={item.src}
                      alt={item.label}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full object-contain"
                    />
                    <span className="mt-1.5 text-[10px] uppercase tracking-[0.28em] text-[#c8a97e] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      {item.label}
                    </span>
                  </motion.button>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* MOBILE: Interactive 3D Stacked Print Deck (Swipeable) */}
      <div className="relative z-10 mx-auto mt-10 flex max-w-sm flex-col items-center px-6 md:hidden">
        <div className="perspective-scene relative flex h-[390px] w-full items-center justify-center">
          {/* Background stacked prints for 3D depth */}
          <img
            src={nextPlate2.src}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute w-[74%] opacity-35"
            style={{
              transform: 'translate3d(16px, 22px, -60px) rotateZ(6deg) scale(0.88)',
              filter: 'drop-shadow(0 14px 28px rgba(0, 0, 0, 0.85))',
            }}
          />
          <img
            src={nextPlate1.src}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute w-[80%] opacity-65"
            style={{
              transform: 'translate3d(-14px, 12px, -30px) rotateZ(-5deg) scale(0.94)',
              filter: 'drop-shadow(0 18px 32px rgba(0, 0, 0, 0.88))',
            }}
          />

          {/* Active draggable front print */}
          <AnimatePresence mode="popLayout" custom={dragDir}>
            <motion.div
              key={activePlate.id}
              custom={dragDir}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.45}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55) paginateMobile(1);
                else if (info.offset.x > 55) paginateMobile(-1);
              }}
              initial={{ opacity: 0, x: dragDir * 90, scale: 0.9, rotateZ: dragDir * 6 }}
              animate={{ opacity: 1, x: 0, scale: 1, rotateZ: 0 }}
              exit={{ opacity: 0, x: -dragDir * 110, scale: 0.88, rotateZ: -dragDir * 8 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              whileTap={{ scale: 0.98 }}
              className="relative z-20 flex w-[86%] cursor-grab items-center justify-center active:cursor-grabbing"
              style={{
                filter: 'drop-shadow(0 24px 45px rgba(0, 0, 0, 0.92))',
              }}
            >
              <img
                src={activePlate.src}
                alt={activePlate.label}
                className="pointer-events-none max-h-[340px] w-auto select-none object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  onSelectImage?.({
                    image: activePlate.src,
                    title: activePlate.label,
                    category: 'Archival Print',
                  })
                }
                aria-label={`Inspect ${activePlate.label}`}
                className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#09090b]/75 text-[#f4efe6] backdrop-blur-sm"
              >
                <FiMaximize2 className="text-xs" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Deck Controls & Plate Counter */}
        <div className="mt-4 flex w-full items-center justify-between border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => paginateMobile(-1)}
            aria-label="Previous plate"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#121215] text-[#f4efe6] active:border-[#c8a97e]"
          >
            <FiChevronLeft />
          </button>

          <div className="text-center">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#c8a97e]">
              {activePlate.label}
            </p>
            <p className="font-serif-editorial mt-0.5 text-lg text-[#f4efe6]">
              {String(mobileIndex + 1).padStart(2, '0')}{' '}
              <span className="text-xs text-[#a69f93]">/ {totalPlates}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => paginateMobile(1)}
            aria-label="Next plate"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#121215] text-[#f4efe6] active:border-[#c8a97e]"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
