import { useCallback } from 'react';

export function useHeartParticles() {
  const createParticles = useCallback((e) => {
    const heart = e.currentTarget;
    const rect = heart.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('span');
      particle.className = 'heart-particle';

      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * 40 + 20;

      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
      particle.style.setProperty('--y', `${Math.sin(angle) * distance}px`);

      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 800);
    }

    heart.classList.remove('jump');
    void heart.offsetWidth;
    heart.classList.add('jump');
  }, []);

  return createParticles;
}
