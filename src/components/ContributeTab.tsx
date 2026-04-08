import { useState, useMemo } from "react";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DIALECTS, CATEGORIES } from "@/data/dictionary";
import { getUserEntries, deleteUserEntry, type UserEntry } from "@/data/userDictionary";
import ContributeModal from "./ContributeModal";

interface ContributeTabProps {
    onDataChanged: () => void;
}

export const ContributeTab = ({ onDataChanged }: ContributeTabProps) => {
    const [entries, setEntries] = useState<UserEntry[]>(getUserEntries());
    const [modalOpen, setModalOpen] = useState(false);
    const [editingEntry, setEditingEntry] = useState<UserEntry | null>(null);

    const refresh = () => {
        setEntries(getUserEntries());
        onDataChanged();
    };

    const handleAddNew = () => {
        setEditingEntry(null);
        setModalOpen(true);
    };

    const handleEdit = (entry: UserEntry) => {
        setEditingEntry(entry);
        setModalOpen(true);
    };

    const handleDelete = (id: string, english: string) => {
        if (confirm(`Are you sure you want to delete the translation for "${english}"?`)) {
            deleteUserEntry(id);
            refresh();
        }
    };

    // Sort by newest first
    const sortedEntries = useMemo(() => {
        return [...entries].sort((a, b) => b.createdAt - a.createdAt);
    }, [entries]);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-semibold tracking-tight">Your Contributions</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                        Words and phrases you add here will appear in your local dictionary and phrasebook.
                    </p>
                </div>
                <Button onClick={handleAddNew} className="gap-2 shrink-0">
                    <Plus className="h-4 w-4" /> Add Word
                </Button>
            </div>

            {sortedEntries.length === 0 ? (
                <Card className="border-dashed shadow-none bg-muted/30">
                    <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="rounded-full bg-primary/10 p-3 mb-4">
                            <Plus className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="font-semibold text-lg mb-1">No contributions yet</h3>
                        <p className="text-sm text-muted-foreground max-w-sm mb-4">
                            Help grow the dictionary by adding words or phrases missing from the Kalenjin vocabulary.
                        </p>
                        <Button onClick={handleAddNew} variant="outline" className="gap-2">
                            Get Started
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {sortedEntries.map((entry) => {
                        const dialectLabel = DIALECTS.find((d) => d.value === entry.dialect)?.label ?? entry.dialect;
                        const categoryLabel = CATEGORIES.find((c) => c.value === entry.category)?.label ?? entry.category;

                        return (
                            <Card key={entry.id} className="relative group overflow-hidden">
                                <CardContent className="p-4">
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="font-medium text-lg leading-tight truncate pr-4">
                                            {entry.english}
                                        </div>
                                        {/* Action buttons (fade in on hover) */}
                                        <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity -mt-1 -mr-1">
                                            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleEdit(entry)}>
                                                <Edit2 className="h-3.5 w-3.5" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => handleDelete(entry.id, entry.english)}>
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="text-muted-foreground italic truncate mb-3">
                                        {entry.kalenjin}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                                            {dialectLabel}
                                        </span>
                                        <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                                            {categoryLabel}
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            )}

            {/* Shared Modal */}
            <ContributeModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                onSaved={refresh}
                editEntry={editingEntry}
            />
        </div>
    );
};

export default ContributeTab;
