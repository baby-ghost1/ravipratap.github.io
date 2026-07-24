import { motion } from 'framer-motion';
import ScrambleText from './ScrambleText';

const education = [
  {
    date: '2022 - 2026',
    title: "Bachelor's in Maths and Computing",
    institution: 'Indian Institute of Technology (IIT), Patna',
    desc: 'Currently pursuing undergraduate studies with focus on CS and mathematics.',
  },
  {
    date: '2019 - 2021',
    title: 'Higher Secondary School',
    institution: 'Jawahar Navodaya Vidyalaya, Fatehpur (UP)',
    desc: 'Completed higher secondary education with science stream.',
  },
];

export default function Resume() {
  return (
    <section id="resume-section" className="py-28 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-primary font-mono text-sm">// Resume</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">
            &lt;<ScrambleText text="Education" className="hover:text-primary transition-colors cursor-default" /> /&gt;
          </h2>
          <div className="w-20 h-1 bg-primary mt-4 rounded-full" />
        </motion.div>

        {/* Git Timeline */}
        <div className="relative pl-8 border-l-2 border-primary/30 space-y-12 mb-16">
          {education.map((edu, index) => (
            <motion.div
              key={edu.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-primary border-4 border-gray-700 dark:border-black" />

              {/* Card */}
              <div className="bg-[#1a1b26] rounded-xl border border-white/10 overflow-hidden hover:border-primary/30 transition-colors duration-300">
                {/* Card header */}
                <div className="flex items-center gap-3 px-5 py-3 bg-[#16161e] border-b border-white/5">
                  <i className="fa-solid fa-graduation-cap text-primary text-sm" />
                  <span className="text-xs text-gray-500 font-mono">education.json</span>
                  <span className="ml-auto text-xs text-primary font-mono">{edu.date}</span>
                </div>

                {/* Card body */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white">{edu.title}</h3>
                  <p className="text-primary font-mono text-sm mt-1">{edu.institution}</p>
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">{edu.desc}</p>

                  {/* Git-style commit hash */}
                  <div className="flex items-center gap-2 mt-4 text-xs text-gray-500 font-mono">
                    <i className="fa-solid fa-code-commit" />
                    <span>commit {Math.random().toString(16).slice(2, 9)}</span>
                    <span className="text-gray-600">•</span>
                    <span>{edu.date.split(' - ')[0]}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Download CV */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <a
            href="https://drive.google.com/file/d/1dL-l4PK_seuaTqJbPf3mQDaVDfNOY2bF/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-[#1a1b26] border border-primary/30 text-primary px-8 py-4 rounded-xl font-mono text-sm hover:bg-primary/10 hover:border-primary transition-all duration-300"
          >
            <i className="fa-solid fa-download group-hover:translate-y-[-2px] transition-transform" />
            <span>download --resume</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
