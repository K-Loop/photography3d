import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { animateImageReveal } from '../animations/scrollAnimations';

export default function ImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateImageReveal(wrapRef.current, imgRef.current);
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className={`overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
