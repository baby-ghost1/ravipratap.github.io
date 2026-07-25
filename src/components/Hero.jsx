



import { motion } from 'framer-motion';
import { useTypingAnimation } from '../hooks/useTypingAnimation';
import MagneticButton from './MagneticButton';
import VisitorCounter from './VisitorCounter';

const typingTexts = ['Full Stack Developer', 'Competitive Programmer', 'React Enthusiast'];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function getGreetingEmoji() {
  const hour = new Date().getHours();
  if (hour < 12) return '🌅';
  if (hour < 17) return '☀️';
  return '🌙';
}

export default function Hero() {
  const displayText = useTypingAnimation(typingTexts, 100);

  return (
    <section id="home-section" className="relative min-h-screen flex items-center overflow-hidden pt-32 md:pt-24">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Main content container */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        {/* Two‑column layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Terminal Window */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="bg-[#1a1b26] rounded-xl overflow-hidden shadow-2xl border border-white/10">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#16161e] border-b border-white/5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                <span className="ml-3 text-xs text-gray-500 font-mono">ravi@portfolio ~ %</span>
              </div>

              {/* Terminal body */}
              <div className="p-5 font-mono text-sm space-y-3">
                <div>
                  <span className="text-[#27c93f]">$</span>
                  <span className="text-gray-400 ml-2">date</span>
                </div>
                <div className="text-gray-300 pl-4">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>

                <div>
                  <span className="text-[#27c93f]">$</span>
                  <span className="text-gray-400 ml-2">echo $GREETING</span>
                </div>
                <div className="text-primary pl-4 text-lg font-semibold">{getGreeting()}, Visitor {getGreetingEmoji()}</div>

                <div>
                  <span className="text-[#27c93f]">$</span>
                  <span className="text-gray-400 ml-2">cat role.txt</span>
                </div>
                <div className="text-white pl-4 text-lg font-semibold">{displayText}<span className="animate-typing-cursor inline-block w-[2px] h-5 bg-primary ml-0.5 align-middle" /></div>

                <div>
                  <span className="text-[#27c93f]">$</span>
                  <span className="text-gray-400 ml-2">echo $STATUS</span>
                </div>
                <div className="pl-4 flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                  </span>
                  <span className="text-green-400 font-semibold">Available for opportunities</span>
                </div>

                <div>
                  <span className="text-[#27c93f]">$</span>
                  <span className="animate-typing-cursor inline-block w-2 h-4 bg-[#27c93f] ml-2" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Hero text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div>
              <span className="text-primary font-mono text-sm tracking-wider">// Hello, I'm</span>
              <h1 className="text-white text-5xl md:text-7xl font-extrabold mt-2 leading-tight">
                Ravi <span className="text-primary">Pratap</span>
              </h1>
            </div>

            <p className="text-gray-400 text-lg max-w-md leading-relaxed">
              A passionate developer who loves building{' '}
              <span className="text-primary">clean</span>,{' '}
              <span className="text-primary">smooth</span>, and{' '}
              <span className="text-primary">modern</span> web experiences.
            </p>

            <div className="flex gap-4 pt-4">
              <MagneticButton>
                <motion.a
                  href="https://github.com/baby-ghost1"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-6 py-3 bg-primary text-black font-semibold rounded-lg hover:bg-primary/90 transition-all text-sm"
                >
                  <i className="fa-brands fa-github text-lg" />
                  View Projects
                </motion.a>
              </MagneticButton>
              <MagneticButton>
                <motion.a
                  href="#contact-section"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-6 py-3 border border-primary/50 text-primary rounded-lg hover:bg-primary/10 transition-all text-sm font-semibold"
                >
                  <i className="fa-solid fa-paper-plane" />
                  Contact Me
                </motion.a>
              </MagneticButton>
            </div>

            {/* Tech stack icons */}
            <div className="flex gap-4 pt-6">
              {['fa-brands fa-react', 'fa-brands fa-node-js', 'fa-brands fa-js', 'fa-brands fa-python', 'devicon-cplusplus-plain'].map((icon, i) => (
                <motion.div
                  key={icon}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all cursor-default"
                >
                  <i className={`${icon} text-xl text-gray-400 hover:text-primary transition-colors`} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="flex justify-center mt-10">
          <VisitorCounter />
        </div>
      </div>
    </section>
  );
}