import { useState, useEffect } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show on desktop
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };

    const handleDown = () => setIsClicking(true);
    const handleUp = () => setIsClicking(false);

    const handleHoverStart = (e) => {
      if (e.target.closest('a, button, [data-cursor-hover]')) {
        setIsHovering(true);
      }
    };
    const handleHoverEnd = (e) => {
      if (e.target.closest('a, button, [data-cursor-hover]')) {
        setIsHovering(false);
      }
    };

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mousedown', handleDown);
    document.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseover', handleHoverStart);
    document.addEventListener('mouseout', handleHoverEnd);

    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mousedown', handleDown);
      document.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseover', handleHoverStart);
      document.removeEventListener('mouseout', handleHoverEnd);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      {/* Outer ring */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border transition-all duration-150 ease-out hidden md:block"
        style={{
          width: isHovering ? 48 : 32,
          height: isHovering ? 48 : 32,
          transform: `translate(${pos.x - (isHovering ? 24 : 16)}px, ${pos.y - (isHovering ? 24 : 16)}px)`,
          borderColor: isHovering ? 'rgba(255, 189, 57, 0.6)' : 'rgba(255, 255, 255, 0.2)',
          backgroundColor: isHovering ? 'rgba(255, 189, 57, 0.05)' : 'transparent',
        }}
      />
      {/* Inner dot */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-primary hidden md:block"
        style={{
          width: isClicking ? 6 : 4,
          height: isClicking ? 6 : 4,
          transform: `translate(${pos.x - (isClicking ? 3 : 2)}px, ${pos.y - (isClicking ? 3 : 2)}px)`,
          transition: 'width 0.15s, height 0.15s',
        }}
      />
    </>
  );
}
