import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";
import { useAuth } from "@/contexts/AuthContext";
import { deleteCycleLog, getCycleLog } from "@/services/cycleService";
import { colors, radii, spacing, typography } from "@/theme";
import { CycleLog } from "@/types/cycle";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

const flowLabels = {
    spotting: "Spotting",
    light: "Light",
    medium: "Medium",
    heavy: "Heavy"
};

export default function CycleLogDetails() {
    const { userId } = useAuth();
    const { id } = useLocalSearchParams<{ id: string }>();
    const [log, setLog] = useState<CycleLog>();
    const [isLoading, setIsLoading] = useState(true);
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!userId || !id) return;

        async function loadLog() {
            try {
                setIsLoading(true);
                setError(null);
                setLog(await getCycleLog(userId!, id));
            } catch (error) {
                console.error("Could not load cycle log:", error);
                setError("Couldn't load this cycle log.");
            } finally {
                setIsLoading(false);
            }
        }

        loadLog();
    }, [userId, id]);

    async function handleDelete() {
        if (!userId || !id || isDeleting) return;

        try {
            setIsDeleting(true);
            await deleteCycleLog(userId, id);
            router.dismissTo("/(app)/(tabs)/trackers/cycle/history");
        } catch (error) {
            console.error("Could not delete cycle log:", error);
            setError("Couldn't delete this cycle log.");
        } finally {
            setIsDeleting(false);
        }
    }

    const dateLabel = log ? new Date(`${log.log_date}T12:00:00`).toLocaleDateString() : "";

    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Cycle log" variant="detail"
                leftAction={<BackButton fallBackRoute="/(app)/(tabs)/trackers/cycle/history" />}
                rightAction={<MoreMenu screenCategory="cycle entry" onDelete={handleDelete} />} />
            {isLoading ? <ActivityIndicator color={colors.primary} accessibilityLabel="Loading cycle log" /> : error && !log ? (
                <Text style={styles.error} accessibilityRole="alert">{error}</Text>
            ) : log && (
                <View style={styles.card}>
                    <Text style={styles.date}>{dateLabel}</Text>
                    <View style={styles.row}>
                        <Text style={styles.label}>Bleeding</Text>
                        <Text style={styles.value}>{log.bleeding ? "Yes" : "No"}</Text>
                    </View>
                    {log.bleeding && log.flow && (
                        <View style={styles.row}>
                            <Text style={styles.label}>Flow</Text>
                            <Text style={styles.value}>{flowLabels[log.flow]}</Text>
                        </View>
                    )}
                    <View style={styles.section}>
                        <Text style={styles.label}>Symptoms</Text>
                        <Text style={styles.value}>{log.symptoms.length ? log.symptoms.join(" · ") : "None recorded"}</Text>
                    </View>
                    <View style={styles.section}>
                        <Text style={styles.label}>Notes</Text>
                        <Text style={styles.value}>{log.notes || "No notes"}</Text>
                    </View>
                    {error && <Text style={styles.error} accessibilityRole="alert">{error}</Text>}
                    {isDeleting && <ActivityIndicator color={colors.primary} />}
                </View>
            )}
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    card: { backgroundColor: colors.backgroundAlt, borderColor: colors.border, borderWidth: 1, borderRadius: radii.md, padding: spacing.base, gap: spacing.md },
    date: { ...typography.heading2, color: colors.text },
    row: { flexDirection: "row", justifyContent: "space-between", gap: spacing.md },
    section: { gap: spacing.xs },
    label: { ...typography.label, color: colors.textSecondary },
    value: { ...typography.body, color: colors.text, flexShrink: 1 },
    error: { ...typography.bodySmall, color: colors.error }
});
