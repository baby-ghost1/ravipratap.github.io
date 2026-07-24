import { useRef, useState, useEffect } from 'react';
import { useInView } from 'framer-motion';

function AnimatedCounter({ target, duration = 2, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const increment = target / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

const stats = [
  { label: 'Projects', target: 5, suffix: '+', icon: 'fa-solid fa-folder-open' },
  { label: 'Technologies', target: 12, suffix: '+', icon: 'fa-solid fa-code' },
  { label: 'Contributions', target: 200, suffix: '+', icon: 'fa-solid fa-code-commit' },
  { label: 'Days Coding', target: 365, suffix: '+', icon: 'fa-solid fa-fire' },
];

export default function StatsCounter() {
  return (
    <section className="py-16 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="bg-[#1a1b26] border border-white/10 rounded-xl p-5 text-center hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 group"
            >
              <i className={`${stat.icon} text-2xl text-primary mb-3 group-hover:scale-110 transition-transform`} />
              <div className="text-3xl md:text-4xl font-bold text-white">
                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              </div>
              <div className="text-sm text-gray-400 mt-1 font-mono">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
