import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const handleScrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="relative w-full bg-[#030304] border-t border-horror-border py-12 px-4 md:px-8 z-20 text-left font-mono"
      aria-label="Footer"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        
        {/* Left Section: Disclaimer */}
        <div className="max-w-2xl">
          <span className="text-[10px] text-horror-red uppercase tracking-widest block mb-2 font-bold">
            {t.legalTitle}
          </span>
          <p className="text-[11px] text-gray-500 leading-relaxed uppercase">
            {t.legalText}
          </p>
        </div>

        {/* Right Section: Credits & Nav */}
        <div className="flex flex-col items-start md:items-end gap-3 text-right">
          <span className="text-[10px] text-gray-500 uppercase tracking-widest block">
            CLASSIFIED RECORD END
          </span>
          <p className="text-xs text-gray-400 uppercase">
            {t.creditText}
          </p>
          <button
            onClick={handleScrollToTop}
            className="text-xs text-horror-green hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-horror-green transition-colors uppercase pt-2 cursor-pointer"
            aria-label="Scroll back to the top of the dossier"
          >
            {t.returnTop}
          </button>
        </div>

      </div>
    </footer>
  );
};
