import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const shortcuts = [
  { key: 'G', action: 'GitHub', url: 'https://github.com/baby-ghost1' },
  { key: 'C', action: 'Contact', section: '#contact-section' },
  { key: 'T', action: 'Toggle Theme' },
];

export default function KeyboardShortcuts() {
  const { toggleTheme } = useTheme();
  const [showHint, setShowHint] = useState(false);
  const [lastAction, setLastAction] = useState(null);

  useEffect(() => {
    const handleKey = (e) => {
      // Ignore if typing in input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key === '?') {
        setShowHint((prev) => !prev);
        return;
      }

      const shortcut = shortcuts.find((s) => s.key.toLowerCase() === e.key.toLowerCase());
      if (shortcut) {
        setLastAction(shortcut.action);
        setTimeout(() => setLastAction(null), 1500);

        if (shortcut.url) window.open(shortcut.url, '_blank');
        if (shortcut.section) {
          document.querySelector(shortcut.section)?.scrollIntoView({ behavior: 'smooth' });
        }
        if (shortcut.action === 'Toggle Theme') {
          toggleTheme();
        }
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <>
      {/* Hint trigger */}
      <button
        onClick={() => setShowHint((prev) => !prev)}
        className="fixed bottom-8 left-8 z-50 w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 text-xs font-mono hover:bg-white/10 hover:text-white transition-all hidden md:flex"
        title="Keyboard shortcuts"
      >
        ?
      </button>

      {/* Shortcuts panel */}
      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="fixed bottom-20 left-8 z-50 bg-[#1a1b26] border border-white/10 rounded-xl p-4 shadow-2xl w-52 hidden md:block"
          >
            <p className="text-primary text-xs font-mono mb-3">Keyboard Shortcuts</p>
            {shortcuts.map((s) => (
              <div key={s.key} className="flex items-center gap-3 mb-2 last:mb-0">
                <kbd className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] text-gray-400 font-mono">
                  {s.key}
                </kbd>
                <span className="text-xs text-gray-500">{s.action}</span>
              </div>
            ))}
            <div className="mt-3 pt-3 border-t border-white/5">
              <div className="flex items-center gap-3">
                <kbd className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[10px] text-gray-400 font-mono">?</kbd>
                <span className="text-xs text-gray-500">Toggle this panel</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action toast */}
      <AnimatePresence>
        {lastAction && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#1a1b26] border border-primary/30 px-5 py-2.5 rounded-lg font-mono text-sm text-primary shadow-lg shadow-primary/10"
          >
            → {lastAction}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
