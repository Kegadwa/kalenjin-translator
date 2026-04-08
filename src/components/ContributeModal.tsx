import { useState } from "react";
import { DIALECTS, CATEGORIES, type Dialect, type Category } from "@/data/dictionary";
import { saveUserEntry, type UserEntry } from "@/data/userDictionary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

interface ContributeModalProps {
    open: boolean;
    onClose: () => void;
    onSaved: () => void;
    /** If provided, the modal opens in edit mode */
    editEntry?: UserEntry | null;
    defaultDialect?: Dialect;
}

export const ContributeModal = ({
    open,
    onClose,
    onSaved,
    editEntry,
    defaultDialect = "nandi",
}: ContributeModalProps) => {
    const [english, setEnglish] = useState(editEntry?.english ?? "");
    const [kalenjin, setKalenjin] = useState(editEntry?.kalenjin ?? "");
    const [dialect, setDialect] = useState<Dialect>(editEntry?.dialect ?? defaultDialect);
    const [category, setCategory] = useState<Category>(editEntry?.category ?? "phrases");
    const [error, setError] = useState("");

    // Reset when dialog opens with a new editEntry
    const handleOpenChange = (open: boolean) => {
        if (open) {
            setEnglish(editEntry?.english ?? "");
            setKalenjin(editEntry?.kalenjin ?? "");
            setDialect(editEntry?.dialect ?? defaultDialect);
            setCategory(editEntry?.category ?? "phrases");
            setError("");
        } else {
            onClose();
        }
    };

    const handleSave = () => {
        if (!english.trim() || !kalenjin.trim()) {
            setError("Both English and Kalenjin fields are required.");
            return;
        }
        saveUserEntry({
            id: editEntry?.id,
            english: english.trim(),
            kalenjin: kalenjin.trim(),
            dialect,
            category,
        });
        onSaved();
        onClose();
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        {editEntry ? "Edit Entry" : "Add New Word or Phrase"}
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-4 py-2">
                    {error && (
                        <p className="text-sm text-destructive bg-destructive/10 rounded-md px-3 py-2">{error}</p>
                    )}

                    {/* English */}
                    <div className="space-y-1.5">
                        <Label htmlFor="cm-english">English word / phrase</Label>
                        <Input
                            id="cm-english"
                            value={english}
                            onChange={(e) => { setEnglish(e.target.value); setError(""); }}
                            placeholder="e.g. sunrise"
                            autoFocus
                        />
                    </div>

                    {/* Kalenjin */}
                    <div className="space-y-1.5">
                        <Label htmlFor="cm-kalenjin">Kalenjin translation</Label>
                        <Input
                            id="cm-kalenjin"
                            value={kalenjin}
                            onChange={(e) => { setKalenjin(e.target.value); setError(""); }}
                            placeholder="e.g. asiistab nyuundeet"
                        />
                    </div>

                    {/* Dialect */}
                    <div className="space-y-1.5">
                        <Label>Dialect</Label>
                        <Select value={dialect} onValueChange={(v) => setDialect(v as Dialect)}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {DIALECTS.map((d) => (
                                    <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Category */}
                    <div className="space-y-1.5">
                        <Label>Category</Label>
                        <Select value={category} onValueChange={(v) => setCategory(v as Category)}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {CATEGORIES.map((c) => (
                                    <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <DialogFooter className="gap-2">
                    <Button variant="ghost" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleSave}>{editEntry ? "Save Changes" : "Add Word"}</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default ContributeModal;
