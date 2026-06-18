import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  alpha: number;
  decay: number;
}

interface FogCluster {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export const AtmosphereCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [isIntersecting, setIsIntersecting] = useState(true);

  // Check prefers-reduced-motion on mount
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const listener = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  // Set up IntersectionObserver to pause when offscreen
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let isActive = true;

    // Handle resize
    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // 1. Setup Static Grain Offscreen Canvas for performance
    const grainCanvas = document.createElement('canvas');
    grainCanvas.width = 256;
    grainCanvas.height = 256;
    const grainCtx = grainCanvas.getContext('2d');
    if (grainCtx) {
      const grainImgData = grainCtx.createImageData(256, 256);
      const data = grainImgData.data;
      for (let i = 0; i < data.length; i += 4) {
        const val = Math.random() * 255;
        data[i] = val;     // R
        data[i + 1] = val; // G
        data[i + 2] = val; // B
        data[i + 3] = 12;  // Alpha (approx 4.7% opacity)
      }
      grainCtx.putImageData(grainImgData, 0, 0);
    }

    // 2. Setup Particles
    const particles: Particle[] = [];
    const maxParticles = 40;
    const createParticle = (initY = false): Particle => {
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);
      return {
        x: Math.random() * width,
        y: initY ? Math.random() * height : height + 10,
        size: Math.random() * 2 + 0.8,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: -(Math.random() * 0.6 + 0.3),
        alpha: Math.random() * 0.5 + 0.1,
        decay: Math.random() * 0.002 + 0.0005,
      };
    };

    // Pre-populate particles across the screen
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(true));
    }

    // 3. Setup Fog Clusters
    const fogClusters: FogCluster[] = [];
    const maxFog = 4;
    const createFogCluster = (initX = false): FogCluster => {
      const width = canvas.width / (window.devicePixelRatio || 1);
      const height = canvas.height / (window.devicePixelRatio || 1);
      return {
        x: initX ? Math.random() * width : -200,
        y: height - Math.random() * 150,
        vx: Math.random() * 0.15 + 0.05,
        vy: (Math.random() - 0.5) * 0.05,
        radius: Math.random() * 200 + 150,
        alpha: Math.random() * 0.08 + 0.02,
      };
    };

    // Pre-populate fog
    for (let i = 0; i < maxFog; i++) {
      fogClusters.push(createFogCluster(true));
    }

    // Animation loop
    const render = () => {
      if (!isActive) return;

      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);

      ctx.clearRect(0, 0, w, h);

      // Render static style if reduced motion is requested
      if (reducedMotion) {
        // Draw static grain pattern
        if (grainCanvas) {
          ctx.fillStyle = ctx.createPattern(grainCanvas, 'repeat') || '#000';
          ctx.fillRect(0, 0, w, h);
        }
        // Faint bottom vignette for atmosphere
        const gradient = ctx.createLinearGradient(0, h * 0.5, 0, h);
        gradient.addColorStop(0, 'rgba(3, 3, 4, 0)');
        gradient.addColorStop(1, 'rgba(3, 3, 4, 0.9)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
        return; // Pause movement
      }

      // Render moving Fog
      fogClusters.forEach((fog) => {
        fog.x += fog.vx;
        fog.y += fog.vy;

        // Wrap around boundaries
        if (fog.x - fog.radius > w) {
          fog.x = -fog.radius;
        }

        const grad = ctx.createRadialGradient(
          fog.x,
          fog.y,
          0,
          fog.x,
          fog.y,
          fog.radius
        );
        grad.addColorStop(0, `rgba(59, 95, 34, ${fog.alpha})`); // Greenish fog
        grad.addColorStop(0.5, `rgba(10, 10, 12, ${fog.alpha * 0.4})`);
        grad.addColorStop(1, 'rgba(3, 3, 4, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(fog.x, fog.y, fog.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Render & Update Particles (floating dust/ash)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;

        // Fade in/out depending on height
        if (p.y < 0 || p.x < 0 || p.x > w) {
          particles[i] = createParticle(false);
          continue;
        }

        ctx.fillStyle = `rgba(180, 200, 170, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw dynamic animated grain overlay
      if (grainCanvas) {
        ctx.save();
        // Shift pattern coordinates randomly to animate grain
        const dx = Math.floor(Math.random() * 256);
        const dy = Math.floor(Math.random() * 256);
        ctx.translate(dx, dy);
        ctx.fillStyle = ctx.createPattern(grainCanvas, 'repeat') || 'transparent';
        ctx.fillRect(-dx, -dy, w, h);
        ctx.restore();
      }

      // Double check page visibility and intersection status before queuing next frame
      if (isIntersecting && document.visibilityState === 'visible') {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    // Handle visibility changes
    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && isIntersecting) {
        // Resume loop
        animationFrameId = requestAnimationFrame(render);
      } else {
        cancelAnimationFrame(animationFrameId);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    // Initial render call
    if (isIntersecting) {
      animationFrameId = requestAnimationFrame(render);
    }

    return () => {
      isActive = false;
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [reducedMotion, isIntersecting]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-10 w-full h-full overflow-hidden"
    >
      <canvas ref={canvasRef} className="w-full h-full block opacity-70" />
    </div>
  );
};
