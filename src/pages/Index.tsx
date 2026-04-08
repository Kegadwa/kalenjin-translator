import { useState, useMemo, useCallback } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeftRight, Copy, Trash2, Search, Check } from "lucide-react";
import { translate, searchDictionary } from "@/lib/translate";
import { DIALECTS, type Dialect } from "@/data/dictionary";
import PhrasebookPage from "@/components/PhrasebookPage";

const ChevronPattern = () => (
  <svg className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="chevron" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
        <polyline points="0,20 20,0 40,20" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <polyline points="0,40 20,20 40,40" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#chevron)" />
  </svg>
);

const Index = () => {
  const [activeTab, setActiveTab] = useState("translator");
  const [dialect, setDialect] = useState<Dialect>("nandi");
  const [direction, setDirection] = useState<"eng-to-kal" | "kal-to-eng">("eng-to-kal");
  const [input, setInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [swapping, setSwapping] = useState(false);

  const output = useMemo(() => translate(input, direction, dialect), [input, direction, dialect]);
  const searchResults = useMemo(() => searchDictionary(searchQuery, dialect), [searchQuery, dialect]);

  const handleSwap = useCallback(() => {
    setSwapping(true);
    setTimeout(() => setSwapping(false), 400);
    setDirection((d) => (d === "eng-to-kal" ? "kal-to-eng" : "eng-to-kal"));
    setInput("");
  }, []);

  const handleCopy = useCallback(async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [output]);

  const handlePhraseClick = useCallback((english: string) => {
    setDirection("eng-to-kal");
    setInput(english);
    setActiveTab("translator");
  }, []);

  const sourceLabel = direction === "eng-to-kal" ? "🇬🇧 English" : "☀️ Kalenjin";
  const targetLabel = direction === "eng-to-kal" ? "☀️ Kalenjin" : "🇬🇧 English";

  return (
    <div className="min-h-screen flex flex-col bg-background overflow-hidden">
      {/* Header */}
      <header className="relative overflow-hidden bg-primary text-primary-foreground shrink-0">
        <ChevronPattern />
        <div className="relative z-10 mx-auto max-w-5xl px-4 py-8 text-center">
          <h1 className="font-serif text-4xl font-bold tracking-tight md:text-5xl" style={{ fontFamily: "Georgia, serif" }}>
            Kalenjin Translator
          </h1>
          <div className="mx-auto mt-2 h-1 w-24 rounded-full bg-secondary" />
          <p className="mt-3 text-sm italic opacity-80 md:text-base">
            Preserving the language of the Rift Valley
          </p>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
            <TabsList className="bg-primary-foreground/10 border-none">
              <TabsTrigger value="translator" className="data-[state=active]:bg-primary-foreground data-[state=active]:text-primary text-primary-foreground/80">
                Translator
              </TabsTrigger>
              <TabsTrigger value="phrasebook" className="data-[state=active]:bg-primary-foreground data-[state=active]:text-primary text-primary-foreground/80">
                Phrasebook
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-8 overflow-hidden">
        {activeTab === "translator" ? (
          <div className="space-y-8">
            {/* Dialect selector */}
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-muted-foreground">Dialect:</span>
              <Select value={dialect} onValueChange={(v) => setDialect(v as Dialect)}>
                <SelectTrigger className="w-44">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DIALECTS.map((d) => (
                    <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Translation panels */}
            <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
              {/* Source */}
              <Card className="flex-1 w-full shadow-md border-none">
                <CardContent className="p-5">
                  <label className="mb-2 block text-sm font-semibold">{sourceLabel}</label>
                  <Textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={direction === "eng-to-kal" ? "Type English text…" : "Type Kalenjin text…"}
                    className="min-h-[140px] resize-none border-muted bg-background text-base"
                    maxLength={500}
                  />
                  <p className="mt-1 text-right text-xs text-muted-foreground">{input.length}/500</p>
                </CardContent>
              </Card>

              {/* Swap */}
              <button
                onClick={handleSwap}
                className="mt-2 md:mt-16 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-lg transition-transform duration-300 hover:scale-110"
                style={{ transform: swapping ? "rotate(180deg)" : "rotate(0deg)" }}
                aria-label="Swap languages"
              >
                <ArrowLeftRight className="h-5 w-5" />
              </button>

              {/* Target */}
              <Card className="flex-1 w-full shadow-md border-none bg-muted">
                <CardContent className="p-5">
                  <label className="mb-2 block text-sm font-semibold">{targetLabel}</label>
                  <div className="min-h-[140px] rounded-md bg-background/50 p-3 text-base leading-relaxed whitespace-pre-wrap">
                    {output || <span className="text-muted-foreground italic">Translation appears here…</span>}
                  </div>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm" variant="outline" onClick={handleCopy} disabled={!output}>
                      {copied ? <><Check className="h-4 w-4" /> Copied!</> : <><Copy className="h-4 w-4" /> Copy</>}
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setInput("")} disabled={!input}>
                      <Trash2 className="h-4 w-4" /> Clear
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Dictionary search */}
            <div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dictionary…"
                  className="pl-10"
                />
              </div>
              {searchResults.length > 0 && (
                <Card className="mt-3 border-none shadow-md overflow-hidden">
                  <div className="grid grid-cols-2 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    <span>English</span>
                    <span>Kalenjin ({DIALECTS.find((d) => d.value === dialect)?.label})</span>
                  </div>
                  <div className="divide-y divide-border">
                    {searchResults.map((r, i) => (
                      <div key={i} className="grid grid-cols-2 px-4 py-2 text-sm hover:bg-muted/50 transition-colors">
                        <span>{r.english}</span>
                        <span className="font-medium">{r.kalenjin}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          </div>
        ) : (
          <PhrasebookPage
            dialect={dialect}
            onDialectChange={setDialect}
            onPhraseClick={handlePhraseClick}
          />
        )}
      </main>
    </div>
  );
};

export default Index;
