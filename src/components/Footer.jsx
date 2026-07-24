import { useHeartParticles } from '../hooks/useHeartParticles';

export default function Footer() {
  const createParticles = useHeartParticles();

  return (
    <footer className="py-12 bg-gray-800 dark:bg-black border-t border-white/5 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-gray-400 text-sm">
          Copyright &copy;{new Date().getFullYear()} All rights reserved |{' '}
          <span className="font-semibold text-white dark:text-white mr-1">Made with</span>
          <i
            className="fa-solid fa-heart text-[#e63946] text-lg cursor-pointer inline-block animate-[heartbeat_1.6s_ease-in-out_infinite,glowPulse_3.5s_ease-in-out_infinite] hover:animate-[heartbeat_0.6s_ease-in-out_infinite,glowPulse_1.5s_ease-in-out_infinite] transition-all duration-200"
            style={{ filter: 'drop-shadow(0 0 6px rgba(230, 57, 70, 0.6))' }}
            onClick={createParticles}
          />
        </p>
      </div>
    </footer>
  );
}
