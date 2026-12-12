import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FiArrowRight, FiRotateCcw } from 'react-icons/fi';
import { HERO_ASSETS, EFFECT_ASSETS, BACKGROUND_ASSETS, FLOATING_PHOTOS } from '../data/assets';
import { siteConfig } from '../data/siteConfig';
import { createHeroTimeline } from '../animations/heroAnimations';

export default function Hero({ ready = false }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const spotlightRef = useRef(null);
  const cameraWrapRef = useRef(null);
  const cameraFrontRef = useRef(null);
  const cameraAngledRef = useRef(null);
  const flashScreenRef = useRef(null);
  const flashBurstRef = useRef(null);
  const lensFlareRef = useRef(null);
  const lightRaysRef = useRef(null);
  const emergedPhotoRef = useRef(null);
  const satelliteRefs = useRef([]);
  const heroCopyRef = useRef(null);
  const scrollCueRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    if (!ready) return;

    const ctx = gsap.context(() => {
      tlRef.current = createHeroTimeline({
        section: sectionRef.current,
        spotlight: spotlightRef.current,
        cameraWrap: cameraWrapRef.current,
        cameraFront: cameraFrontRef.current,
        cameraAngled: cameraAngledRef.current,
        flashScreen: flashScreenRef.current,
        flashBurst: flashBurstRef.current,
        lensFlare: lensFlareRef.current,
        lightRays: lightRaysRef.current,
        emergedPhoto: emergedPhotoRef.current,
        satellitePhotos: satelliteRefs.current,
        heroCopy: heroCopyRef.current,
        scrollCue: scrollCueRef.current,
      });
    }, sectionRef);

    // Subtle 3D mouse-tracking parallax on Hero stage
    const sectionEl = sectionRef.current;
    const onMouseMove = (e) => {
      if (window.innerWidth < 768 || !stageRef.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      gsap.to(stageRef.current, {
        rotationY: nx * 5,
        rotationX: -ny * 4,
        transformPerspective: 1400,
        duration: 0.9,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    sectionEl?.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      sectionEl?.removeEventListener('mousemove', onMouseMove);
      ctx.revert();
    };
  }, [ready]);

  const handleReplay = () => {
    if (tlRef.current) {
      tlRef.current.restart();
    }
  };

  const scrollToWorks = () => {
    const el = document.getElementById('featured-works');
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { duration: 1.3 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const satelliteImages = [
    FLOATING_PHOTOS[2],
    FLOATING_PHOTOS[9],
    FLOATING_PHOTOS[15],
    FLOATING_PHOTOS[23],
  ];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="perspective-scene relative flex min-h-screen w-full items-center overflow-hidden bg-[#09090b] pt-20"
    >
      {/* Studio Dark Background & Atmospheric Particles */}
      <img
        src={BACKGROUND_ASSETS.darkStudioBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <img
        src={EFFECT_ASSETS.lightParticles}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-screen"
      />
      <div className="studio-vignette pointer-events-none absolute inset-0" />

      {/* Central Spotlight */}
      <div
        ref={spotlightRef}
        className="spotlight-glow pointer-events-none absolute left-1/2 top-1/2 h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      />

      {/* Volumetric Light Rays */}
      <img
        ref={lightRaysRef}
        src={EFFECT_ASSETS.lightRays}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 w-[1100px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-0 mix-blend-screen"
      />

      {/* 3D Camera + Emerging Photos Stage */}
      <div
        ref={stageRef}
        className="preserve-3d pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        {/* DSLR Camera Rig */}
        <div
          ref={cameraWrapRef}
          className="preserve-3d relative flex h-[320px] w-[460px] items-center justify-center opacity-0 sm:h-[420px] sm:w-[620px] lg:h-[520px] lg:w-[760px]"
          style={{ filter: 'drop-shadow(0 38px 65px rgba(0, 0, 0, 0.92))' }}
        >
          {/* Angled studio DSLR view */}
          <img
            ref={cameraAngledRef}
            src={HERO_ASSETS.cameraTransparent}
            alt="Professional Sony DSLR Camera"
            className="absolute inset-0 h-full w-full object-contain"
            loading="eager"
            fetchPriority="high"
          />
          {/* Front lens-facing DSLR view (crossfades during Step 1-2) */}
          <img
            ref={cameraFrontRef}
            src={HERO_ASSETS.cameraFront}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-contain opacity-0"
            loading="eager"
          />

          {/* Camera Flash Burst & Lens Flare anchored at lens center */}
          <img
            ref={flashBurstRef}
            src={EFFECT_ASSETS.flashBurst}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 w-[780px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-0 mix-blend-screen"
          />
          <img
            ref={lensFlareRef}
            src={EFFECT_ASSETS.lensFlare}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 w-[640px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-0 mix-blend-screen"
          />
        </div>

        {/* Primary Photograph Emerging from the Lens */}
        <div
          ref={emergedPhotoRef}
          className="preserve-3d absolute w-[220px] opacity-0 sm:w-[270px] lg:w-[320px]"
          style={{ filter: 'drop-shadow(0 28px 45px rgba(0, 0, 0, 0.85))' }}
        >
          <img
            src={FLOATING_PHOTOS[0]}
            alt="Featured editorial portrait emerging from lens"
            className="h-auto w-full object-contain"
          />
        </div>

        {/* Satellite Floating Photographs */}
        {satelliteImages.map((src, idx) => (
          <div
            key={idx}
            ref={(el) => (satelliteRefs.current[idx] = el)}
            className="preserve-3d absolute w-[150px] opacity-0 sm:w-[190px] lg:w-[225px]"
            style={{ filter: 'drop-shadow(0 20px 35px rgba(0, 0, 0, 0.78))' }}
          >
            <img src={src} alt="" aria-hidden="true" className="h-auto w-full object-contain" />
          </div>
        ))}
      </div>

      {/* Full-Viewport Camera Flash Whiteout Overlay */}
      <div
        ref={flashScreenRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 bg-[#fffaf0] opacity-0"
      />

      {/* Editorial Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between px-6 py-16 md:px-10">
        <div ref={heroCopyRef} className="max-w-xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.38em] text-[#c8a97e]">
            {siteConfig.brand.tagline}
          </p>

          <h1 className="font-serif-editorial mt-5 text-5xl font-light leading-[0.95] tracking-tight text-[#f4efe6] sm:text-7xl lg:text-[5.25rem]">
            EVERY FRAME
            <span className="block text-[#d6be9b]">TELLS A STORY.</span>
          </h1>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#a69f93] sm:text-base">
            {siteConfig.brand.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToWorks}
              className="group inline-flex items-center gap-3 rounded-full border border-[#c8a97e]/50 bg-[#121215]/80 px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#f4efe6] backdrop-blur-sm transition-all duration-300 hover:border-[#c8a97e] hover:bg-[#c8a97e] hover:text-[#09090b]"
            >
              <span>Explore My Work</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current transition-transform duration-300 group-hover:translate-x-1">
                <FiArrowRight className="text-xs" />
              </span>
            </button>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-3 text-[11px] uppercase tracking-[0.2em] text-[#a69f93] transition-colors hover:border-white/30 hover:text-[#f4efe6]"
              title="Replay Camera Flash Intro"
            >
              <FiRotateCcw className="text-xs" />
              <span>Replay Shutter</span>
            </button>
          </div>
        </div>

        {/* Bottom Scroll Cue & Exhibition Index */}
        <div
          ref={scrollCueRef}
          className="mt-16 flex items-center justify-between border-t border-white/10 pt-6"
        >
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-[#a69f93]">
            <span className="flex h-7 w-4 items-start justify-center rounded-full border border-[#c8a97e]/50 p-1">
              <span className="h-1.5 w-1 animate-bounce rounded-full bg-[#c8a97e]" />
            </span>
            <span>Scroll to Discover</span>
          </div>

          <div className="hidden items-baseline gap-1 font-serif-editorial text-lg text-[#f4efe6] sm:flex">
            <span>01</span>
            <span className="text-xs text-[#a69f93]">/ 07</span>
          </div>
        </div>
      </div>
    </section>
  );
}
