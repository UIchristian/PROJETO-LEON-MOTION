import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../i18n/LanguageContext';
import type { Language } from '../i18n/translations';
import leonHero from '../assets/leon/leon-hero.png';

export const Hero: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const titleRef = useRef<HTMLDivElement | null>(null);
  const imageContainerRef = useRef<HTMLDivElement | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Check user preference for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Slow, dread-paced reveals by default, with rare dry flickers for tension
    const tl = gsap.timeline();

    tl.fromTo(
      imageContainerRef.current,
      { opacity: 0, scale: 1.05 },
      { opacity: 1, scale: 1, duration: 2.2, ease: 'power2.out' }
    );

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out' },
      '-=1.2'
    );

    tl.fromTo(
      detailsRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: 'power1.inOut' },
      '-=0.5'
    );

    // Subtle ambient flicker effect for tension
    const flickerTimer = setInterval(() => {
      if (Math.random() > 0.7) {
        gsap.fromTo(
          imageContainerRef.current,
          { filter: 'brightness(0.5) contrast(1.2) grayscale(0.8)' },
          {
            filter: 'brightness(1) contrast(1) grayscale(0.2)',
            duration: 0.15,
            yoyo: true,
            repeat: 1,
            ease: 'rough({ strength: 2, points: 5, template: linear, taper: none, randomize: true, clamp: true })',
          }
        );
      }
    }, 12000);

    return () => clearInterval(flickerTimer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--local-x', `${x}px`);
    e.currentTarget.style.setProperty('--local-y', `${y}px`);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between items-center px-4 md:px-8 py-12 overflow-hidden border-b border-horror-border/30"
      aria-label="Hero Section"
    >
      {/* Dossier Header Classification Labels & Lang Switcher */}
      <div className="w-full max-w-7xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs font-mono uppercase tracking-widest text-gray-500 border-b border-horror-border/40 pb-4">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <span>[ {t.fileStatus} ]</span>
          <span>[ {t.department} ]</span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <span>{t.classifiedTitle}</span>
          
          {/* Language Selector Selector */}
          <div className="flex gap-2 items-center text-gray-400 border border-horror-border/80 px-2 py-0.5 bg-horror-card/40">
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

      {/* Hero Content Grid */}
      <div className="w-full max-w-7xl flex-grow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-12 md:py-16">
        {/* Left Column: Dossier Metadata and Identity */}
        <div className="lg:col-span-5 flex flex-col items-start text-left z-30">
          <div className="inline-block px-2 py-1 bg-horror-red/10 border border-horror-red/40 text-horror-red font-mono text-xs uppercase tracking-widest mb-6 animate-pulse-slow">
            {t.dossierId}
          </div>

          <div ref={titleRef} className="space-y-1">
            <span className="block font-mono text-xs text-horror-green tracking-wider uppercase font-semibold">
              {t.subjectName}
            </span>
            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-white font-extrabold tracking-tight leading-none">
              LEON S.<br />
              <span className="text-gray-100">KENNEDY</span>
            </h1>
          </div>

          <p className="mt-6 text-base md:text-lg text-gray-400 font-sans max-w-md leading-relaxed">
            {t.tagline}
          </p>

          {/* Dossier Monospace Table Info */}
          <div ref={detailsRef} className="mt-8 w-full max-w-sm space-y-2 border border-horror-border/60 bg-horror-card/50 p-4 font-mono text-xs">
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
        </div>

        {/* Right Column: Centerpiece Image */}
        <div className="lg:col-span-7 relative flex justify-center items-center h-[400px] md:h-[550px] lg:h-[650px] w-full z-20">
          {/* Classified Stamp */}
          <div className="absolute top-4 right-10 z-30 pointer-events-none select-none">
            <div className="dossier-stamp px-4 py-2 text-sm md:text-base font-bold border-4 rounded">
              {t.stampText}
            </div>
          </div>

          {/* Image Container with Local Flashlight Spotlight */}
          <div
            ref={imageContainerRef}
            onMouseMove={handleMouseMove}
            className="relative w-full h-full border border-horror-border/80 overflow-hidden bg-horror-card scanline group cursor-crosshair"
            style={{
              ['--local-x' as any]: '50%',
              ['--local-y' as any]: '50%',
            }}
          >
            {/* Base Image: Bright and visible by default */}
            <img
              src={leonHero}
              alt="Leon S. Kennedy in action holding a weapon with orange fire reflecting behind him"
              loading="eager"
              className="w-full h-full object-cover select-none filter grayscale-0 brightness-95 transition-all duration-300"
              style={{ aspectRatio: '16/9' }}
            />

            {/* Spotlight Overlay Image: Fully Lit & Colored (Revealed by cursor position) */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-30"
              style={{
                maskImage: `radial-gradient(circle 140px at var(--local-x) var(--local-y), black 20%, transparent 100%)`,
                WebkitMaskImage: `radial-gradient(circle 140px at var(--local-x) var(--local-y), black 20%, transparent 100%)`,
              }}
            >
              <img
                src={leonHero}
                alt=""
                className="w-full h-full object-cover select-none filter grayscale-0 brightness-[1.15]"
                style={{ aspectRatio: '16/9' }}
              />
            </div>

            {/* Dark Scrim Overlap protection */}
            <div className="absolute inset-0 bg-gradient-to-t from-horror-bg via-transparent to-transparent opacity-80 pointer-events-none z-20" />
            <div className="absolute inset-0 bg-gradient-to-r from-horror-bg/85 via-transparent to-transparent lg:block hidden pointer-events-none z-20" />
            
            {/* Ambient vignette frame */}
            <div className="absolute inset-0 border-[12px] border-horror-bg pointer-events-none z-30" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="w-full flex flex-col items-center justify-center gap-2 z-30 mt-6">
        <span className="font-mono text-[10px] tracking-widest text-gray-500 uppercase">
          {t.descentText}
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-horror-green via-horror-green/30 to-transparent animate-pulse-slow" />
      </div>
    </section>
  );
};
