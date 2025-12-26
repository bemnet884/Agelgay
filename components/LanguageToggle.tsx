
import React from 'react';
import { Language } from '../types';

interface LanguageToggleProps {
  current: Language;
  onChange: (lang: Language) => void;
}

const LanguageToggle: React.FC<LanguageToggleProps> = ({ current, onChange }) => {
  const options = [
    { label: 'English', value: Language.ENGLISH },
    { label: 'አማርኛ', value: Language.AMHARIC },
  ];

  return (
    <div className="flex bg-slate-100 p-1 rounded-lg">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${current === opt.value
            ? 'bg-white text-emerald-700 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
            }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageToggle;
