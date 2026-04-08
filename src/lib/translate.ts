import { dictionary, getKalenjinWord, type Dialect, type DictionaryEntry } from "@/data/dictionary";
import { getUserEntries } from "@/data/userDictionary";

interface LookupMaps {
  engToKal: Map<string, string>;
  kalToEng: Map<string, string>;
}

function buildMaps(dialect: Dialect, userRevision: number): LookupMaps {
  // suppress unused-variable lint; used as cache-bust key
  void userRevision;

  const engToKal = new Map<string, string>();
  const kalToEng = new Map<string, string>();

  // --- base dictionary (with synonyms) ---
  for (const entry of dictionary) {
    const kal = getKalenjinWord(entry, dialect).toLowerCase();
    const eng = entry.english.toLowerCase();
    engToKal.set(eng, kal);
    kalToEng.set(kal, eng);
    // Index synonyms
    for (const syn of entry.synonyms ?? []) {
      engToKal.set(syn.toLowerCase(), kal);
    }
  }

  // --- user-contributed entries (dialect-specific, override base) ---
  for (const entry of getUserEntries()) {
    if (entry.dialect !== dialect) continue;
    const eng = entry.english.toLowerCase();
    const kal = entry.kalenjin.toLowerCase();
    engToKal.set(eng, kal);
    kalToEng.set(kal, eng);
  }

  return { engToKal, kalToEng };
}

// Cache: keyed by dialect + revision so contributed words bust the cache
const mapsCache = new Map<string, LookupMaps>();

function getMaps(dialect: Dialect, revision: number): LookupMaps {
  const key = `${dialect}-${revision}`;
  if (!mapsCache.has(key)) {
    mapsCache.set(key, buildMaps(dialect, revision));
  }
  return mapsCache.get(key)!;
}

/**
 * Try to match multi-word phrases first (greedy), then single words.
 */
function translateText(input: string, lookup: Map<string, string>): string {
  if (!input.trim()) return "";

  const words = input.toLowerCase().split(/\s+/);
  const result: string[] = [];
  let i = 0;

  while (i < words.length) {
    let matched = false;
    // Try longest phrase first (up to 6 words)
    for (let len = Math.min(6, words.length - i); len > 1; len--) {
      const phrase = words.slice(i, i + len).join(" ");
      if (lookup.has(phrase)) {
        result.push(lookup.get(phrase)!);
        i += len;
        matched = true;
        break;
      }
    }
    if (!matched) {
      const word = words[i];
      result.push(lookup.get(word) ?? `[${word}]`);
      i++;
    }
  }

  return result.join(" ");
}

/** revision = integer that increments whenever user dictionary changes */
export function translate(
  input: string,
  direction: "eng-to-kal" | "kal-to-eng",
  dialect: Dialect,
  revision = 0,
): string {
  const { engToKal, kalToEng } = getMaps(dialect, revision);
  return translateText(input, direction === "eng-to-kal" ? engToKal : kalToEng);
}

export function searchDictionary(
  query: string,
  dialect: Dialect,
  revision = 0,
): { english: string; kalenjin: string }[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();

  const baseResults = dictionary
    .filter((e) => {
      const kal = getKalenjinWord(e, dialect).toLowerCase();
      return (
        e.english.toLowerCase().includes(q) ||
        kal.includes(q) ||
        (e.synonyms ?? []).some((s) => s.toLowerCase().includes(q))
      );
    })
    .map((e) => ({ english: e.english, kalenjin: getKalenjinWord(e, dialect) }));

  const userResults = getUserEntries()
    .filter((e) => e.dialect === dialect)
    .filter((e) => e.english.toLowerCase().includes(q) || e.kalenjin.toLowerCase().includes(q))
    .map((e) => ({ english: e.english, kalenjin: e.kalenjin }));

  // Merge, user results first (they override)
  const seen = new Set<string>();
  const merged: { english: string; kalenjin: string }[] = [];
  for (const r of [...userResults, ...baseResults]) {
    if (!seen.has(r.english.toLowerCase())) {
      seen.add(r.english.toLowerCase());
      merged.push(r);
    }
  }

  return merged.slice(0, 50);
}

export function getPhrasebookEntries(
  category: string,
  dialect: Dialect,
  revision = 0,
): { english: string; kalenjin: string }[] {
  void revision;
  const baseEntries = dictionary
    .filter((e) => e.category === category)
    .map((e) => ({ english: e.english, kalenjin: getKalenjinWord(e, dialect) }));

  const userEntries = getUserEntries()
    .filter((e) => e.dialect === dialect && e.category === category)
    .map((e) => ({ english: e.english, kalenjin: e.kalenjin }));

  // user entries appear at top
  const seen = new Set<string>();
  const merged: { english: string; kalenjin: string }[] = [];
  for (const r of [...userEntries, ...baseEntries]) {
    if (!seen.has(r.english.toLowerCase())) {
      seen.add(r.english.toLowerCase());
      merged.push(r);
    }
  }
  return merged;
}
