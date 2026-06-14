import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export const Dossier: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="dossier"
      className="relative w-full min-h-screen flex items-center justify-center px-4 md:px-8 py-20 bg-gradient-to-b from-horror-bg to-horror-card/20 border-b border-horror-border/30"
      aria-label="Profile Dossier"
    >
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        {/* Left Column: Visual Tactical Readout / Classified Folder cover */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 md:p-8 border border-horror-border/80 bg-horror-card/40 relative overflow-hidden scanline">
          {/* Accent corner brackets */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-horror-green" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-horror-green" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-horror-green" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-horror-green" />

          {/* Top Dossier Title */}
          <div className="flex justify-between items-start border-b border-horror-border/60 pb-4 font-mono">
            <div>
              <p className="text-[10px] text-gray-500 uppercase">Document Archive</p>
              <h2 className="text-xl font-bold tracking-tight text-white uppercase mt-1">
                {t.dossierTitle}
              </h2>
            </div>
            <div className="dossier-stamp px-2 py-0.5 text-xs font-bold border-2 rounded">
              {t.restricted}
            </div>
          </div>

          {/* Barcode Graphic */}
          <div className="my-10 flex flex-col items-center justify-center font-mono">
            <div className="w-48 h-12 bg-gradient-to-r from-transparent via-gray-400 to-transparent relative opacity-30">
              <div className="absolute inset-0 flex gap-[2px]">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-full bg-white"
                    style={{
                      width: `${(i % 3) + 1}px`,
                      opacity: (i * 7) % 5 === 0 ? 0 : 0.8,
                    }}
                  />
                ))}
              </div>
            </div>
            <span className="text-[9px] text-gray-500 tracking-[0.4em] uppercase mt-2">
              *LSK-1998-2026-ACTIVE*
            </span>
          </div>

          {/* Detailed Status Metadata */}
          <div className="space-y-4 font-mono text-xs text-left">
            <div>
              <span className="text-gray-500 block">{t.roleLabel}</span>
              <span className="text-gray-300 font-semibold tracking-wider uppercase">
                {t.roleValue}
              </span>
            </div>
            <div>
              <span className="text-gray-500 block">{t.trainingLabel}</span>
              <span className="text-gray-300 font-semibold tracking-wider uppercase">
                {t.trainingValue}
              </span>
            </div>
            <div>
              <span className="text-gray-500 block">{t.specLabel}</span>
              <span className="text-gray-300 font-semibold tracking-wider uppercase">
                {t.specValue}
              </span>
            </div>
            <div>
              <span className="text-gray-500 block">{t.threatLabel}</span>
              <span className="text-horror-red font-bold tracking-wider uppercase">
                {t.threatValue}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Case Summary and Chronological Outbreak Record */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <span className="font-mono text-xs text-horror-green uppercase tracking-widest font-semibold block mb-2">
            {t.timelineSection}
          </span>
          <h3 className="font-display text-4xl md:text-5xl text-white font-extrabold tracking-tight mb-6 uppercase">
            {t.dossierHeadline}
          </h3>
          
          <div className="space-y-6 text-gray-400 font-sans leading-relaxed text-base">
            <p>{t.dossierP1}</p>
            <p>{t.dossierP2}</p>
            <p>{t.dossierP3}</p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8 font-mono text-xs">
            <div className="p-3 border border-horror-border/50 bg-horror-card/20">
              <span className="text-gray-500 block uppercase">{t.statSuccessLabel}</span>
              <span className="text-white text-lg font-bold">{t.statSuccessValue}</span>
            </div>
            <div className="p-3 border border-horror-border/50 bg-horror-card/20">
              <span className="text-gray-500 block uppercase">{t.statExperienceLabel}</span>
              <span className="text-white text-lg font-bold">{t.statExperienceValue}</span>
            </div>
            <div className="p-3 border border-horror-border/50 bg-horror-card/20 col-span-2 md:col-span-1">
              <span className="text-gray-500 block uppercase">{t.statStatusLabel}</span>
              <span className="text-horror-green text-lg font-bold">{t.statStatusValue}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
