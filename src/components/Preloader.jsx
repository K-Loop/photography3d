import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 24 + 14;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 380);
      } else {
        setProgress(Math.floor(current));
      }
    }, 90);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09090b] text-[#f4efe6]"
          aria-label="Loading exhibition"
        >
          <div className="relative flex flex-col items-center gap-6">
            {/* Minimal aperture ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              className="h-14 w-14 rounded-full border border-[#c8a97e]/35 p-2"
            >
              <div className="h-full w-full rounded-full border border-dashed border-[#c8a97e]/70" />
            </motion.div>

            <div className="text-center">
              <p className="font-serif-editorial text-3xl tracking-[0.12em] text-[#f4efe6]">
                {siteConfig.brand.name}
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.35em] text-[#a69f93]">
                Entering Exhibition · {progress}%
              </p>
            </div>

            <div className="h-[1px] w-48 overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-[#c8a97e]"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.15 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
