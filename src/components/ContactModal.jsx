import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiCheck } from 'react-icons/hi';
import { FiChevronDown } from 'react-icons/fi';
import { SERVICES_DATA } from '../data/portfolio';
import { siteConfig } from '../data/siteConfig';

function CustomDropdown({ value, options, onChange }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onOutsideClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutsideClick);
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, []);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex w-full items-center justify-between border px-3.5 py-2.5 text-left text-sm transition-colors focus:outline-none ${
          open
            ? 'border-[#c8a97e] bg-[#141418] text-[#f4efe6]'
            : 'border-white/15 bg-[#09090b] text-[#f4efe6] hover:border-white/30'
        }`}
      >
        <span className="truncate">{value}</span>
        <FiChevronDown
          className={`ml-2 shrink-0 text-[#c8a97e] transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scaleY: 0.96 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -6, scaleY: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-full z-50 mt-1.5 max-h-56 w-full origin-top overflow-y-auto border border-[#c8a97e]/40 bg-[#111114] py-1 shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
          >
            {options.map((opt) => {
              const selected = opt.title === value;
              return (
                <li key={opt.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      onChange(opt.title);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm transition-colors ${
                      selected
                        ? 'bg-[#c8a97e]/15 text-[#c8a97e]'
                        : 'text-[#d8d2c7] hover:bg-white/5 hover:text-[#f4efe6]'
                    }`}
                  >
                    <span className="truncate">{opt.title}</span>
                    {selected && <HiCheck className="shrink-0 text-sm text-[#c8a97e]" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactModal({ isOpen, initialService = '', onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: initialService || SERVICES_DATA[0].title,
    date: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setForm((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setForm({
      name: '',
      email: '',
      service: SERVICES_DATA[0].title,
      date: '',
      message: '',
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#070709]/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Start a Photography Project"
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl border border-white/15 bg-[#111114] p-7 shadow-[0_30px_80px_rgba(0,0,0,0.95)] sm:p-10"
          >
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close Commission Form"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#a69f93] transition-colors hover:border-[#c8a97e] hover:text-[#f4efe6]"
            >
              <HiX className="text-lg" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#c8a97e] bg-[#c8a97e]/15 text-[#c8a97e]">
                  <HiCheck className="text-2xl" />
                </div>
                <h3 className="font-serif-editorial mt-5 text-3xl text-[#f4efe6]">
                  Inquiry Received.
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#a69f93]">
                  Thank you, {form.name}. Our studio will respond within 24 hours regarding your{' '}
                  <span className="text-[#f4efe6]">{form.service}</span> brief.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-8 rounded-full border border-[#c8a97e] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#f4efe6] transition-colors hover:bg-[#c8a97e] hover:text-[#09090b]"
                >
                  Return to Exhibition
                </button>
              </div>
            ) : (
              <>
                <p className="text-[10px] uppercase tracking-[0.35em] text-[#c8a97e]">
                  {siteConfig.brand.name} Studio Commission
                </p>
                <h3 className="font-serif-editorial mt-2 text-3xl text-[#f4efe6] sm:text-4xl">
                  Start a Project
                </h3>
                <p className="mt-2 text-xs text-[#a69f93]">
                  Share your vision, timeline, and location. Direct inquiries:{' '}
                  <span className="text-[#f4efe6]">{siteConfig.contact.email}</span>
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#a69f93]">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Elena Vance"
                        className="w-full border border-white/15 bg-[#09090b] px-3.5 py-2.5 text-sm text-[#f4efe6] placeholder-[#524e47] focus:border-[#c8a97e] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#a69f93]">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="elena@atelier.com"
                        className="w-full border border-white/15 bg-[#09090b] px-3.5 py-2.5 text-sm text-[#f4efe6] placeholder-[#524e47] focus:border-[#c8a97e] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#a69f93]">
                        Commission Type
                      </label>
                      <CustomDropdown
                        value={form.service}
                        options={SERVICES_DATA}
                        onChange={(val) => setForm({ ...form, service: val })}
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#a69f93]">
                        Target Month / Date
                      </label>
                      <input
                        type="text"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        placeholder="Autumn 2026"
                        className="w-full border border-white/15 bg-[#09090b] px-3.5 py-2.5 text-sm text-[#f4efe6] placeholder-[#524e47] focus:border-[#c8a97e] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[10px] uppercase tracking-[0.2em] text-[#a69f93]">
                      Project Brief
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about the story, location, and mood you envision..."
                      className="w-full resize-none border border-white/15 bg-[#09090b] px-3.5 py-2.5 text-sm text-[#f4efe6] placeholder-[#524e47] focus:border-[#c8a97e] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-full border border-[#c8a97e] bg-[#c8a97e] py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-[#09090b] transition-opacity hover:opacity-90"
                  >
                    Send Commission Brief
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
