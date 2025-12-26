
import React from 'react';
import { ServiceCategory, Document, Language } from './types';
import type { CategoryId } from "@/types";

export type UIStrings = {
  title: string;
  subtitle: string;
  welcome: string;
  placeholder: string;
  language: string;
  sources: string;
  disclaimer: string;
  noInfo: string;
  admin: string;
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'id-services',
    name: { en: 'Identification', am: 'መታወቂያ' },
    description: { en: 'Passports, IDs, and Vital Events', am: 'ፓስፖርት፣ መታወቂያ እና አስፈላጊ ክስተቶች' },
    icon: '🆔',
  },
  {
    id: 'business-reg',
    name: { en: 'Business', am: 'ንግድ' },
    description: { en: 'Registration, Licensing, and Trade', am: 'ምዝገባ፣ ፍቃድ እና ንግድ' },
    icon: '💼',
  },
  {
    id: 'land-services',
    name: { en: 'Land & Housing', am: 'መሬት እና ቤት' },
    description: { en: 'Title deeds, Permits, and Transfers', am: 'የንብረት ማስረጃዎች፣ ፈቃዶች እና ማስተናገዶች' },
    icon: '🏠',
  },
  {
    id: 'tax-customs',
    name: { en: 'Tax & Customs', am: 'ታክስ እና ግብር' },
    description: { en: 'TIN, Returns, and Import/Export', am: 'የግብር መለያ፣ ተመላላሽ እና አምጣ/ላክ' },
    icon: '💰',
  },
  {
    id: 'transport',
    name: { en: 'Transport', am: 'ትራንስፖርት' },
    description: { en: 'Licensing, Plates, and Traffic', am: 'ፍቃዶች፣ ታሪኮች እና ትራፊክ' },
    icon: '🚗',
  },
];


export const MOCK_DOCUMENTS: Document[] = [
  {
    id: 'doc-1',
    title: {
      en: 'Passport Issuance Directive 2024',
      am: 'የፓስፖርት ማዘጋጃ ሕግ 2024',
    },
    category: {
      en: 'Identification',
      am: 'መታወቂያ',
    },
    lastUpdated: '2024-01-15',
    version: 'v2.1',
    content: {
      en: 'The 2024 Passport Issuance Directive outlines that all citizens must provide a valid birth certificate and national ID for new applications. Processing time is 30 working days for standard service and 5 working days for expedited service. The fee for a standard 32-page passport is 2000 ETB.',
      am: 'የ2024 የፓስፖርት ማዘጋጃ ሕግ ለሁሉም ዜጎች አዲስ ማመዝገቢያ ለማድረግ የተረጋገጠ የልደት ማረጋገጫ እና የብሔራዊ መታወቂያ ማቅረብ እንዳለባቸው ይገልጻል። የአገልግሎት ጊዜ ለደንበኛ አገልግሎት 30 የሥራ ቀናት ሲሆን፣ ከፍ ያለ አገልግሎት ለ5 የሥራ ቀናት ነው። የ32 ገጽ ፓስፖርት ክፍያ 2000 ብር ነው።'
    }
  },
  {
    id: 'doc-2',
    title: {
      en: 'Business Registration Guidebook',
      am: 'የንግድ ምዝገባ መመሪያ መጽሔት',
    },
    category: {
      en: 'Business',
      am: 'ንግድ',
    },
    lastUpdated: '2023-11-20',
    version: 'v1.0',
    content: {
      en: 'To register a new sole proprietorship in Ethiopia, entrepreneurs must first obtain a unique trade name clearance from the Ministry of Trade. Following clearance, the applicant must present a lease agreement, TIN certificate, and an investment permit if applicable.',
      am: 'በኢትዮጵያ አዲስ ነጠላ ንግድ ለማመዝገብ፣ ባለንግዶች መጀመሪያ ከንግድ ሚኒስቴር የተለየ የንግድ ስም ፍቃድ ማግኘት አለባቸው። ፍቃድ በተከተለ ደንበኛው የኪራይ ስምምነት፣ የቲን ማረጋገጫ እና የኢንቨስትመንት ፍቃድ ማቅረብ አለባቸው።'
    }
  },
  {
    id: 'doc-3',
    title: {
      en: 'Building Permit Regulation (Addis Ababa)',
      am: 'የህንፃ ፈቃድ ደንብ (አዲስ አበባ)',
    },
    category: {
      en: 'Land & Housing',
      am: 'መሬት እና ቤት',
    },
    lastUpdated: '2024-02-10',
    version: 'v3.4',
    content: {
      en: 'Construction permits in Addis Ababa require architectural drawings approved by the local sub-city office. Soil tests are mandatory for buildings exceeding 4 stories. Initial review takes 15 working days.',
      am: 'በአዲስ አበባ የህንፃ ፈቃድ ለማግኘት በአካባቢ ንዑስ ከተማ ቢሮ የተፈቀደ የሕንፃ ንድፍ ስዕሎች ያስፈልጋሉ። ለ4 የሚበልጡ ህንፃዎች የመሬት ፈተና አስከፊ ነው። የመጀመሪያ እይታ 15 የሥራ ቀናት ይወስዳል።'
    }
  }
];




