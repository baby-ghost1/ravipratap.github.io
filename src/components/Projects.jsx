import { motion } from 'framer-motion';
import ScrambleText from './ScrambleText';
import LazyImage from './LazyImage';
import ScrollReveal from './ScrollReveal';
import TiltCard from './TiltCard';

const projects = [
  {
    title: 'AssessAI',
    subtitle: 'AI Assessment Platform',
    description: 'Full-stack AI-powered assessment platform with AI question generation, real-time proctoring, and LeetCode-style coding workspace with multi-language execution.',
    tech: ['React', 'Redux Toolkit', 'Express', 'MongoDB', 'Socket.io', 'AI APIs'],
    image: '/images/assessai.svg',
    liveUrl: 'https://assessai-beta.vercel.app/',
    githubUrl: 'https://github.com/baby-ghost1/Assess-AI',
    date: 'June 2026',
    color: '#61dafb',
  },
  {
    title: 'Cliply',
    subtitle: 'Facebook Video Downloader',
    description: 'Full-stack web app to download Facebook videos & reels in multiple resolutions with merged audio support.',
    tech: ['React', 'Tailwind', 'Node.js', 'Express', 'REST API'],
    image: '/images/cliply.svg',
    liveUrl: 'https://cliply-facebook-video-downloader.vercel.app/',
    githubUrl: 'https://github.com/baby-ghost1/Facebook-Video-Downloader.git',
    date: 'Jan 2026',
    color: '#61dafb',
  },
  {
    title: 'WeatherFlow',
    subtitle: 'Weather Application',
    description: 'Global weather application providing real-time weather information for locations worldwide.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Weather API'],
    image: '/images/proj_1.jpg',
    liveUrl: 'https://weatherflowapp.vercel.app/',
    githubUrl: 'https://github.com/baby-ghost1/weather-app',
    date: 'June 2026',
    color: '#f7df1e',
  },
  {
    title: 'QR Generator',
    subtitle: 'QR Code Tool',
    description: 'Web-based QR Code generator that converts text or URLs into scannable QR codes instantly.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '/images/proj_2.png',
    liveUrl: '#',
    githubUrl: 'https://github.com/baby-ghost1/qr-code-generator',
    date: null,
    color: '#e34f26',
  },
];

export default function Projects() {
  return (
    <section id="project-section" className="py-28 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal variant="fadeUp">
          <span className="text-primary font-mono text-sm">// Projects</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">
            &lt;<ScrambleText text="MyWork" className="hover:text-primary transition-colors cursor-default" /> /&gt;
          </h2>
          <div className="w-20 h-1 bg-primary mt-4 rounded-full" />
        </ScrollReveal>

        {/* Project Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group h-full"
            >
              <TiltCard className="h-full">
                <div className="bg-[#1a1b26] rounded-xl border border-white/10 overflow-hidden hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 h-full flex flex-col">
                {/* Editor tab */}
                <div className="flex items-center gap-2 px-4 py-3 bg-[#16161e] border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                  </div>
                  <span className="ml-2 text-xs text-gray-500 font-mono">{project.title.toLowerCase()}.tsx</span>
                </div>

                {/* Project image */}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-48 relative overflow-hidden"
                >
                  <LazyImage
                    src={project.image}
                    className="absolute inset-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1b26] via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-all duration-500 flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 transition-all duration-300 text-xs font-mono bg-black/60 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10">
                      {'<'}view project{' />'}
                    </span>
                  </div>
                </a>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: project.color }} />
                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                  </div>
                  <p className="text-primary text-xs font-mono mb-2">{project.subtitle}</p>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t) => (
                      <span key={t} className="text-[10px] font-mono px-2 py-1 rounded-md bg-white/5 text-gray-400 border border-white/5">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn flex-1 flex items-center justify-center gap-2 py-2 border border-primary/30 text-primary text-xs font-mono rounded-lg hover:bg-primary/10 transition-all"
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square text-[10px] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      live
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn flex-1 flex items-center justify-center gap-2 py-2 border border-white/10 text-gray-400 text-xs font-mono rounded-lg hover:bg-white/5 hover:text-white transition-all"
                    >
                      <i className="fa-brands fa-github text-[10px]" />
                      source
                    </a>
                  </div>
                </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
