import type { Category, Dialect } from "./dictionary";

export interface UserEntry {
    id: string;
    english: string;
    kalenjin: string;
    dialect: Dialect;
    category: Category;
    createdAt: number;
}

const STORAGE_KEY = "kalenjin_user_entries";

export function getUserEntries(): UserEntry[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as UserEntry[]) : [];
    } catch {
        return [];
    }
}

export function saveUserEntry(entry: Omit<UserEntry, "id" | "createdAt"> & { id?: string }): UserEntry {
    const entries = getUserEntries();
    const now = Date.now();

    if (entry.id) {
        // Edit existing
        const idx = entries.findIndex((e) => e.id === entry.id);
        const updated: UserEntry = { ...(entry as UserEntry), createdAt: entries[idx]?.createdAt ?? now };
        if (idx >= 0) entries[idx] = updated;
        else entries.push(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
        return updated;
    } else {
        // New entry
        const newEntry: UserEntry = {
            ...entry,
            id: crypto.randomUUID(),
            createdAt: now,
        };
        entries.push(newEntry);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
        return newEntry;
    }
}

export function deleteUserEntry(id: string): void {
    const entries = getUserEntries().filter((e) => e.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}
