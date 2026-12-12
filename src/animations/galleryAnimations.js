import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates the 24 floating printed photographs across 3 depth layers on scroll,
 * bounded cleanly inside the stage so they never overlap the section header.
 */
export function initFloatingGalleryAnimations(sectionEl, cardEls, stageEl, items) {
  if (!sectionEl || !cardEls.length) return;

  const isMobile = window.innerWidth < 768;

  cardEls.forEach((card, idx) => {
    if (!card || !items[idx]) return;
    const item = items[idx];
    gsap.set(card, {
      xPercent: -50,
      yPercent: -50,
      z: item.z,
      rotationX: item.rotateX,
      rotationY: item.rotateY,
      rotationZ: item.rotateZ,
      transformPerspective: 1300,
      opacity: 0,
      scale: 0.78,
    });
  });

  // Entrance stagger
  gsap.to(cardEls, {
    opacity: (idx) => (idx % 3 === 2 ? 0.76 : 0.96),
    scale: 1,
    duration: 0.9,
    stagger: { amount: 0.65, from: 'center' },
    ease: 'power3.out',
    scrollTrigger: {
      trigger: sectionEl,
      start: 'top 78%',
      once: true,
    },
  });

  if (!isMobile) {
    // Bounded depth-layered scroll parallax (keeps top row clear of header)
    cardEls.forEach((card, idx) => {
      if (!card) return;
      const layer = idx % 3;
      const yTravel = layer === 0 ? -46 : layer === 1 ? -26 : -12;
      const xTravel = (idx % 2 === 0 ? -1 : 1) * (layer === 0 ? 18 : 10);
      const rotDelta = (idx % 2 === 0 ? 1 : -1) * (layer === 0 ? 5 : 2.5);

      gsap.to(card, {
        y: yTravel,
        x: xTravel,
        rotationZ: `+=${rotDelta}`,
        ease: 'none',
        scrollTrigger: {
          trigger: stageEl,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.1,
        },
      });
    });

    // Subtle 3D mouse-driven stage tilt
    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      gsap.to(stageEl, {
        rotationY: nx * 4.5,
        rotationX: -ny * 3.5,
        transformPerspective: 1400,
        duration: 0.9,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    sectionEl.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      sectionEl.removeEventListener('mousemove', onMouseMove);
    };
  }
}
