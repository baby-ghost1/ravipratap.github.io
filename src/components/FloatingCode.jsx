export default function FloatingCode() {
  const snippets = [
    'const x = () => {}',
    'import React from "react"',
    'git commit -m "feat"',
    'npm install',
    'export default App',
    'useEffect(() => {})',
    'SELECT * FROM db',
    'docker build .',
    '<div className="">',
    'async/await',
    'console.log()',
    'git push origin main',
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-[0.025]">
      {snippets.map((snippet, i) => (
        <div
          key={i}
          className="absolute text-primary font-mono text-xs whitespace-nowrap"
          style={{
            top: `${10 + (i * 7) % 80}%`,
            left: `${-20 + (i * 13) % 100}%`,
            animation: `floatCode ${20 + i * 3}s linear infinite`,
            animationDelay: `${i * -2}s`,
          }}
        >
          {snippet}
        </div>
      ))}
    </div>
  );
}
