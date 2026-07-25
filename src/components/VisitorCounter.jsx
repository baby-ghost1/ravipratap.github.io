import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function VisitorCounter() {
  const [count, setCount] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const NAMESPACE = 'ravipratap';
    const KEY = 'visitors';

    fetch(`https://api.counterapi.dev/v1/${NAMESPACE}/${KEY}/up`)
      .then((res) => res.json())
      .then((data) => {
        if (data.count !== undefined) {
          setCount(data.count);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading || count === null) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="inline-block w-full max-w-md"
    >
      <div className="bg-[#1a1b26] border border-white/10 rounded-xl overflow-hidden hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-[#16161e] border-b border-white/5">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <span className="ml-2 text-[10px] text-gray-500 font-mono tracking-wider">visitor-counter.sh</span>
          <span className="ml-auto text-[10px] text-gray-600 font-mono">—</span>
        </div>

        {/* Content */}
        <div className="px-5 py-4 flex flex-wrap items-center justify-center gap-4 md:gap-6">
          {/* Live indicator */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            <span className="text-green-400 text-xs font-mono font-medium tracking-wider">LIVE</span>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px h-8 bg-white/10" />

          {/* Count */}
          <div className="text-center min-w-[90px]">
            <div className="text-4xl font-bold text-primary tabular-nums tracking-tight leading-none">
              {count.toLocaleString()}
            </div>
            <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest mt-1">visitors</div>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px h-8 bg-white/10" />

          {/* Tagline */}
          <div className="text-xs text-gray-500 font-mono flex items-center gap-1.5">
            <span className="text-primary">$</span>
            <span>echo "and counting"</span>
            <span className="animate-pulse text-primary/50 text-lg leading-none">▍</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}