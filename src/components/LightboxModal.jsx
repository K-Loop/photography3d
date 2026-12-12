import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX } from 'react-icons/hi';

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#070709]/92 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={item.title || 'Photograph Inspection'}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Lightbox"
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#f4efe6] transition-colors hover:border-[#c8a97e] hover:text-[#c8a97e]"
          >
            <HiX className="text-xl" />
          </button>

          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] max-w-5xl flex-col items-center"
          >
            <img
              src={item.image}
              alt={item.title || 'Selected photograph'}
              className="max-h-[75vh] w-auto object-contain shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
            />
            <div className="mt-5 flex w-full flex-wrap items-baseline justify-between gap-4 border-t border-white/10 pt-4 text-left">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-[#c8a97e]">
                  {item.category || 'Exhibition Plate'}
                  {item.location ? ` · ${item.location}` : ''}
                </p>
                <h3 className="font-serif-editorial mt-1 text-2xl text-[#f4efe6]">
                  {item.title}
                </h3>
              </div>
              {item.camera && (
                <p className="text-xs tracking-wider text-[#a69f93]">{item.camera}</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
