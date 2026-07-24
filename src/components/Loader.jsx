import { useState, useEffect } from 'react';

const codeLines = [
  'import React from "react";',
  'const app = () => {',
  '  return <Portfolio />',
  '};',
  'export default app;',
  'npm run build',
  'git commit -m "init"',
  'docker build -t portfolio .',
  'console.log("Hello World");',
  'function init() {',
  '  return fetch("/api");',
  '}',
  'const state = useState();',
  'useEffect(() => {}, []);',
  'SELECT * FROM users;',
  'git push origin main',
  'yarn install',
  'webpack.config.js',
  'export default App;',
  '<div className="App">',
];

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visibleLines, setVisibleLines] = useState([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let lineIndex = 0;
    const lineInterval = setInterval(() => {
      if (lineIndex < codeLines.length) {
        setVisibleLines((prev) => [...prev.slice(-8), codeLines[lineIndex]]);
        lineIndex++;
      }
    }, 120);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(lineInterval);
          setDone(true);
          setTimeout(() => onComplete(), 400);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    return () => {
      clearInterval(lineInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#0d1117] flex flex-col items-center justify-center transition-opacity duration-500 ${
        done ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Matrix-like code rain effect */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-[#27c93f] font-mono text-xs whitespace-nowrap animate-[codeRain_4s_linear_infinite]"
            style={{
              left: `${i * 5}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          >
            {Array.from({ length: 30 })
              .map(() => String.fromCharCode(33 + Math.floor(Math.random() * 94)))
              .join('\n')}
          </div>
        ))}
      </div>

      {/* Main loader content */}
      <div className="relative z-10 text-center">
        {/* Terminal window */}
        <div className="bg-[#1a1b26] rounded-xl border border-white/10 overflow-hidden shadow-2xl w-80 mx-auto mb-8">
          <div className="flex items-center gap-2 px-3 py-2 bg-[#16161e] border-b border-white/5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            <span className="ml-2 text-[10px] text-gray-500 font-mono">loading...</span>
          </div>
          <div className="p-4 h-36 overflow-hidden font-mono text-[11px]">
            {visibleLines.map((line, i) => (
              <div key={i} className="text-[#27c93f] opacity-70 py-0.5">
                <span className="text-[#56b6c2]">$</span> {line}
              </div>
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-64 mx-auto">
          <div className="flex justify-between text-xs font-mono text-gray-500 mb-2">
            <span>compiling...</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-[#e63946] rounded-full transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
