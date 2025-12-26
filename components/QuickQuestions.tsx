import { CATEGORY_I18N } from "@/constants";
import { Language, ServiceCategory } from "@/types";

interface QuickQuestionsProps {
  setInput: (value: string) => void;
  selectedCategory: ServiceCategory | null;
  language: Language;
}

export default function QuickQuestions({
  setInput,
  selectedCategory,
  language,
}: QuickQuestionsProps) {
  if (!selectedCategory) return null;

  const categoryI18n = CATEGORY_I18N[selectedCategory.id];
  if (!categoryI18n) return null;

  // ✅ normalize language safely
  const langKey =
    language === Language.AMHARIC ? Language.AMHARIC : Language.ENGLISH;

  const localized =
    categoryI18n[langKey] ?? categoryI18n[Language.ENGLISH];

  const examples = localized?.examples ?? [];

  if (examples.length === 0) return null;

  return (
    <div className="mt-8 grid grid-cols-2 gap-3 w-full">
      {examples.map((question, idx) => (
        <button
          key={idx}
          onClick={() => setInput(question)}
          className="text-left p-3 text-xs bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition"
        >
          {question}
        </button>
      ))}
    </div>
  );
}
