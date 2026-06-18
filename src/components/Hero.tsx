import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../i18n/LanguageContext';
import type { Language } from '../i18n/translations';
import leonHero from '../assets/leon/leon-hero.png';

export const Hero: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const titleContainerRef = useRef<HTMLDivElement | null>(null);
  const imageContainerRef = useRef<HTMLDivElement | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tl = gsap.timeline();

    // Image emerges from the dark
    tl.fromTo(
      imageContainerRef.current,
      { opacity: 0, scale: 1.15, filter: 'blur(10px) brightness(0)' },
      { opacity: 1, scale: 1, filter: 'blur(0px) brightness(1)', duration: 3, ease: 'power3.out' }
    );

    // Staggered Brutalist Reveal
    tl.fromTo(
      titleContainerRef.current?.children || [],
      { opacity: 0, y: 100, rotateX: 45 },
      { opacity: 1, y: 0, rotateX: 0, duration: 1.5, stagger: 0.15, ease: 'expo.out' },
      '-=2'
    );

    tl.fromTo(
      detailsRef.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 1, ease: 'back.out(1.5)' },
      '-=1'
    );

    // Parallax effect on mouse move
    const handleMouseParallax = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const { innerWidth, innerHeight } = window;
      const xPos = (e.clientX / innerWidth - 0.5) * 30;
      const yPos = (e.clientY / innerHeight - 0.5) * 30;

      gsap.to(imageContainerRef.current, {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: 'power2.out',
      });
      
      gsap.to(titleContainerRef.current, {
        x: -xPos * 0.4,
        y: -yPos * 0.4,
        duration: 1.5,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseParallax);

    // Occasional subtle glitch/flicker
    const flickerTimer = setInterval(() => {
      if (Math.random() > 0.7 && imageContainerRef.current) {
        gsap.to(imageContainerRef.current, {
          opacity: 0.7,
          scale: 1.02,
          filter: 'brightness(1.2) grayscale(0.5)',
          duration: 0.08,
          yoyo: true,
          repeat: 3,
          ease: 'power1.inOut',
          onComplete: () => {
            gsap.set(imageContainerRef.current, { filter: 'brightness(1) grayscale(0.2)' });
          }
        });
      }
    }, 9000);

    return () => {
      window.removeEventListener('mousemove', handleMouseParallax);
      clearInterval(flickerTimer);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-horror-bg"
      aria-label="Hero Section"
      style={{ perspective: '1000px' }}
    >
      <div className="film-grain" />
      
      {/* Absolute Header (Top Level Z) */}
      <div className="absolute top-0 left-0 w-full z-40 px-4 md:px-8 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs font-mono uppercase tracking-widest text-gray-500">
        <div className="flex flex-wrap gap-x-6 gap-y-2 mix-blend-difference text-gray-300">
          <span>[ {t.fileStatus} ]</span>
          <span>[ {t.department} ]</span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <span className="mix-blend-difference text-gray-300">{t.classifiedTitle}</span>
          
          <div className="flex gap-2 items-center text-gray-400 border border-horror-border/80 px-2 py-0.5 bg-horror-card/80 backdrop-blur-sm pointer-events-auto">
            <span className="text-[10px] text-gray-600">[ LANG:</span>
            {(['en', 'pt', 'es'] as Language[]).map((lang, idx) => (
              <React.Fragment key={lang}>
                {idx > 0 && <span className="text-gray-700">|</span>}
                <button
                  onClick={() => setLanguage(lang)}
                  className={`text-[10px] transition-colors cursor-pointer uppercase ${
                    language === lang
                      ? 'text-horror-green font-bold focus:outline-none'
                      : 'hover:text-white focus:outline-none'
                  }`}
                  aria-label={`Switch language to ${lang.toUpperCase()}`}
                >
                  {lang}
                </button>
              </React.Fragment>
            ))}
            <span className="text-[10px] text-gray-600">]</span>
          </div>
        </div>
      </div>

      {/* BACKGROUND LAYER: Image */}
      <div 
        ref={imageContainerRef}
        className="absolute inset-[-5%] w-[110%] h-[110%] flex justify-center items-center z-10 opacity-0 transform-gpu"
      >
        <img
          src={leonHero}
          alt="Leon S. Kennedy"
          className="w-full h-full object-cover object-center filter grayscale-[0.2] brightness-90 saturate-[1.1]"
        />
        {/* Scrim overlays to blend image into the dark bg */}
        <div className="absolute inset-0 bg-gradient-to-t from-horror-bg via-horror-bg/50 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-horror-bg/80 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* FOREGROUND LAYER: Massive Typographic Brutalism */}
      <div className="absolute inset-0 z-20 flex justify-center items-center pointer-events-none px-4">
        <div ref={titleContainerRef} className="flex flex-col items-center justify-center w-full transform-gpu" style={{ perspective: '1000px' }}>
          <h1 className="font-display text-[18vw] md:text-[14vw] leading-[0.8] text-white font-black tracking-tighter uppercase text-center w-full flex flex-col drop-shadow-2xl opacity-90">
            <span className="block transform-gpu will-change-transform">LEON S.</span>
            <span className="block transform-gpu will-change-transform text-transparent" style={{ WebkitTextStroke: '2px rgba(255,255,255,0.8)' }}>KENNEDY</span>
          </h1>
        </div>
      </div>

      {/* BOTTOM INFO LAYER */}
      <div className="absolute bottom-0 left-0 w-full z-40 p-4 md:p-8 flex flex-col md:flex-row justify-between items-end gap-8 pointer-events-none">
        <div ref={detailsRef} className="w-full md:max-w-sm space-y-2 border border-horror-border/40 bg-horror-card/80 backdrop-blur-md p-4 font-mono text-xs shadow-2xl pointer-events-auto">
          <div className="inline-block px-2 py-1 bg-horror-red/20 text-horror-red font-mono text-[10px] uppercase tracking-widest mb-4 animate-pulse-slow">
            {t.dossierId}
          </div>
          <div className="flex justify-between border-b border-horror-border/40 pb-1">
            <span className="text-gray-500">{t.originLabel}</span>
            <span className="text-gray-300 font-medium">{t.originValue}</span>
          </div>
          <div className="flex justify-between border-b border-horror-border/40 pb-1">
            <span className="text-gray-500">{t.statusLabel}</span>
            <span className="text-horror-green font-semibold">{t.statusValue}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">{t.clearanceLabel}</span>
            <span className="text-horror-red font-semibold">{t.clearanceValue}</span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex flex-col items-center justify-center gap-2">
          <span className="font-mono text-[10px] tracking-widest text-gray-500 uppercase mix-blend-difference">
            {t.descentText}
          </span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-horror-green via-horror-green/30 to-transparent animate-pulse-slow" />
        </div>
      </div>
    </section>
  );
};
