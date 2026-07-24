import { useState, useRef, useEffect } from 'react';

const COMMANDS = {
  help: () => [
    'Available commands:',
    '  help       — Show this message',
    '  about      — About Ravi',
    '  skills     — Show tech stack',
    '  education  — Education info',
    '  projects   — List projects',
    '  contact    — Contact info',
    '  github     — Open GitHub',
    '  resume     — Download resume',
    '  clear      — Clear terminal',
    '  whoami     — Who is Ravi?',
    '  date       — Current date/time',
    '  echo       — Echo a message',
  ],
  about: () => [
    'Ravi Pratap — Full Stack Developer',
    'Currently at IIT Patna, pursuing B.Tech in Maths & Computing.',
    'Passionate about building clean, modern web interfaces.',
  ],
  skills: () => [
    'Languages:  C++, Python, JavaScript',
    'Frontend:   React, Tailwind CSS, HTML5, CSS3',
    'Backend:    Node.js, Express.js',
    'Databases:  MongoDB, MySQL',
    'Tools:      Git, GitHub, Vercel, Render',
  ],
  education: () => [
    '2022-2026  B.Tech Maths & Computing — IIT Patna',
    '2019-2021  Higher Secondary — Jawahar Navodaya Vidyalaya',
  ],
  projects: () => [
    '1. Cliply — Facebook Video Downloader (React, Node.js)',
    '2. WeatherFlow — Weather App (HTML, CSS, JS)',
    '3. QR Generator — QR Code Tool (HTML, CSS, JS)',
    '',
    'Type "github" to view more.',
  ],
  contact: () => [
    'Email:    ravipratap.gusknp2022@gmail.com',
    'Phone:    +91-9569502048',
    'LinkedIn: linkedin.com/in/iravipratap',
    'Twitter:  twitter.com/i_ravi_pratap',
  ],
  github: () => {
    window.open('https://github.com/baby-ghost1', '_blank');
    return ['Opening GitHub...'];
  },
  resume: () => {
    const link = document.createElement('a');
    link.href = '/Ravi_Pratap___Resume.pdf';
    link.download = 'Ravi_Pratap_Resume';
    link.click();
    return ['Downloading resume...'];
  },
  whoami: () => ['ravi@iitpatna — Full Stack Developer'],
  date: () => [new Date().toString()],
  clear: () => 'CLEAR',
  echo: (args) => [args.join(' ') || ''],
};

export default function InteractiveTerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [lines, setLines] = useState([
    { type: 'output', text: 'Welcome to Ravi\'s terminal!' },
    { type: 'output', text: 'Type "help" to see available commands.' },
    { type: 'output', text: '' },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleCommand = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const parts = trimmed.split(' ');
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    const newLines = [...lines, { type: 'input', text: trimmed }];

    if (cmd === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    const handler = COMMANDS[cmd];
    if (handler) {
      const output = handler(args);
      output.forEach((line) => newLines.push({ type: 'output', text: line }));
    } else {
      newLines.push({ type: 'error', text: `Command not found: ${cmd}. Type "help" for commands.` });
    }

    newLines.push({ type: 'output', text: '' });
    setLines(newLines);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const newIndex = historyIndex < history.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      }
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-xl bg-[#1a1b26] border border-white/10 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/30 transition-all shadow-lg md:hidden"
      >
        <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-terminal'} text-lg`} />
      </button>

      {/* Mobile: bottom sheet. Desktop: floating panel */}
      <div
        className={`fixed z-50 bg-[#1a1b26] border border-white/10 rounded-xl overflow-hidden shadow-2xl transition-all duration-300 ${
          isOpen
            ? 'bottom-0 left-0 right-0 md:bottom-8 md:right-8 md:left-auto md:w-[500px] md:rounded-xl max-h-[70vh] md:max-h-[450px]'
            : 'bottom-0 left-0 right-0 md:bottom-8 md:right-8 md:left-auto md:w-[500px] md:rounded-xl max-h-0 md:max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#16161e] border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
            </div>
            <span className="ml-2 text-xs text-gray-500 font-mono">terminal</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white transition-colors md:hidden">
            <i className="fa-solid fa-chevron-down" />
          </button>
        </div>

        {/* Body */}
        <div
          ref={scrollRef}
          className="p-4 font-mono text-xs overflow-y-auto max-h-[60vh] md:max-h-[350px]"
          onClick={() => inputRef.current?.focus()}
        >
          {lines.map((line, i) => (
            <div key={i} className={`py-0.5 whitespace-pre-wrap ${line.type === 'error' ? 'text-[#e06c75]' : line.type === 'input' ? 'text-white' : 'text-gray-400'}`}>
              {line.type === 'input' ? (
                <span>
                  <span className="text-[#27c93f]">ravi@portfolio</span>
                  <span className="text-gray-500">:</span>
                  <span className="text-[#61afef]">~</span>
                  <span className="text-gray-500">$ </span>
                  {line.text}
                </span>
              ) : (
                line.text
              )}
            </div>
          ))}

          {/* Input */}
          <form onSubmit={handleCommand} className="flex items-center py-0.5">
            <span className="text-[#27c93f]">ravi@portfolio</span>
            <span className="text-gray-500">:</span>
            <span className="text-[#61afef]">~</span>
            <span className="text-gray-500">$ </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent text-white outline-none font-mono text-xs caret-primary"
              autoFocus={isOpen}
              autoComplete="off"
              spellCheck="false"
            />
          </form>
        </div>
      </div>
    </>
  );
}
