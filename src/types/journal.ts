export interface JournalEntry {
    id: string;
    user_id: string;
    title: string | null;
    content: string;
    created_at: string;
    edited_at: string;
}

export interface CreateJournalEntry {
    title?: string | null;
    content: string;
}
export interface EditJournalEntry {
    title?: string | null;
    content?: string;
}