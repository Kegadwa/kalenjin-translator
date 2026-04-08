import { useState, useCallback } from "react";
import { CATEGORIES, DIALECTS, type Dialect } from "@/data/dictionary";
import { getPhrasebookEntries } from "@/lib/translate";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface PhrasebookPageProps {
  dialect: Dialect;
  onDialectChange: (dialect: Dialect) => void;
  onPhraseClick: (english: string) => void;
}

const categoryColors: Record<string, { bg: string; accent: string; badge: string }> = {
  greetings: { bg: "from-amber-50 to-orange-50", accent: "bg-amber-500", badge: "bg-amber-100 text-amber-800" },
  family:    { bg: "from-rose-50 to-pink-50",   accent: "bg-rose-500",   badge: "bg-rose-100 text-rose-800" },
  numbers:   { bg: "from-violet-50 to-purple-50", accent: "bg-violet-500", badge: "bg-violet-100 text-violet-800" },
  food:      { bg: "from-lime-50 to-green-50",  accent: "bg-lime-600",   badge: "bg-lime-100 text-lime-800" },
  travel:    { bg: "from-sky-50 to-blue-50",    accent: "bg-sky-500",    badge: "bg-sky-100 text-sky-800" },
  nature:    { bg: "from-emerald-50 to-teal-50",accent: "bg-emerald-500",badge: "bg-emerald-100 text-emerald-800" },
  colors:    { bg: "from-fuchsia-50 to-pink-50",accent: "bg-fuchsia-500",badge: "bg-fuchsia-100 text-fuchsia-800" },
  verbs:     { bg: "from-orange-50 to-red-50",  accent: "bg-orange-500", badge: "bg-orange-100 text-orange-800" },
  body:      { bg: "from-cyan-50 to-sky-50",    accent: "bg-cyan-500",   badge: "bg-cyan-100 text-cyan-800" },
  phrases:   { bg: "from-indigo-50 to-blue-50", accent: "bg-indigo-500", badge: "bg-indigo-100 text-indigo-800" },
};

export const PhrasebookPage = ({ dialect, onDialectChange, onPhraseClick }: PhrasebookPageProps) => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const allPhrases = CATEGORIES.map((cat) => ({
    ...cat,
    phrases: getPhrasebookEntries(cat.value, dialect),
    colors: categoryColors[cat.value] ?? { bg: "from-gray-50 to-slate-50", accent: "bg-gray-500", badge: "bg-gray-100 text-gray-800" },
  }));

  const filtered = activeCategory
    ? allPhrases.filter((c) => c.value === activeCategory)
    : allPhrases;

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory(null)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 ${
              activeCategory === null
                ? "bg-primary text-primary-foreground shadow"
                : "bg-muted text-muted-foreground hover:bg-muted/70"
            }`}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value === activeCategory ? null : cat.value)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 ${
                activeCategory === cat.value
                  ? "bg-primary text-primary-foreground shadow"
                  : "bg-muted text-muted-foreground hover:bg-muted/70"
              }`}
            >
              <span>{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dialect selector */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-medium text-muted-foreground">Dialect:</span>
          <Select value={dialect} onValueChange={(v) => onDialectChange(v as Dialect)}>
            <SelectTrigger className="h-8 w-36 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DIALECTS.map((d) => (
                <SelectItem key={d.value} value={d.value} className="text-xs">
                  {d.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
        {filtered.map((cat) => (
          <div
            key={cat.value}
            className={`group relative rounded-2xl bg-gradient-to-br ${cat.colors.bg} border border-white/80 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden`}
          >
            {/* Accent strip */}
            <div className={`h-1 w-full ${cat.colors.accent} rounded-t-2xl`} />

            <div className="p-4">
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl leading-none">{cat.emoji}</span>
                  <h3 className="font-semibold text-sm text-foreground">{cat.label}</h3>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${cat.colors.badge}`}>
                  {cat.phrases.length}
                </span>
              </div>

              {/* Phrase list */}
              <div className="space-y-0.5">
                {cat.phrases.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => onPhraseClick(p.english)}
                    className="w-full flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition-all duration-150 hover:bg-white/70 active:scale-[0.98] group/row"
                  >
                    <span className="text-sm text-foreground truncate max-w-[45%] capitalize">
                      {p.english}
                    </span>
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="h-px w-4 bg-current opacity-20 shrink-0" />
                      <span className="text-xs font-medium text-muted-foreground truncate italic max-w-[120px]">
                        {p.kalenjin}
                      </span>
                      <span className="opacity-0 group-hover/row:opacity-100 transition-opacity text-[10px] text-primary shrink-0">
                        ↗
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Hint */}
      <p className="text-center text-xs text-muted-foreground pb-2">
        Tap any phrase to translate it instantly
      </p>
    </div>
  );
};

export default PhrasebookPage;
