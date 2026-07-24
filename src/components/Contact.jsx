import { motion } from 'framer-motion';
import { useHeartParticles } from '../hooks/useHeartParticles';
import ScrambleText from './ScrambleText';

const contactInfo = [
  {
    icon: 'fa-solid fa-location-dot',
    label: 'location',
    value: 'Patna, India',
    href: null,
  },
  {
    icon: 'fa-solid fa-phone',
    label: 'phone',
    value: '+91-9569502048',
    href: 'tel://9569502048',
  },
  {
    icon: 'fa-solid fa-envelope',
    label: 'email',
    value: 'ravipratap.gusknp2022@gmail.com',
    href: 'mailto:ravipratap.gusknp2022@gmail.com',
  },
  {
    icon: 'fa-solid fa-file-lines',
    label: 'resume',
    value: 'Download CV',
    href: '/Ravi_Pratap___Resume.pdf',
    download: 'Ravi_Pratap_Resume',
  },
];

const socialLinks = [
  { icon: 'fa-brands fa-linkedin-in', href: 'https://www.linkedin.com/in/iravipratap', label: 'LinkedIn' },
  { icon: 'fa-brands fa-twitter', href: 'https://twitter.com/i_ravi_pratap', label: 'Twitter' },
  { icon: 'fa-brands fa-facebook-f', href: 'https://facebook.com/ravipratap', label: 'Facebook' },
  { icon: 'fa-brands fa-instagram', href: 'https://www.instagram.com/i.ravi.pratap', label: 'Instagram' },
];

export default function Contact() {
  const createParticles = useHeartParticles();

  return (
    <section id="contact-section" className="py-28 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-primary font-mono text-sm">// Contact</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">
            &lt;<ScrambleText text="GetInTouch" className="hover:text-primary transition-colors cursor-default" /> /&gt;
          </h2>
          <div className="w-20 h-1 bg-primary mt-4 rounded-full" />
        </motion.div>

        {/* Terminal-style contact */}
        <div className="bg-[#1a1b26] rounded-xl border border-white/10 overflow-hidden mb-12">
          <div className="flex items-center gap-2 px-4 py-3 bg-[#16161e] border-b border-white/5">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <span className="ml-2 text-xs text-gray-500 font-mono">contact.sh</span>
          </div>

          <div className="p-6 font-mono text-sm space-y-4">
            <div className="text-gray-500"># Get my contact info</div>

            {contactInfo.map((info, i) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className="flex items-center gap-3 group"
              >
                <span className="text-[#27c93f]">$</span>
                <span className="text-gray-400">echo</span>
                <span className="text-[#e06c75]">${'{'}info.{info.label}{'}'}</span>
                <span className="text-gray-600">→</span>
                {info.href ? (
                  <a
                    href={info.href}
                    download={info.download}
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-primary hover:underline"
                  >
                    {info.value}
                  </a>
                ) : (
                  <span className="text-white">{info.value}</span>
                )}
              </motion.div>
            ))}

            <div className="flex items-center gap-3">
              <span className="text-[#27c93f]">$</span>
              <span className="text-gray-400">echo</span>
              <span className="text-[#e06c75]">$QUESTION</span>
              <span className="text-gray-600">→</span>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSeSPJwE4ZD4lTg1uuWT8s12QVA5zwRymHmpLyEcIcrDtQJ3lw/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Ask a question →
              </a>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          <span className="text-primary font-mono text-sm mb-6">// Let's connect</span>

          <div className="flex flex-wrap justify-center gap-5 mb-10">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-5 py-3 bg-[#1a1b26] border border-white/10 rounded-lg hover:border-primary/40 hover:bg-primary/10 transition-all duration-300"
              >
                <i className={`${social.icon} text-lg text-gray-400 group-hover:text-primary transition-colors`} />
                <span className="text-sm text-gray-400 group-hover:text-white font-mono transition-colors">{social.label}</span>
              </a>
            ))}
          </div>

          {/* Gradient Line */}
          <div className="w-full max-w-md mb-8">
            <svg viewBox="0 0 400 6" className="w-full h-1.5" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffbd39" stopOpacity="0.1" />
                  <stop offset="30%" stopColor="#ffbd39" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#ffbd39" stopOpacity="1" />
                  <stop offset="70%" stopColor="#ffbd39" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#ffbd39" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              <rect x="0" y="2" width="400" height="2" rx="1" fill="url(#lineGrad)" />
            </svg>
          </div>

          {/* Footer Copyright */}
          <p className="text-gray-500 text-xs font-mono">
            {"/* "}&copy;{new Date().getFullYear()} Made with{" "}
            <i
              className="fa-solid fa-heart text-[#e63946] text-sm cursor-pointer inline-block animate-[heartbeat_1.6s_ease-in-out_infinite,glowPulse_3.5s_ease-in-out_infinite] hover:animate-[heartbeat_0.6s_ease-in-out_infinite,glowPulse_1.5s_ease-in-out_infinite] transition-all duration-200"
              style={{ filter: 'drop-shadow(0 0 6px rgba(230, 57, 70, 0.6))' }}
              onClick={createParticles}
            />{" */"}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
