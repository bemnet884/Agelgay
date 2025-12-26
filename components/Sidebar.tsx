import { CATEGORY_I18N, UI_STRINGS } from "@/constants";
import { Language, ServiceCategory, Document } from "@/types";

interface SidebarProps {
  language: Language;
  serviceCategories: ServiceCategory[];
  documents: Document[];
  selectedCategory: ServiceCategory | null;
  onSelectCategory: (cat: ServiceCategory) => void;
}

export default function Sidebar({
  language,
  serviceCategories,
  documents,
  selectedCategory,
  onSelectCategory
}: SidebarProps) {
  const strings = UI_STRINGS[language];

  return (
    <aside className="hidden lg:flex flex-col w-80 bg-slate-50 border-r border-slate-200 p-6 overflow-y-auto">

      {/* Service Portals */}
      <section className="mb-8">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
          {strings.language === "ቋንቋ" ? "የአገልግሎት ክፍሎች" : "Service Portals"}
        </h3>

        <div className="grid gap-2">
          {serviceCategories.map(cat => {
            const localized = CATEGORY_I18N[cat.id]?.[language];

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat)}
                className={`flex items-center gap-3 p-3 border rounded-xl text-left transition-all ${selectedCategory?.id === cat.id
                  ? "bg-emerald-100 border-emerald-400 shadow-sm"
                  : "bg-white border-slate-200 hover:border-emerald-300 hover:shadow-sm"
                  }`}
              >
                <span className="text-xl">{cat.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    {localized?.name ?? cat.name}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    {localized?.description ?? cat.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
          {language === Language.AMHARIC ? "የመንግስት ሰነዶች" : "Official Library"}
        </h3>

        <div className="space-y-3">
          {documents
            .filter(doc =>
              selectedCategory
                ? doc.category[language] === selectedCategory.name[language]
                : true
            )
            .map(doc => (
              <div key={doc.id} className="p-3 bg-emerald-50/50 rounded-lg border border-emerald-100">
                <p className={`text-[11px] font-bold text-emerald-700 line-clamp-1 ${language === Language.AMHARIC ? "ethiopic-font" : ""}`}>
                  {doc.title[language]}
                </p>
                <p className={`text-[10px] text-emerald-600 mt-1 uppercase ${language === Language.AMHARIC ? "ethiopic-font" : ""}`}>
                  {language === Language.AMHARIC ? `ተሻሽሏል ${doc.lastUpdated}` : `Revised ${doc.lastUpdated}`}
                </p>
              </div>
            ))}

        </div>
      </section>

    </aside>
  );
}
