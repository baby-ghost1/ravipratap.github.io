import { useState, useEffect, useCallback } from 'react';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { href: '#home-section', label: 'Home' },
  { href: '#about-section', label: 'About' },
  { href: '#resume-section', label: 'Resume' },
  { href: '#project-section', label: 'Projects' },
  { href: '#contact-section', label: 'Contact' },
];

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home-section');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 150);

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

  // Close menu on outside click
  const handleBackdropClick = useCallback(() => {
    if (isOpen) setIsOpen(false);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('click', handleBackdropClick);
      return () => document.removeEventListener('click', handleBackdropClick);
    }
  }, [isOpen, handleBackdropClick]);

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
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-gray-800/90 backdrop-blur-sm shadow-lg py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-[1110px] mx-auto px-4 flex items-center justify-between">
        <a
          href="#home-section"
          onClick={(e) => handleNavClick(e, '#home-section')}
          className="text-white font-black text-2xl uppercase tracking-wider hover:text-primary transition-colors"
        >
          Ravi.
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-sm font-normal relative group py-2 transition-colors duration-200 ${
                activeSection === link.href ? 'text-primary' : 'text-white hover:text-primary'
              }`}
            >
              <span className="relative">
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-primary transform transition-transform duration-300 ${
                    activeSection === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </span>
            </a>
          ))}
          <button
            onClick={toggleTheme}
            className="ml-3 px-3 py-1.5 border border-white/30 rounded-full text-white text-sm hover:bg-white hover:text-black transition-all duration-300"
          >
            <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`} />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white/50 text-sm uppercase tracking-widest flex items-center gap-2 hover:text-primary transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
        >
          <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'}`} />
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-gray-800/95 backdrop-blur-sm px-4 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-base transition-colors ${
                activeSection === link.href ? 'text-primary' : 'text-white hover:text-primary'
              }`}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={toggleTheme}
            className="self-start px-3 py-1.5 border border-white/30 rounded-full text-white text-sm hover:bg-white hover:text-black transition-all duration-300"
          >
            <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'}`} />
          </button>
        </div>
      </div>
    </nav>
  );
}
