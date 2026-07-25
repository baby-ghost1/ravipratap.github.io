import { motion } from 'framer-motion';

const letters = ['R', 'A', 'V', 'I', '.'];

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const child = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', damping: 12, stiffness: 200 },
  },
};

export default function AnimatedLogo() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="relative group cursor-pointer"
    >
      {/* Main text */}
      <div className="flex">
        {letters.map((letter, i) => (
          <motion.span
            key={i}
            variants={child}
            className={`relative text-2xl font-black uppercase tracking-wider inline-block transition-all duration-300 ${
              letter === '.'
                ? 'text-primary'
                : 'text-white group-hover:text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-300 to-primary bg-[length:200%_auto] group-hover:animate-[shimmer_1.5s_linear_infinite]'
            }`}
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {letter}
          </motion.span>
        ))}
      </div>

      {/* Underline */}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary via-yellow-300 to-primary rounded-full group-hover:w-full transition-all duration-500" />

      {/* Neon glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-md bg-gradient-to-r from-primary/20 via-yellow-300/20 to-primary/20 rounded-lg" />

      {/* Pulse glow (always active, subtle) */}
      <div className="absolute inset-0 opacity-30 animate-[pulseGlow_3s_ease-in-out_infinite] pointer-events-none blur-sm bg-primary/10 rounded-lg" />
    </motion.div>
  );
}
