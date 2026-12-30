import { supabase } from "@/lib/supabase";
import { CreateCycleLog, CycleLog } from "@/types/cycle";

export async function getCycleLogs(userId: string): Promise<CycleLog[]> {
    const { data, error } = await supabase
        .from("cycle_logs")
        .select()
        .eq("user_id", userId)
        .order("log_date", { ascending: false });

    if (error) {
        console.error("Error fetching cycle logs:", error.message);
        throw error;
    }

    return (data as CycleLog[]) ?? [];
}

export async function getCycleLog(userId: string, logId: string): Promise<CycleLog> {
    const { data, error } = await supabase
        .from("cycle_logs")
        .select()
        .eq("user_id", userId)
        .eq("id", logId)
        .single();

    if (error) {
        console.error("Error fetching cycle log:", error.message);
        throw error;
    }

    return data as CycleLog;
}

export async function saveCycleLog(userId: string, cycleLog: CreateCycleLog): Promise<CycleLog> {
    if (!cycleLog.log_date) {
        throw new Error("Please select a date.");
    }

    if (cycleLog.bleeding && !cycleLog.flow) {
        throw new Error("Please select a flow level.");
    }

    const { data, error } = await supabase
        .from("cycle_logs")
        .upsert({
            user_id: userId,
            log_date: cycleLog.log_date,
            bleeding: cycleLog.bleeding,
            flow: cycleLog.bleeding ? cycleLog.flow : null,
            symptoms: cycleLog.symptoms,
            notes: cycleLog.notes?.trim() || null
        }, { onConflict: "user_id,log_date" })
        .select()
        .single();

    if (error) {
        console.error("Error saving cycle log:", error.message);
        throw error;
    }

    return data as CycleLog;
}

export async function deleteCycleLog(userId: string, logId: string): Promise<void> {
    const { error } = await supabase
        .from("cycle_logs")
        .delete()
        .eq("user_id", userId)
        .eq("id", logId);

    if (error) {
        console.error("Error deleting cycle log:", error.message);
        throw error;
    }
}
