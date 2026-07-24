import { motion } from 'framer-motion';
import ScrambleText from './ScrambleText';

const skills = [
  { name: 'C++', icon: 'devicon-cplusplus-plain', color: '#659ad2' },
  { name: 'Python', icon: 'devicon-python-plain', color: '#3776ab' },
  { name: 'JavaScript', icon: 'devicon-javascript-plain', color: '#f7df1e' },
  { name: 'React', icon: 'devicon-react-original', color: '#61dafb' },
  { name: 'Node.js', icon: 'devicon-nodejs-plain', color: '#339933' },
  { name: 'Express.js', icon: 'devicon-express-original', color: '#ffffff' },
  { name: 'MongoDB', icon: 'devicon-mongodb-plain', color: '#47a248' },
  { name: 'MySQL', icon: 'devicon-mysql-plain', color: '#4479a1' },
  { name: 'HTML5', icon: 'devicon-html5-plain', color: '#e34f26' },
  { name: 'CSS3', icon: 'devicon-css3-plain', color: '#1572b6' },
  { name: 'Tailwind', icon: 'devicon-tailwindcss-plain', color: '#06b6d4' },
  { name: 'Git', icon: 'devicon-git-plain', color: '#f05032' },
  { name: 'GitHub', icon: 'devicon-github-original', color: '#ffffff' },
  { name: 'Vercel', icon: 'devicon-vercel-plain', color: '#ffffff' },
];

const tripled = [...skills, ...skills, ...skills];

export default function About() {
  return (
    <section id="about-section" className="py-28 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-primary font-mono text-sm">// About Me</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">
            &lt;<ScrambleText text="WhoAmI" className="hover:text-primary transition-colors cursor-default" /> /&gt;
          </h2>
          <div className="w-20 h-1 bg-primary mt-4 rounded-full" />
        </motion.div>

        {/* About Card - Code Editor Style */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-[#1a1b26] rounded-xl overflow-hidden border border-white/10 mb-16"
        >
          {/* Editor tab */}
          <div className="flex items-center gap-2 px-4 py-3 bg-[#16161e] border-b border-white/5">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>
            <span className="ml-3 text-xs text-gray-500 font-mono">about.tsx</span>
          </div>

          {/* Code content */}
          <div className="p-6 font-mono text-sm space-y-2">
            <div>
              <span className="text-[#c678dd]">const</span>
              <span className="text-white"> aboutMe </span>
              <span className="text-[#56b6c2]">= </span>
              <span className="text-[#56b6c2]">{'{'}</span>
            </div>
            <div className="pl-6">
              <span className="text-[#e06c75]">name</span>
              <span className="text-white">: </span>
              <span className="text-[#98c379]">"Ravi Pratap"</span>
              <span className="text-white">,</span>
            </div>
            <div className="pl-6">
              <span className="text-[#e06c75]">education</span>
              <span className="text-white">: </span>
              <span className="text-[#98c379]">"B.Tech Maths & Computing, IIT Patna"</span>
              <span className="text-white">,</span>
            </div>
            <div className="pl-6">
              <span className="text-[#e06c75]">focus</span>
              <span className="text-white">: </span>
              <span className="text-[#98c379]">"Full Stack Web Development"</span>
              <span className="text-white">,</span>
            </div>
            <div className="pl-6">
              <span className="text-[#e06c75]">passion</span>
              <span className="text-white">: </span>
              <span className="text-[#98c379]">"Building clean & modern UIs"</span>
              <span className="text-white">,</span>
            </div>
            <div className="pl-6">
              <span className="text-[#e06c75]">loves</span>
              <span className="text-white">: [</span>
              <span className="text-[#98c379]">"React"</span>
              <span className="text-white">, </span>
              <span className="text-[#98c379]">"Node.js"</span>
              <span className="text-white">, </span>
              <span className="text-[#98c379]">"Open Source"</span>
              <span className="text-white">],</span>
            </div>
            <div>
              <span className="text-[#56b6c2]">{'}'}</span>
              <span className="text-white">;</span>
            </div>
          </div>
        </motion.div>

        {/* Skills Label */}
        <div className="mb-8">
          <span className="text-primary font-mono text-sm">// Tech Stack</span>
          <h3 className="text-2xl font-bold text-white mt-2">const skills = [<ScrambleText text='"..."' className="hover:text-primary transition-colors cursor-default" />]</h3>
        </div>

        {/* Scrolling Skills Row */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-700 dark:from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-700 dark:from-black to-transparent z-10 pointer-events-none" />

          <div
            className="flex gap-8 w-max py-4"
            style={{ animation: 'scroll-left 30s linear infinite' }}
          >
            {tripled.map((skill, i) => (
              <div
                key={`${skill.name}-${i}`}
                className="flex-shrink-0 flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-5 py-3 hover:border-primary/40 hover:bg-primary/10 transition-all duration-300 cursor-default group"
              >
                <i className={`${skill.icon} text-4xl group-hover:scale-110 transition-transform`} style={{ color: skill.color }} />
                <span className="text-lg font-semibold text-gray-300 group-hover:text-white whitespace-nowrap transition-colors">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
