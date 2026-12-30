import { supabase } from "@/lib/supabase";
import { CheckIn, CreateCheckIn, EditCheckIn } from "@/types/check-in";

function validateRating(value: number, field: string) {
    if (!Number.isInteger(value) || value < 1 || value > 5) {
        throw new Error(`${field} must be between 1 and 5`);
    }
}

export async function getCheckins(userId: string): Promise<CheckIn[]> {
    const { data, error } = await supabase
        .from("checkins")
        .select()
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

    if (error) {
        console.log("Error fetching check-ins: ", error.message);
        throw error;
    }
    return (data as CheckIn[]) ?? [];
}

export async function getCheckin(userId: string, checkinId: string): Promise<CheckIn> {
    const { data, error } = await supabase
        .from("checkins")
        .select()
        .eq("user_id", userId)
        .eq("id", checkinId)
        .single();

    if (error) {
        console.log("Error fetching check-in: ", error.message);
        throw error;
    }
    return data as CheckIn;
}

export async function createCheckin(userId: string, checkin: CreateCheckIn): Promise<CheckIn> {
    const emotions = checkin.emotions;
    const mood = checkin.mood;
    const energy = checkin.energy;
    const stress = checkin.stress;
    const wellbeing = checkin.physical_wellbeing;

    if (!emotions || emotions.length === 0) {
        throw new Error("Please enter at least one emotion");
    }
    if (stress === undefined) {
        throw new Error("Please pick today's stress level");
    }
    if (mood === undefined) {
        throw new Error("Please pick today's mood");
    }
    if (energy === undefined) {
        throw new Error("Please pick today's energy level");
    }
    if (wellbeing === undefined) {
        throw new Error("Please pick today's level of wellbeing");
    }

    validateRating(energy, "Energy");
    validateRating(stress, "Stress");
    validateRating(wellbeing, "Physical wellbeing");

    const { data, error } = await supabase
        .from("checkins")
        .insert({ "user_id": userId, "emotions": emotions, "energy": energy, "stress": stress, "physical_wellbeing": wellbeing, "mood": mood })
        .select()
        .single();

    if (error) {
        console.log("Error creating check-in: ", error.message);
        throw error;
    }
    return data as CheckIn;
}


export async function editCheckin(userId: string, checkinId: string, checkinEdits: EditCheckIn): Promise<CheckIn> {
    const editData: EditCheckIn = {};

    if (checkinEdits.mood !== undefined) {
        editData.mood = checkinEdits.mood;
    }

    if (checkinEdits.emotions !== undefined) {
        if (
            checkinEdits.emotions === null ||
            checkinEdits.emotions.length === 0
        ) {
            throw new Error("Please enter at least one emotion");
        }

        editData.emotions = checkinEdits.emotions;
    }

    if (checkinEdits.energy !== undefined) {
        editData.energy = checkinEdits.energy;
    }

    if (checkinEdits.stress !== undefined) {
        editData.stress = checkinEdits.stress;
    }

    if (checkinEdits.physical_wellbeing !== undefined) {
        editData.physical_wellbeing =
            checkinEdits.physical_wellbeing;
    }


    const { data, error } = await supabase
        .from("checkins")
        .update(editData)
        .eq("user_id", userId)
        .eq("id", checkinId)
        .select()
        .single();

    if (error) {
        console.log("Error editing check-in: ", error.message);
        throw error;
    }

    return data as CheckIn;
}

export async function deleteCheckin(userId: string, checkinId: string) {
    const { error } = await supabase
        .from("checkins")
        .delete()
        .eq("user_id", userId)
        .eq("id", checkinId);

    if (error) {
        console.log("Error deleting check-in: ", error.message);
        throw error;
    }
}

export async function hasCheckedInToday(userId: string): Promise<boolean> {
    // Calculate start and end of day to avoid timezone issues
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(startOfDay);
    endOfDay.setDate(endOfDay.getDate() + 1);

    // Check if a user has done a check-in after the start of today, but before the end of today
    const { data, error } = await supabase
        .from("checkins")
        .select("id")
        .eq("user_id", userId)
        .gte("created_at", startOfDay.toISOString())
        .lt("created_at", endOfDay.toISOString())
        .limit(1);

    if (error) {
        throw error;
    }

    return data.length > 0;
}