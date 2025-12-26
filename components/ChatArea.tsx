"use client"
import React, { useState } from "react";
import { Message, Language, ServiceCategory } from "@/types";
import ChatMessage from "./ChatMessage";
import QuickQuestions from "./QuickQuestions";

interface ChatAreaProps {
  scrollRef: React.RefObject<HTMLDivElement | null>;
  messages: Message[];
  isTyping: boolean;
  language: Language;
  strings: any;
  setInput: (value: string) => void;
  selectedCategory: ServiceCategory | null; // <-- add this
}
export default function ChatArea({ scrollRef, messages, isTyping, language, strings, setInput, selectedCategory }: ChatAreaProps) {

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
      {messages.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
            </svg>
          </div>
          <h2 className={`text-2xl font-bold text-slate-800 mb-2 ${language === "am" ? "ethiopic-font" : ""}`}>
            {strings.welcome}
          </h2>
          <p
            className={`text-slate-500 text-sm ${language === "am" ? "ethiopic-font" : ""
              }`}
          >
            {strings.subtitle}
          </p>


          <QuickQuestions
            setInput={setInput}
            selectedCategory={selectedCategory}
            language={language}
          />
        </div>
      ) : (
        messages.map(msg => <ChatMessage key={msg.id} message={msg} />)
      )}

      {isTyping && (
        <div className="flex justify-start mb-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex items-center gap-2">
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
            <span className="text-xs text-slate-400 font-medium italic">Consulting verified records...</span>
          </div>
        </div>
      )}
    </div>
  );
}
