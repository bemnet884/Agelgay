
import React from 'react';
import { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex w-full mb-6 ${isAssistant ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl p-4 shadow-sm border ${isAssistant
        ? 'bg-white border-slate-200'
        : 'bg-emerald-600 border-emerald-700 text-white'
        }`}>
        <div className="flex items-center gap-2 mb-2">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${isAssistant ? 'bg-emerald-100 text-emerald-700' : 'bg-emerald-500 text-white'
            }`}>
            {isAssistant ? 'A' : 'U'}
          </div>
          <span className={`text-xs font-semibold uppercase tracking-wider ${isAssistant ? 'text-slate-500' : 'text-emerald-100'
            }`}>
            {isAssistant ? 'Agelgay AI' : 'You'}
          </span>
          <span className={`text-[10px] ml-auto ${isAssistant ? 'text-slate-400' : 'text-emerald-200'
            }`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

        <div className={`text-sm leading-relaxed whitespace-pre-wrap ${message.language === 'am' ? 'ethiopic-font' : ''
          }`}>
          {message.content}
        </div>

        {isAssistant && message.sources && message.sources.length > 0 && (
          <div className="mt-4 pt-3 border-t border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Verified Sources</p>
            <div className="flex flex-wrap gap-2">
              {message.sources.map((source, idx) => (
                <span key={idx} className="bg-slate-50 border border-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  {source}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
