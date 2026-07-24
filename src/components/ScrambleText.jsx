import { useState, useEffect, useRef } from 'react';

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*';

export default function ScrambleText({ text, className = '' }) {
  const [displayText, setDisplayText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isHovering) {
      let iteration = 0;
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setDisplayText((prev) =>
          text
            .split('')
            .map((char, i) => {
              if (i < iteration) return text[i];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );
        iteration += 1 / 2;
        if (iteration >= text.length) {
          clearInterval(intervalRef.current);
          setDisplayText(text);
        }
      }, 30);
    } else {
      setDisplayText(text);
    }

    return () => clearInterval(intervalRef.current);
  }, [isHovering, text]);

  return (
    <span
      className={className}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {displayText}
    </span>
  );
}
