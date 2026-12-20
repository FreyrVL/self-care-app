import { supabase } from "@/lib/supabase";
import { JournalEntry } from "@/types/journal";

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