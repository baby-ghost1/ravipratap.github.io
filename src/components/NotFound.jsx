import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-700 dark:bg-black flex items-center justify-center px-6 font-poppins">
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 text-center">
        <div className="bg-[#1a1b26] rounded-xl border border-white/10 overflow-hidden shadow-2xl max-w-lg mx-auto mb-8">
          <div className="flex items-center gap-2 px-4 py-3 bg-[#16161e] border-b border-white/5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            <span className="ml-3 text-xs text-gray-500 font-mono">error.log</span>
          </div>

          <div className="p-8 font-mono text-sm space-y-3">
            <div>
              <span className="text-[#e06c75]">Error:</span>
              <span className="text-gray-400"> Page not found (404)</span>
            </div>
            <div>
              <span className="text-gray-500">at</span>
              <span className="text-[#d19a66]"> navigate</span>
              <span className="text-gray-400"> (router.js:42)</span>
            </div>
            <div className="pt-2 border-t border-white/5">
              <div className="text-gray-500">// The page you're looking for doesn't exist</div>
              <div className="text-gray-500">// or has been moved to a new location.</div>
            </div>
          </div>
        </div>

        <h1 className="text-8xl font-extrabold text-white mb-4">404</h1>
        <p className="text-gray-400 mb-8">Page not found in this dimension.</p>

        <a
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-black rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors"
        >
          <i className="fa-solid fa-home" />
          cd ~/home
        </a>
      </div>
    </div>
  );
}
