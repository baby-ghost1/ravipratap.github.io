import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import ScrambleText from './ScrambleText';
import MagneticButton from './MagneticButton';

const navLinks = [
  { href: '#home-section', label: 'Home', icon: 'fa-solid fa-house' },
  { href: '#about-section', label: 'About', icon: 'fa-solid fa-user' },
  { href: '#resume-section', label: 'Resume', icon: 'fa-solid fa-file-lines' },
  { href: '#project-section', label: 'Projects', icon: 'fa-solid fa-folder-open' },
  { href: '#contact-section', label: 'Contact', icon: 'fa-solid fa-envelope' },
];

const socialLinks = [
  { icon: 'fa-brands fa-github', href: 'https://github.com/baby-ghost1', label: 'GitHub' },
  { icon: 'fa-brands fa-linkedin-in', href: 'https://www.linkedin.com/in/iravipratap', label: 'LinkedIn' },
  { icon: 'fa-brands fa-twitter', href: 'https://twitter.com/i_ravi_pratap', label: 'Twitter' },
];

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home-section');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Active section detection
      const sections = navLinks.map((l) => document.querySelector(l.href));
      let current = '#home-section';
      for (const section of sections) {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 150) {
            current = section.getAttribute('id')
              ? `#${section.getAttribute('id')}`
              : current;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/70 backdrop-blur-xl shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1110px] mx-auto px-4 flex items-center justify-between h-16">
          {/* Logo */}
          <MagneticButton>
            <a
              href="#home-section"
              onClick={(e) => handleNavClick(e, '#home-section')}
              className="text-white font-black text-2xl uppercase tracking-wider hover:text-primary transition-colors"
            >
              <ScrambleText text="Ravi." />
            </a>
          </MagneticButton>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                  activeSection === link.href
                    ? 'text-primary'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="relative z-10">{link.label}</span>
                {/* Active underline - always visible for current section */}
                <span
                  className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-primary rounded-full transition-all duration-300 ${
                    activeSection === link.href ? 'w-6 opacity-100' : 'w-0 opacity-0'
                  }`}
                />
              </motion.a>
            ))}
          </div>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Social Icons */}
            <div className="flex items-center gap-1 mr-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:text-white hover:bg-white/10 transition-all"
                  title={social.label}
                >
                  <i className={`${social.icon} text-sm`} />
                </a>
              ))}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-gray-400 hover:text-primary hover:border-primary/30 hover:bg-primary/10 transition-all"
            >
              <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'} text-sm`} />
            </button>

            {/* Resume CTA */}
            <MagneticButton>
              <a
                  href="/Ravi_Pratap___Resume.pdf"
                  download="Ravi_Pratap_Resume"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-primary text-black text-sm font-semibold rounded-lg hover:bg-primary/90 transition-all"
              >
                <i className="fa-solid fa-download text-xs" />
                Resume
              </a>
            </MagneticButton>
          </div>

          {/* Mobile Right */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:text-primary transition-colors"
            >
              <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'} text-sm`} />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <div className="relative w-5 h-4 flex flex-col justify-between">
                <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${isOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${isOpen ? 'opacity-0 scale-x-0' : ''}`} />
                <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${isOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
              </div>
            </button>
          </div>
        </div>

      </motion.nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-[#0a0a0f] border-l border-white/5 lg:hidden flex flex-col"
            >
              {/* Sidebar Header */}
              <div className="flex items-center justify-between px-6 h-16 border-b border-white/5">
                <span className="text-white font-black text-xl uppercase tracking-wider">Ravi.</span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <i className="fa-solid fa-xmark" />
                </button>
              </div>

              {/* Links */}
              <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      activeSection === link.href
                        ? 'text-primary bg-primary/10 border border-primary/20'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <i className={`${link.icon} text-base w-5 text-center`} />
                    {link.label}
                  </motion.a>
                ))}
              </div>

              {/* Sidebar Footer */}
              <div className="px-4 py-4 border-t border-white/5 space-y-3">
                {/* Social Row */}
                <div className="flex items-center justify-center gap-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 text-gray-400 hover:text-primary hover:bg-primary/10 transition-all"
                    >
                      <i className={`${social.icon} text-base`} />
                    </a>
                  ))}
                </div>
                {/* Resume */}
                <a
                href="/Ravi_Pratap___Resume.pdf"
                download="Ravi_Pratap_Resume"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-black text-sm font-semibold rounded-lg hover:bg-primary/90 transition-all"
                >
                  <i className="fa-solid fa-download text-xs" />
                  Download Resume
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
