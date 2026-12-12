import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Builds the 4-step cinematic DSLR camera intro timeline + interactive 3D mouse tilt + scroll exit.
 */
export function createHeroTimeline(refs) {
  const {
    section,
    spotlight,
    cameraWrap,
    cameraFront,
    cameraAngled,
    flashScreen,
    flashBurst,
    lensFlare,
    lightRays,
    emergedPhoto,
    satellitePhotos,
    heroCopy,
    scrollCue,
  } = refs;

  const isMobile = window.innerWidth < 768;

  // Initial dark studio state
  gsap.set(spotlight, { opacity: 0, scale: 0.65 });
  gsap.set(cameraWrap, {
    opacity: 0,
    scale: 0.72,
    rotationY: -22,
    rotationX: 8,
    xPercent: 0,
    yPercent: 0,
    transformPerspective: 1400,
  });
  gsap.set(cameraFront, { opacity: 0.15 });
  gsap.set(cameraAngled, { opacity: 1 });
  gsap.set([flashScreen, flashBurst, lensFlare, lightRays], { opacity: 0, scale: 0.85 });
  gsap.set(emergedPhoto, {
    opacity: 0,
    scale: 0.06,
    x: 0,
    y: 0,
    z: -160,
    rotationX: 10,
    rotationY: 18,
    rotationZ: -12,
    transformPerspective: 1200,
  });
  gsap.set(satellitePhotos, {
    opacity: 0,
    scale: 0.15,
    x: 0,
    y: 0,
    rotationZ: 0,
    transformPerspective: 1200,
  });
  gsap.set(heroCopy.children, { opacity: 0, y: 28 });
  gsap.set(scrollCue, { opacity: 0, y: 12 });

  const tl = gsap.timeline({ delay: 0.35 });

  // STEP 1 — CAMERA REVEAL
  tl.to(spotlight, {
    opacity: 1,
    scale: 1,
    duration: 1.15,
    ease: 'power2.out',
  })
    .to(
      cameraWrap,
      {
        opacity: 1,
        scale: 1,
        rotationY: 0,
        rotationX: 0,
        duration: 1.35,
        ease: 'power3.out',
      },
      '<0.1'
    )
    .to(cameraFront, { opacity: 0.9, duration: 0.8, ease: 'power2.inOut' }, '<0.35')
    .to(cameraAngled, { opacity: 0.1, duration: 0.8, ease: 'power2.inOut' }, '<');

  // STEP 2 — CAMERA FLASH
  tl.to(
    [flashBurst, lensFlare, lightRays],
    {
      opacity: 1,
      scale: 1.18,
      duration: 0.15,
      ease: 'power4.out',
    },
    '+=0.1'
  )
    .to(
      flashScreen,
      {
        opacity: 0.92,
        duration: 0.1,
        ease: 'power4.in',
      },
      '<0.03'
    )
    .to(flashScreen, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
    })
    .to(
      [flashBurst, lensFlare],
      {
        opacity: 0,
        scale: 1.45,
        duration: 0.65,
        ease: 'power2.out',
      },
      '<0.08'
    )
    .to(
      lightRays,
      {
        opacity: 0.3,
        duration: 0.75,
        ease: 'power2.out',
      },
      '<'
    );

  // STEP 3 — PHOTO EMERGENCE FROM LENS
  tl.to(
    emergedPhoto,
    {
      opacity: 1,
      scale: isMobile ? 0.72 : 0.96,
      x: isMobile ? 0 : 180,
      y: isMobile ? -35 : 0,
      z: 140,
      rotationX: 4,
      rotationY: -10,
      rotationZ: -4,
      duration: 1.05,
      ease: 'power3.out',
    },
    '-=0.5'
  );

  // STEP 4 — CAMERA MOVEMENT TO RIGHT + SATELLITE PHOTOS + EDITORIAL COPY
  tl.to(
    cameraWrap,
    {
      xPercent: isMobile ? 0 : 18,
      yPercent: isMobile ? -6 : 2,
      scale: isMobile ? 0.85 : 0.94,
      rotationY: -12,
      duration: 1.15,
      ease: 'power3.inOut',
    },
    '-=0.55'
  )
    .to(cameraFront, { opacity: 0.12, duration: 0.8, ease: 'power2.inOut' }, '<')
    .to(cameraAngled, { opacity: 1, duration: 0.8, ease: 'power2.inOut' }, '<')
    .to(
      emergedPhoto,
      {
        x: isMobile ? 55 : 360,
        y: isMobile ? 45 : 32,
        rotationY: -12,
        rotationZ: 5,
        duration: 1.1,
        ease: 'power3.inOut',
      },
      '<'
    );

  // Fan out surrounding floating photographs around the right-side camera (away from left text)
  const fanOffsets = isMobile
    ? [
        { x: -105, y: -95, r: -10, s: 0.52 },
        { x: 110, y: -105, r: 9, s: 0.48 },
        { x: -95, y: 120, r: 7, s: 0.5 },
      ]
    : [
        { x: 220, y: -195, r: -9, s: 0.72 },
        { x: 475, y: -135, r: 11, s: 0.66 },
        { x: 470, y: 165, r: -6, s: 0.68 },
        { x: 120, y: 195, r: 8, s: 0.58 },
      ];

  satellitePhotos.forEach((el, idx) => {
    if (!el || !fanOffsets[idx]) return;
    const target = fanOffsets[idx];
    tl.to(
      el,
      {
        opacity: 0.94,
        x: target.x,
        y: target.y,
        rotationZ: target.r,
        scale: target.s,
        duration: 1.0,
        ease: 'power3.out',
      },
      '<0.08'
    );
  });

  // Stagger in hero editorial text
  tl.to(
    heroCopy.children,
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
    },
    '-=0.8'
  ).to(
    scrollCue,
    {
      opacity: 1,
      y: 0,
      duration: 0.55,
      ease: 'power2.out',
    },
    '-=0.3'
  );

  // Continuous ambient floating motion on camera & emerged photo
  gsap.to(cameraWrap, {
    y: '+=12',
    duration: 3.2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: 3.6,
  });

  gsap.to(emergedPhoto, {
    y: '-=10',
    rotationZ: '+=2',
    duration: 3.8,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    delay: 3.8,
  });

  // Scroll-linked camera & photo parallax out of Hero
  ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: 'bottom top',
    scrub: 1,
    onUpdate: (self) => {
      const p = self.progress;
      gsap.to(cameraWrap, {
        scale: (isMobile ? 0.85 : 0.94) - p * 0.16,
        rotationY: -12 - p * 14,
        yPercent: (isMobile ? -6 : 2) + p * 16,
        opacity: 1 - p * 0.85,
        overwrite: 'auto',
        duration: 0.1,
      });
      gsap.to(emergedPhoto, {
        y: (isMobile ? 45 : 32) - p * 130,
        rotationY: -12 + p * 16,
        opacity: 1 - p * 0.9,
        overwrite: 'auto',
        duration: 0.1,
      });
    },
  });

  return tl;
}
