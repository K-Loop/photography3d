import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function animateImageReveal(containerEl, imgEl) {
  if (!containerEl || !imgEl) return;

  gsap.fromTo(
    containerEl,
    { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0 },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerEl,
        start: 'top 86%',
        once: true,
      },
    }
  );

  gsap.fromTo(
    imgEl,
    { scale: 1.14 },
    {
      scale: 1,
      duration: 1.25,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerEl,
        start: 'top 86%',
        once: true,
      },
    }
  );
}

export function animateParallax(el, yOffset = -50) {
  if (!el || window.innerWidth < 768) return;

  gsap.to(el, {
    y: yOffset,
    ease: 'none',
    scrollTrigger: {
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
    },
  });
}
