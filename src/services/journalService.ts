import { supabase } from "@/lib/supabase";
import { CreateJournalEntry, EditJournalEntry, JournalEntry } from "@/types/journal";

export async function getJournalEntries(userId: string): Promise<JournalEntry[]> {
    const { data, error } = await supabase
        .from("journal_entries")
        .select()
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

    if (error) {
        console.log("Error fetching journal entries: ", error.message);
        throw error;
    }
    return (data as JournalEntry[]) ?? [];
}

export async function getJournalEntry(userId: string, entryId: string): Promise<JournalEntry> {
    const { data, error } = await supabase
        .from("journal_entries")
        .select()
        .eq("user_id", userId)
        .eq("id", entryId)
        .single();

    if (error) {
        console.log("Error fetching journal entry: ", error.message);
        throw error;
    }
    return (data as JournalEntry) ?? null;
}

export async function createJournalEntry(userId: string, journalEntry: CreateJournalEntry): Promise<JournalEntry> {
    const content = journalEntry.content.trim();
    const title = journalEntry.title?.trim() || null;

    if (content.length === 0) {
        throw new Error("Journal content can't be empty");
    }

    const { data, error } = await supabase
        .from("journal_entries")
        .insert({ "user_id": userId, "content": content, "title": title })
        .select()
        .single();

    if (error) {
        console.log("Error fetching journal entries: ", error.message);
        throw error;
    }
    return (data as JournalEntry);
}


export async function updateJournalEntry(userId: string, entryId: string, journalEdits: EditJournalEntry): Promise<JournalEntry> {
    const editData: EditJournalEntry = {};

    if (journalEdits.content !== undefined) {
        const content = journalEdits.content.trim();

        if (content.length === 0) {
            throw new Error("Journal content can't be empty");
        }

        editData.content = content;
    }

    if (journalEdits.title !== undefined) {
        editData.title = journalEdits.title?.trim() || null;
    }

    // If journalEdits contains no title & no content:
    if (Object.keys(editData).length === 0) {
        throw new Error("No changes were provided");
    }

    const { data, error } = await supabase
        .from("journal_entries")
        .update(editData)
        .eq("user_id", userId)
        .eq("id", entryId)
        .select()
        .single();

    if (error) {
        console.log("Error editing journal entry: ", error.message);
        throw error;
    }

    return data as JournalEntry;
}

export async function deleteJournalEntry(userId: string, entryId: string) {
    const { data, error } = await supabase
        .from("journal_entries")
        .delete()
        .eq("user_id", userId)
        .eq("id", entryId)
        .select()
        .single();

    if (error) {
        console.log("Error deleting journal entry: ", error.message);
        throw error;
    }
    return (data as JournalEntry) ?? null;
}