import { useState, useEffect, useRef } from 'react';

export function useTypingAnimation(texts, typingSpeed = 200) {
  const [displayText, setDisplayText] = useState('');
  const indexRef = useRef(0);
  const charRef = useRef(0);
  const isDeletingRef = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const currentText = texts[indexRef.current];

      if (!isDeletingRef.current) {
        setDisplayText(currentText.substring(0, charRef.current + 1));
        charRef.current++;

        if (charRef.current === currentText.length) {
          setTimeout(() => {
            isDeletingRef.current = true;
          }, 1500);
        }
      } else {
        setDisplayText(currentText.substring(0, charRef.current - 1));
        charRef.current--;

        if (charRef.current === 0) {
          isDeletingRef.current = false;
          indexRef.current = (indexRef.current + 1) % texts.length;
        }
      }
    }, typingSpeed);

    return () => clearInterval(interval);
  }, [texts, typingSpeed]);

  return displayText;
}
