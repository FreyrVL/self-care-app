export type Mood =
    | "very_low"
    | "low"
    | "okay"
    | "good"
    | "very_good";

export interface CheckIn {
    id: string;
    user_id: string;
    date: string;
    mood: Mood;
    emotions: string[] | null;
    energy: number | null;
    stress: number | null;
    physical_wellbeing: number | null;
    created_at: string;
    edited_at: string;
}


export interface CreateCheckIn {
    date: string;
    mood: Mood;
    emotions?: string[] | null;
    energy?: number | null;
    stress?: number | null;
    physical_wellbeing?: number | null;
}


export interface UpdateCheckIn {
    mood?: Mood;
    emotions?: string[] | null;
    energy?: number | null;
    stress?: number | null;
    physical_wellbeing?: number | null;
}