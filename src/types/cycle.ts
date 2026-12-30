export type CycleFlow = "spotting" | "light" | "medium" | "heavy";

export interface CycleLog {
    id: string;
    user_id: string;
    log_date: string;
    bleeding: boolean;
    flow: CycleFlow | null;
    symptoms: string[];
    notes: string | null;
    created_at: string;
    updated_at: string;
}

export interface CreateCycleLog {
    log_date: string;
    bleeding: boolean;
    flow: CycleFlow | null;
    symptoms: string[];
    notes?: string | null;
}