export const UI_STRINGS: Record<Language, UIStrings> = {
  [Language.ENGLISH]: {
    title: 'Agelgay',
    subtitle: 'National Public Service AI',
    welcome: 'How can I help you with public services today?',
    placeholder: 'Ask about passports, taxes, or business registration...',
    language: 'Language',
    sources: 'Verified Sources',
    disclaimer: 'Information is grounded strictly in official government documents.',
    noInfo: 'I apologize, but I could not find verified information on this specific topic in the current official repository.',
    admin: 'Admin Console',
  },

  [Language.AMHARIC]: {
    title: 'አገልጋይ',
    subtitle: 'ብሔራዊ የሕዝብ አገልግሎት መረጃ ረዳት',
    welcome: 'ዛሬ በሕዝብ አገልግሎት ዙሪያ በምን ልርዳዎት?',
    placeholder: 'ስለ ፓስፖርት፣ ታክስ ወይም የንግድ ምዝገባ ይጠይቁ...',
    language: 'ቋንቋ',
    sources: 'የተረጋገጡ ምንጮች',
    disclaimer: 'መረጃው የተወሰደው በይፋዊ የመንግስት ሰነዶች ላይ ብቻ ተመስርቶ ነው።',
    noInfo: 'ይቅርታ፣ በዚህ ጉዳይ ላይ በይፋዊ ሰነዶች ውስጥ የተረጋገጠ መረጃ ማግኘት አልቻልኩም።',
    admin: 'የአስተዳዳሪ ክፍል',
  },

};

export type CategoryTranslation = {
  name: string;
  description: string;
  examples: string[];
};

export const CATEGORY_I18N: Record<
  CategoryId,
  Record<Language, CategoryTranslation>
> = {
  "id-services": {
    en: {
      name: "Identification",
      description: "Passports, IDs, and Vital Events",
      examples: [
        "How do I apply for a new passport?",
        "What documents are needed for an ID card?",
      ],
    },
    am: {
      name: "መታወቂያ",
      description: "ፓስፖርት፣ መታወቂያ እና የሕይወት መዝገቦች",
      examples: [
        "አዲስ ፓስፖርት እንዴት ልያዝ?",
        "ለመታወቂያ ምን ሰነዶች ያስፈልጋሉ?",
      ],
    },
  },

  "business-reg": {
    en: {
      name: "Business",
      description: "Registration, Licensing, and Trade",
      examples: [
        "What are the requirements for a business license?",
        "How do I register a sole proprietorship?",
      ],
    },
    am: {
      name: "ንግድ",
      description: "ምዝገባ፣ ፈቃድ እና ንግድ",
      examples: [
        "የንግድ ፈቃድ ለማግኘት ምን ያስፈልጋል?",
        "ነጠላ ንግድ እንዴት እመዝግባለሁ?",
      ],
    },
  },

  "land-services": {
    en: {
      name: "Land & Housing",
      description: "Title deeds, permits, and transfers",
      examples: [
        "How to get a building permit?",
        "What documents are needed for a title deed?",
      ],
    },
    am: {
      name: "መሬት እና ቤት",
      description: "የባለቤትነት ሰነዶች እና ፈቃዶች",
      examples: [
        "የህንፃ ፈቃድ እንዴት ማግኘት እችላለሁ?",
        "የባለቤትነት ሰነድ ለማግኘት ምን ያስፈልጋል?",
      ],
    },
  },

  "tax-customs": {
    en: {
      name: "Tax & Customs",
      description: "TIN, returns, and import/export",
      examples: [
        "How to file a TIN return?",
        "Steps for import/export registration?",
      ],
    },
    am: {
      name: "ግብር እና ጉምሩክ",
      description: "ቲን፣ መመለሻ እና ንግድ ግብይት",
      examples: [
        "የቲን መመለሻ እንዴት ይሞላ?",
        "የማስመጣት/ማስወጣት ምዝገባ እንዴት ይሆናል?",
      ],
    },
  },

  transport: {
    en: {
      name: "Transport",
      description: "Licensing, plates, and traffic",
      examples: [
        "How to renew my driving license?",
        "How to register a new vehicle?",
      ],
    },
    am: {
      name: "ትራንስፖርት",
      description: "ፈቃድ፣ ሰሌዳ እና ትራፊክ",
      examples: [
        "የመንጃ ፈቃዴን እንዴት እድሳለሁ?",
        "አዲስ ተሽከርካሪ እንዴት እመዝግባለሁ?",
      ],
    },
  },
};
