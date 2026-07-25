import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';
import ScrollReveal from './ScrollReveal';

export default function GithubCTA() {
  return (
    <section className="py-28 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal variant="fadeUp">
          <span className="text-primary font-mono text-sm">// GitHub</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">
            Open Source
          </h2>
          <div className="w-20 h-1 bg-primary mt-4 rounded-full mb-16" />
        </ScrollReveal>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="bg-[#1a1b26] rounded-xl border border-white/10 overflow-hidden text-center"
        >
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-[#16161e] border-b border-white/5">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <span className="ml-2 text-xs text-gray-500 font-mono">terminal</span>
          </div>

          <div className="p-10">
            <div className="font-mono text-sm text-left mb-6 space-y-2">
              <div>
                <span className="text-[#27c93f]">$</span>
                <span className="text-gray-400 ml-2">gh repo list baby-ghost1 --limit 100</span>
              </div>
              <div className="text-gray-500 pl-4">Found 50+ repositories...</div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Want to see more? <span className="text-primary">Check GitHub</span>
            </h2>
            <p className="text-gray-400 mb-8 font-mono text-sm">
              // I love to create web development projects
            </p>

            <MagneticButton>
              <motion.a
                href="https://github.com/baby-ghost1"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 bg-white text-black px-8 py-3 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors"
              >
                <i className="fa-brands fa-github text-lg" />
                github.com/baby-ghost1
              </motion.a>
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
