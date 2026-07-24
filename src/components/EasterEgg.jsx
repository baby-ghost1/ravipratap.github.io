import { useState, useEffect, useCallback } from 'react';

export default function EasterEgg() {
  const [sequence, setSequence] = useState([]);
  const [showSecret, setShowSecret] = useState(false);

  const targetSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

  const handleKeyDown = useCallback((e) => {
    setSequence((prev) => {
      const next = [...prev, e.key].slice(-10);
      if (next.length === targetSequence.length && next.every((k, i) => k === targetSequence[i])) {
        setShowSecret(true);
        setTimeout(() => setShowSecret(false), 5000);
        return [];
      }
      return next;
    });
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  if (!showSecret) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-[#1a1b26] border border-primary/30 rounded-2xl p-8 text-center max-w-md mx-4 shadow-2xl shadow-primary/10">
        <div className="text-6xl mb-4">🎮</div>
        <h3 className="text-2xl font-bold text-white mb-2">Konami Code Activated!</h3>
        <p className="text-gray-400 text-sm mb-4">
          You found the easter egg! You're clearly a person of culture.
        </p>
        <div className="bg-[#16161e] rounded-lg p-4 font-mono text-xs text-left mb-4">
          <div className="text-gray-500">// secret achievement unlocked</div>
          <div className="text-[#27c93f]">{'{'}</div>
          <div className="pl-4 text-white">achievement: <span className="text-[#98c379]">"Easter Egg Hunter"</span>,</div>
          <div className="pl-4 text-white">xp: <span className="text-[#d19a66]">+1000</span>,</div>
          <div className="pl-4 text-white">title: <span className="text-[#98c379]">"Legend"</span></div>
          <div className="text-[#27c93f]">{'}'}</div>
        </div>
        <button
          onClick={() => setShowSecret(false)}
          className="px-6 py-2 bg-primary text-black rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          Nice! Close
        </button>
      </div>
    </div>
  );
}
