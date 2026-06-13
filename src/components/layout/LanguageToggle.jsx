import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const LanguageToggle = ({ size = 'md', className = '', style = {} }) => {
  const { language, languages, setLanguage } = useLanguage();

  // Cycle to the next language in the list (EN → DE → EN).
  const handleToggle = () => {
    const index = languages.findIndex((l) => l.code === language);
    const next = languages[(index + 1) % languages.length];
    setLanguage(next.code);
  };

  const dimensions = size === 'sm' ? 'w-9 h-9 text-[10px]' : 'w-10 h-10 text-[11px]';

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`${dimensions} rounded-full flex items-center justify-center font-black tracking-wider transition-all duration-300 hover:scale-110 ${className}`}
      style={{
        background: 'var(--bg-card)',
        border: '1.5px solid var(--border-strong)',
        color: 'var(--accent)',
        ...style,
      }}
      aria-label={`Switch language (current: ${language})`}
      data-testid="language-toggle"
    >
      {language}
    </button>
  );
};

export default LanguageToggle;
