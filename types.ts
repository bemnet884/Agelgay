export enum Language {
  ENGLISH = "en",
  AMHARIC = "am",
}

export interface MultilingualField {
  en: string;
  am: string;
}

export interface Document {
  id: string;
  title: MultilingualField;
  category: MultilingualField;
  lastUpdated: string;
  version: string;
  content: MultilingualField;
  sourceUrl?: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  sources?: string[];
  language: Language;
}

export type CategoryId =
  | "id-services"
  | "business-reg"
  | "land-services"
  | "tax-customs"
  | "transport";

export interface ServiceCategory {
  id: CategoryId;
  name: MultilingualField; // <-- change from string to multilingual
  description: MultilingualField;
  icon: string;
}

export interface ChatSession {
  id: string;
  messages: Message[];
  language: Language;
}
