import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { useAuth } from "@/contexts/AuthContext";
import { getCycleLogs } from "@/services/cycleService";
import { colors, radii, spacing, typography } from "@/theme";
import { CycleLog } from "@/types/cycle";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

export default function CycleScreen() {
    const { userId } = useAuth();
    const [logs, setLogs] = useState<CycleLog[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useFocusEffect(useCallback(() => {
        if (!userId) return;

        async function loadLogs() {
            try {
                setIsLoading(true);
                setError(null);
                setLogs(await getCycleLogs(userId!));
            } catch (error) {
                console.error("Could not load cycle logs:", error);
                setError("Couldn't load your cycle logs. Please try again.");
            } finally {
                setIsLoading(false);
            }
        }

        loadLogs();
    }, [userId]));

    const latestBleeding = logs.find(log => log.bleeding);
    const latestDate = latestBleeding
        ? new Date(`${latestBleeding.log_date}T12:00:00`).toLocaleDateString()
        : null;

    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Cycle" variant="detail" leftAction={<BackButton />} />
            <Text style={styles.intro}>
                Keep track of your period, flow and symptoms, one day at a time.
            </Text>

            <View style={styles.actions}>
                <Pressable accessibilityRole="button" accessibilityLabel="Log a cycle day" style={styles.primaryButton} onPress={() => router.push("/(app)/(tabs)/trackers/cycle/log")}>
                    <Text style={styles.primaryButtonText}>Log today</Text>
                </Pressable>
                <Pressable accessibilityRole="button" accessibilityLabel="View cycle history" style={styles.secondaryButton} onPress={() => router.push("/(app)/(tabs)/trackers/cycle/history")}>
                    <Text style={styles.secondaryButtonText}>View cycle history</Text>
                </Pressable>
            </View>

            <View style={styles.summary}>
                <Text style={styles.sectionTitle}>Your latest period log</Text>
                {isLoading ? (
                    <ActivityIndicator color={colors.primary} />
                ) : error ? (
                    <Text style={styles.error}>{error}</Text>
                ) : latestDate ? (
                    <>
                        <Text style={styles.summaryDate}>{latestDate}</Text>
                        <Text style={styles.body}>Most recent day marked as bleeding.</Text>
                    </>
                ) : (
                    <Text style={styles.body}>No period logs yet. When you&apos;re ready, you can add your first one.</Text>
                )}
            </View>
            <Text style={styles.note}>
                Skjól records what you log. It doesn&apos;t predict ovulation, fertility or future periods.
            </Text>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    intro: { ...typography.body, color: colors.text, marginBottom: spacing.lg, },
    actions: { gap: spacing.sm, marginBottom: spacing.lg },
    primaryButton: { backgroundColor: colors.primary, borderRadius: radii.full, padding: spacing.md, alignItems: "center", fontWeight: '800' },
    primaryButtonText: { ...typography.button, color: colors.backgroundAlt },
    secondaryButton: { borderWidth: 1, borderColor: colors.primary, borderRadius: radii.full, padding: spacing.md, alignItems: "center", backgroundColor: colors.background },
    secondaryButtonText: { ...typography.button, color: colors.text },
    summary: { backgroundColor: colors.backgroundAlt, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, padding: spacing.base, gap: spacing.sm },
    sectionTitle: { ...typography.heading2, color: colors.text },
    summaryDate: { ...typography.heading3, color: colors.primary },
    body: { ...typography.bodySmall, color: colors.textSecondary },
    note: { ...typography.bodySmall, color: colors.textSecondary, marginTop: spacing.lg },
    error: { ...typography.bodySmall, color: colors.error }
});
