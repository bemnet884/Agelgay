"use client";

import React, { useState, useRef, useEffect } from "react";
import { Language, Message, ServiceCategory } from "@/types";
import { UI_STRINGS, SERVICE_CATEGORIES, MOCK_DOCUMENTS } from "@/constants";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import ChatArea from "@/components/ChatArea";
import ChatInput from "@/components/ChatInput";

export default function AppClient() {
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
      language,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // simulate AI typing
    setTimeout(() => setIsTyping(false), 1000);
  };

  const strings = UI_STRINGS[language] || UI_STRINGS[Language.ENGLISH];

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <Header language={language} setLanguage={setLanguage} strings={strings} />

      <main className="flex-1 flex overflow-hidden">
        <Sidebar
          serviceCategories={SERVICE_CATEGORIES}
          documents={MOCK_DOCUMENTS.filter(doc =>
            selectedCategory
              ? doc.category[language] === selectedCategory.name[language] // <- compare the language key
              : true
          )}
          language={language}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <section className="flex-1 flex flex-col bg-white overflow-hidden relative">
          <ChatArea
            scrollRef={scrollRef}
            messages={messages}
            isTyping={isTyping}
            language={language}
            strings={strings}
            setInput={setInput}
            selectedCategory={selectedCategory} // <-- pass it here
          />


          <ChatInput
            input={input}
            setInput={setInput}
            handleSend={handleSend}
            language={language}
            strings={strings}
          />
        </section>
      </main>
    </div>
  );
}
