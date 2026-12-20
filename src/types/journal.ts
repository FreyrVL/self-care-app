interface JournalEntry {
    id: string;
    user_id: string;
    title: string | null;
    content: string;
    created_at: Date;
    edited_at: Date;
}

interface CreateJournalEntry {
    title?: string | null;
    content: string;
}
interface EditJournalEntry {
    title?: string | null;
    content?: string;
}