import React from "react";
import { Language } from "@/types";
import LanguageToggle from "./LanguageToggle";

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  strings: { title: string; subtitle: string; admin: string };
}

export default function Header({ language, setLanguage, strings }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="bg-emerald-600 p-2 rounded-lg">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
          </svg>
        </div>
        <div>
          <h1 className={`text-xl font-bold text-slate-800 ${language === Language.AMHARIC ? 'ethiopic-font' : ''}`}>
            {strings.title}
          </h1>
          <p className="text-xs text-slate-500 font-medium">{strings.subtitle}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <LanguageToggle current={language} onChange={setLanguage} />
        <button className="hidden md:flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
          {strings.admin}
        </button>
      </div>
    </header>
  );
}
