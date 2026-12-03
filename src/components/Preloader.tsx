import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setTimeout(() => setVisible(false), 220);
    };

    if (document.readyState === 'complete') {
      finish();
    } else {
      window.addEventListener('load', finish, { once: true });
    }

    const fallback = setTimeout(finish, 2000);
    return () => {
      window.removeEventListener('load', finish);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="univentra-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white"
          aria-live="polite"
          aria-label="Loading UNIVENTRA"
        >
          <div className="relative flex flex-col items-center gap-4">
            <div className="relative flex items-center justify-center">
              <div
                className="absolute inset-0 rounded-3xl bg-brand-600/10 animate-ping"
                aria-hidden="true"
              />
              <img
                src="/assets/logos/Preloder.svg"
                alt="UNIVENTRA Loading"
                className="relative h-20 w-auto object-contain"
              />
            </div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Education &bull; Administration &bull; Connected
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
