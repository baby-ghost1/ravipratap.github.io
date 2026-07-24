import { useState, useRef, useEffect } from 'react';

export default function LazyImage({ src, alt = '', className = '', style = {}, children }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || !src) return;
    const img = new Image();
    img.onload = () => setIsLoaded(true);
    img.src = src;
  }, [isInView, src]);

  return (
    <div ref={ref} className={className} style={style}>
      {isInView && (
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat transition-opacity duration-500"
          style={{
            backgroundImage: isLoaded ? `url(${src})` : 'none',
            opacity: isLoaded ? 1 : 0,
          }}
        >
          {!isLoaded && (
            <div className="absolute inset-0 bg-white/5 animate-pulse" />
          )}
        </div>
      )}
      {children}
    </div>
  );
}
