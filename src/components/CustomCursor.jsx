import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const [cursorText, setCursorText] = useState('');
  const [cursorMode, setCursorMode] = useState('default'); // default | photo | link
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const onMouseOver = (e) => {
      const photoEl = e.target.closest('[data-cursor="photo"]');
      const linkEl = e.target.closest('a, button, [data-cursor="link"]');

      if (photoEl) {
        setCursorMode('photo');
        setCursorText(photoEl.getAttribute('data-cursor-label') || 'VIEW');
      } else if (linkEl) {
        setCursorMode('link');
        setCursorText('');
      } else {
        setCursorMode('default');
        setCursorText('');
      }
    };

    const render = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 transition-[width,height,background-color,border-color] duration-300 ease-out"
        style={{
          width: cursorMode === 'photo' ? '76px' : cursorMode === 'link' ? '44px' : '28px',
          height: cursorMode === 'photo' ? '76px' : cursorMode === 'link' ? '44px' : '28px',
          marginLeft: cursorMode === 'photo' ? '-38px' : cursorMode === 'link' ? '-22px' : '-14px',
          marginTop: cursorMode === 'photo' ? '-38px' : cursorMode === 'link' ? '-22px' : '-14px',
          borderRadius: '9999px',
          border:
            cursorMode === 'photo'
              ? '1px solid rgba(200, 169, 126, 0.85)'
              : '1px solid rgba(244, 239, 230, 0.45)',
          backgroundColor:
            cursorMode === 'photo'
              ? 'rgba(9, 9, 11, 0.72)'
              : cursorMode === 'link'
              ? 'rgba(200, 169, 126, 0.12)'
              : 'transparent',
          backdropFilter: cursorMode === 'photo' ? 'blur(4px)' : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {cursorText && (
          <span className="text-[10px] font-medium tracking-[0.2em] text-[#f4efe6]">
            {cursorText}
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[91] h-1.5 w-1.5 -ml-[3px] -mt-[3px] rounded-full bg-[#c8a97e]"
      />
    </>
  );
}
