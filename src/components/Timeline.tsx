import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../i18n/LanguageContext';

import leonRe2 from '../assets/leon/leon-re2.jpg';
import leonRe4 from '../assets/leon/leon-re4.jpg';
import leonRe6 from '../assets/leon/leon-re6.png';
import leonCg from '../assets/leon/leon-cg.jpg';
import leonRequiem from '../assets/leon/leon-requiem.jpg';

gsap.registerPlugin(ScrollTrigger);

interface TimelineItem {
  id: string;
  year: string;
  game: string;
  location: string;
  status: string;
  synopsis: string;
  image?: string;
  hasImage: boolean;
}

export const Timeline: React.FC = () => {
  const { t } = useLanguage();
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  const timelineData: TimelineItem[] = [
    {
      id: 're2',
      year: '1998',
      game: 'Resident Evil 2',
      location: 'Raccoon City, USA',
      status: 'ROOKIE DEBUT',
      synopsis: t.re2Synopsis,
      image: leonRe2,
      hasImage: true,
    },
    {
      id: 're4',
      year: '2005',
      game: 'Resident Evil 4',
      location: 'Valdelobos, Spain',
      status: 'SPECIAL DIVISION AGENT',
      synopsis: t.re4Synopsis,
      image: leonRe4,
      hasImage: true,
    },
    {
      id: 're6',
      year: '2012',
      game: 'Resident Evil 6',
      location: 'Tall Oaks (USA) / Lanshiang (China)',
      status: 'DSO STRATEGIC ASSET',
      synopsis: t.re6Synopsis,
      image: leonRe6,
      hasImage: true,
    },
    {
      id: 'expanded',
      year: '2008 - 2021',
      game: 'CG Canon Outbreaks',
      location: 'Global Deployments',
      status: 'COVERT DEPLOYMENTS',
      synopsis: t.cgSynopsis,
      image: leonCg,
      hasImage: true,
    },
    {
      id: 'requiem',
      year: '2026',
      game: 'Resident Evil Requiem / RE9',
      location: 'Undisclosed Outbreak Zone',
      status: 'GRIZZLED VETERAN',
      synopsis: t.requiemSynopsis,
      image: leonRequiem,
      hasImage: true,
    },
  ];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Timeline line growth animation
    const progressTrigger = gsap.fromTo(
      progressBarRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 30%',
          end: 'bottom 80%',
          scrub: true,
        },
      }
    );

    // Animating individual timeline blocks and their light sweeps
    const activeScrollTriggers: ScrollTrigger[] = [];

    blockRefs.current.forEach((block) => {
      if (!block) return;

      const card = block.querySelector('.timeline-card');
      const image = block.querySelector('.timeline-image-wrapper');
      const sweep = block.querySelector('.sweep-light');

      // Entry animation for cards
      const cardAnim = gsap.fromTo(
        [card, image],
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
      if (cardAnim.scrollTrigger) activeScrollTriggers.push(cardAnim.scrollTrigger);

      // Flashlight sweep scanline trigger
      if (sweep) {
        const sweepAnim = gsap.fromTo(
          sweep,
          { xPercent: -100, opacity: 0 },
          {
            xPercent: 120,
            opacity: 1,
            duration: 1.2,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: block,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          }
        );
        if (sweepAnim.scrollTrigger) activeScrollTriggers.push(sweepAnim.scrollTrigger);
      }
    });

    return () => {
      // Safely kill animations and triggers
      progressTrigger.scrollTrigger?.kill();
      progressTrigger.kill();
      activeScrollTriggers.forEach((trigger) => trigger.kill());
    };
  }, []);

  const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--local-x', `${x}px`);
    e.currentTarget.style.setProperty('--local-y', `${y}px`);
  };

  return (
    <section
      ref={timelineRef}
      id="timeline"
      className="relative w-full px-4 md:px-8 py-24 bg-horror-bg border-b border-horror-border/30 overflow-hidden"
      aria-label="History Timeline"
    >
      <div className="max-w-7xl mx-auto relative">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="font-mono text-xs text-horror-green uppercase tracking-widest font-semibold block mb-2">
            {t.timelineSection}
          </span>
          <h2 className="font-display text-4xl md:text-6xl text-white font-extrabold tracking-tight uppercase">
            {t.timelineTitle}
          </h2>
          <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mt-2">
            {t.timelineSubtitle}
          </p>
        </div>

        {/* Vertical Progress Line (Desktop Center, Mobile Left) */}
        <div className="absolute left-4 md:left-1/2 top-36 bottom-10 w-[2px] bg-horror-border/30 -translate-x-1/2 z-10" aria-hidden="true">
          <div
            ref={progressBarRef}
            className="w-full h-full bg-gradient-to-b from-horror-green via-horror-red to-horror-green origin-top scale-y-0"
          />
        </div>

        {/* Timeline Blocks */}
        <div className="space-y-24 md:space-y-36 relative z-20">
          {timelineData.map((item, index) => {
            const isEven = index % 2 === 0;
            const refIndex = index;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  blockRefs.current[refIndex] = el;
                }}
                className={`flex flex-col md:flex-row items-stretch w-full relative ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Left/Right Content Block wrapper */}
                <div className="w-full md:w-1/2 flex items-center justify-center px-4 md:px-12 pb-8 md:pb-0">
                  <div className="timeline-card w-full p-6 border border-horror-border bg-horror-card/50 relative overflow-hidden scanline text-left group hover:border-horror-green/40 transition-colors duration-300">
                    
                    {/* Corner accents on card hover */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-transparent group-hover:border-horror-green transition-colors duration-300" />
                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-transparent group-hover:border-horror-green transition-colors duration-300" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-transparent group-hover:border-horror-green transition-colors duration-300" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-transparent group-hover:border-horror-green transition-colors duration-300" />

                    {/* Sweep Light Gradient */}
                    <div
                      className="sweep-light absolute inset-0 bg-gradient-to-r from-transparent via-horror-green/15 to-transparent pointer-events-none opacity-0 z-30"
                      style={{ transform: 'skewX(-20deg)' }}
                      aria-hidden="true"
                    />

                    {/* Timeline Dot Attachment */}
                    <div
                      className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-horror-bg border-2 ${
                        isEven ? 'border-horror-green -left-2' : 'border-horror-red -right-2'
                      } rotate-45 z-30`}
                      aria-hidden="true"
                    />

                    {/* Header Case File Stamp */}
                    <div className="flex justify-between items-center border-b border-horror-border pb-3 mb-4 font-mono text-xs">
                      <span className="text-horror-green font-bold tracking-wider">[ {t.caseLabel}: {item.id.toUpperCase()} ]</span>
                      <span className="text-gray-500">{item.status}</span>
                    </div>

                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="font-display text-4xl md:text-5xl font-black text-white leading-none">
                        {item.year}
                      </span>
                      <h3 className="font-display text-lg md:text-xl font-bold uppercase text-gray-200 tracking-wide">
                        {item.game}
                      </h3>
                    </div>

                    <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-4">
                      Location: {item.location}
                    </div>

                    <p className="text-sm text-gray-400 font-sans leading-relaxed">
                      {item.synopsis}
                    </p>
                  </div>
                </div>

                {/* Left/Right Image Block wrapper */}
                <div className="w-full md:w-1/2 flex items-center justify-center px-4 md:px-12">
                  {item.hasImage ? (
                    <div
                      onMouseMove={handleImageMouseMove}
                      className="timeline-image-wrapper relative w-full h-[220px] md:h-[280px] lg:h-[320px] border border-horror-border/80 bg-horror-card overflow-hidden group cursor-crosshair"
                      style={{
                        '--local-x': '50%',
                        '--local-y': '50%',
                      } as React.CSSProperties}
                    >
                      {/* Base Image: Bright and visible by default */}
                      <img
                        src={item.image}
                        alt={`${item.game} timeline visualization - scene representing ${item.location}`}
                        loading="lazy"
                        className="w-full h-full object-cover select-none filter grayscale-0 brightness-95 transition-all duration-300"
                        style={{ aspectRatio: '16/9' }}
                      />

                      {/* Spotlight Overlay Image: Fully Lit & Colored (Revealed by cursor position) */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-30"
                        style={{
                          maskImage: `radial-gradient(circle 120px at var(--local-x) var(--local-y), black 20%, transparent 100%)`,
                          WebkitMaskImage: `radial-gradient(circle 120px at var(--local-x) var(--local-y), black 20%, transparent 100%)`,
                        }}
                      >
                        <img
                          src={item.image}
                          alt=""
                          className="w-full h-full object-cover select-none filter grayscale-0 brightness-[1.1]"
                          style={{ aspectRatio: '16/9' }}
                        />
                      </div>
                      
                      {/* Contrast protecting Scrim gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-horror-bg via-transparent to-transparent opacity-65 pointer-events-none z-20" />
                      
                      {/* Classified Stamp Details overlay */}
                      <div className="absolute bottom-3 right-3 font-mono text-[9px] text-gray-500 bg-horror-bg/70 border border-horror-border/60 px-2 py-0.5 uppercase tracking-widest z-30">
                        TIMELINE RECORD // {item.year}
                      </div>
                    </div>
                  ) : (
                    // Text-only placeholder for smaller entries
                    <div className="timeline-image-wrapper w-full h-full border border-dashed border-horror-border/50 bg-horror-card/10 flex flex-col justify-center items-center p-8 text-center font-mono">
                      <span className="text-horror-red-dark text-4xl mb-4 font-display">●</span>
                      <span className="text-xs text-gray-500 uppercase tracking-widest">
                        {t.audioArchive}
                      </span>
                      <span className="text-[10px] text-gray-600 uppercase mt-2">
                        {t.noImage}
                      </span>
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
