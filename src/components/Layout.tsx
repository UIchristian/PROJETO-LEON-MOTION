import React, { useEffect, useState, useRef } from 'react';
import { AtmosphereCanvas } from './AtmosphereCanvas';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [flashlightPos, setFlashlightPos] = useState({ 
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0, 
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0 
  });
  const [hasMovedMouse, setHasMovedMouse] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const listener = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  // Track mouse coordinates
  useEffect(() => {
    if (reducedMotion) return;



    const handleMouseMove = (e: MouseEvent) => {
      setFlashlightPos({ x: e.clientX, y: e.clientY });
      if (!hasMovedMouse) {
        setHasMovedMouse(true);
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        setFlashlightPos({ x: touch.clientX, y: touch.clientY });
        if (!hasMovedMouse) {
          setHasMovedMouse(true);
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [reducedMotion, hasMovedMouse]);

  // Set CSS variables on document element for easy access inside other styles/components
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--flashlight-x', `${flashlightPos.x}px`);
    root.style.setProperty('--flashlight-y', `${flashlightPos.y}px`);
  }, [flashlightPos]);

  return (
    <div
      ref={containerRef}
      className={`relative min-h-screen bg-horror-bg text-gray-300 overflow-x-hidden selection:bg-horror-green selection:text-black font-sans ${
        !reducedMotion ? 'flashlight-enabled' : ''
      }`}
    >
      {/* Visual Ambient Layers */}
      <AtmosphereCanvas />
      
      {/* CRT Scanline Filter */}
      <div className="scanlines-overlay" aria-hidden="true" />
      
      {/* Soft Vignette Overlay */}
      <div className="vignette-overlay" aria-hidden="true" />



      {/* Main Content Scroll Wrapper */}
      <main className="relative z-20 w-full min-h-screen">
        {children}
      </main>
    </div>
  );
};
