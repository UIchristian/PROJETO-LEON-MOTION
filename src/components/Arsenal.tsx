import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface ArsenalItem {
  id: string;
  name: string;
  type: string;
  statLabel: string;
  statValue: string;
  description: string;
  specs: { label: string; value: string }[];
  svgIcon: React.ReactNode;
}

export const Arsenal: React.FC = () => {
  const { t } = useLanguage();

  const arsenalItems: ArsenalItem[] = [
    {
      id: 'handgun',
      name: t.matildaName,
      type: 'WEAPONRY // CLASS-I',
      statLabel: t.firepowerLabel,
      statValue: 'MODERATE-HIGH',
      description: t.matildaDesc,
      specs: [
        { label: 'AMMO TYPE', value: t.matildaAmmo },
        { label: 'CAPACITY', value: t.matildaCap },
        { label: 'RECOIL', value: t.matildaRecoil },
      ],
      svgIcon: (
        <svg viewBox="0 0 100 60" className="w-full h-24 stroke-current fill-none stroke-[1.5] text-horror-red opacity-80" aria-hidden="true">
          <path d="M 25 15 L 75 15 L 75 22 L 72 25 L 35 25 Z" />
          <path d="M 33 25 L 38 48 L 46 48 L 42 25 Z" />
          <path d="M 46 25 Q 52 35 48 40 L 42 40" />
          <path d="M 33 18 L 30 18 L 30 22 L 33 22" />
          <rect x="75" y="17" width="8" height="4" />
          <line x1="25" y1="20" x2="33" y2="20" />
          <line x1="45" y1="15" x2="45" y2="25" />
          <line x1="60" y1="15" x2="60" y2="25" />
        </svg>
      ),
    },
    {
      id: 'knife',
      name: t.knifeName,
      type: 'UTILITY // TACTICAL',
      statLabel: t.durabilityLabel,
      statValue: 'STAGGERED DEPLETION',
      description: t.knifeDesc,
      specs: [
        { label: 'MATERIAL', value: t.knifeMaterial },
        { label: 'BLADE LENGTH', value: t.knifeLength },
        { label: 'DAMAGE', value: t.knifeDamage },
      ],
      svgIcon: (
        <svg viewBox="0 0 100 60" className="w-full h-24 stroke-current fill-none stroke-[1.5] text-horror-green opacity-80" aria-hidden="true">
          <path d="M 15 30 L 65 30 L 80 20 L 70 34 L 15 34 Z" />
          <rect x="5" y="29" width="10" height="7" rx="1" />
          <line x1="15" y1="27" x2="15" y2="37" />
          <line x1="8" y1="29" x2="8" y2="36" />
          <path d="M 25 30 L 27 28 L 29 30 L 31 28 L 33 30 L 35 28 L 37 30" />
        </svg>
      ),
    },
    {
      id: 'flashlight',
      name: t.flashlightName,
      type: 'SURVIVAL // VISION',
      statLabel: t.illuminationLabel,
      statValue: 'HIGH-OUTPUT BEAM',
      description: t.flashlightDesc,
      specs: [
        { label: 'POWER SOURCE', value: t.flashlightSource },
        { label: 'BEAM LUMENS', value: t.flashlightLumens },
        { label: 'RANGE', value: t.flashlightRange },
      ],
      svgIcon: (
        <svg viewBox="0 0 100 60" className="w-full h-24 stroke-current fill-none stroke-[1.5] text-gray-400 opacity-80" aria-hidden="true">
          <rect x="25" y="24" width="40" height="12" rx="1" />
          <path d="M 65 22 L 75 16 L 75 44 L 65 38 Z" />
          <rect x="20" y="27" width="5" height="6" />
          <line x1="78" y1="24" x2="92" y2="16" strokeDasharray="3,3" />
          <line x1="78" y1="30" x2="95" y2="30" strokeDasharray="3,3" />
          <line x1="78" y1="36" x2="92" y2="44" strokeDasharray="3,3" />
        </svg>
      ),
    },
    {
      id: 'herbs',
      name: t.herbName,
      type: 'MEDICAL // BOTANICAL',
      statLabel: t.recoveryLabel,
      statValue: 'PARTIAL VITAL RESTORE',
      description: t.herbDesc,
      specs: [
        { label: 'FORMULATION', value: t.herbFormulation },
        { label: 'ANTIDOTE', value: t.herbAntidote },
        { label: 'POTENCY', value: t.herbPotency },
      ],
      svgIcon: (
        <svg viewBox="0 0 100 60" className="w-full h-24 stroke-current fill-none stroke-[1.5] text-horror-green opacity-80" aria-hidden="true">
          <path d="M 50 50 C 50 25 35 30 25 25 C 35 38 45 42 50 50 Z" />
          <path d="M 50 50 C 50 20 65 25 75 20 C 65 33 55 42 50 50 Z" />
          <path d="M 50 50 C 50 15 50 10 50 10 C 45 20 45 35 50 50 Z" />
          <path d="M 40 50 L 60 50 L 58 56 L 42 56 Z" />
          <line x1="38" y1="50" x2="62" y2="50" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="arsenal"
      className="relative w-full px-4 md:px-8 py-24 bg-horror-card/10 border-b border-horror-border/30 overflow-hidden"
      aria-label="Tactical Arsenal"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-left mb-16 border-l-2 border-horror-green pl-4">
          <span className="font-mono text-xs text-horror-green uppercase tracking-widest block mb-1">
            {t.arsenalSection}
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-white font-extrabold tracking-tight uppercase">
            {t.arsenalTitle}
          </h2>
          <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block mt-1">
            {t.inventorySubtitle}
          </span>
        </div>

        {/* Arsenal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {arsenalItems.map((item) => (
            <div
              key={item.id}
              tabIndex={0}
              className="group relative flex flex-col justify-between p-6 border border-horror-border bg-horror-card/30 hover:border-horror-green/70 focus-visible:border-horror-green focus-visible:outline-none transition-all duration-300 overflow-hidden cursor-pointer scanline"
              aria-label={`Equipment card for ${item.name}`}
            >
              {/* Corner accent decorations */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-horror-border group-hover:border-horror-green group-focus-visible:border-horror-green" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-horror-border group-hover:border-horror-green group-focus-visible:border-horror-green" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-horror-border group-hover:border-horror-green group-focus-visible:border-horror-green" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-horror-border group-hover:border-horror-green group-focus-visible:border-horror-green" />

              {/* Item Graphic Slot */}
              <div className="flex justify-center items-center py-4 bg-horror-bg/50 border border-horror-border/50 mb-6 group-hover:bg-horror-bg/80 transition-colors duration-300">
                {item.svgIcon}
              </div>

              {/* Item Info */}
              <div className="text-left">
                <span className="font-mono text-[9px] text-gray-500 uppercase tracking-wider block mb-1">
                  {item.type}
                </span>
                <h3 className="font-display text-xl font-bold uppercase text-white group-hover:text-horror-green transition-colors duration-200">
                  {item.name}
                </h3>
                
                <div className="flex items-center gap-2 font-mono text-[10px] mt-2 mb-3">
                  <span className="text-gray-500">{item.statLabel}</span>
                  <span className="text-horror-red font-semibold tracking-wider group-hover:text-horror-green transition-colors duration-200">
                    {item.statValue}
                  </span>
                </div>

                <p className="text-xs text-gray-400 font-sans leading-relaxed min-h-[60px]">
                  {item.description}
                </p>
              </div>

              {/* Monospace Specs Readout Table */}
              <div className="border-t border-horror-border/60 mt-4 pt-4 space-y-1 text-[9px] font-mono text-left opacity-60 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                {item.specs.map((spec, sIdx) => (
                  <div key={sIdx} className="flex justify-between">
                    <span className="text-gray-500">{spec.label}:</span>
                    <span className="text-gray-300 font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
