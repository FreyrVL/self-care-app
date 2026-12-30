import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import CycleLogCard from "@/components/ui/CycleLogCard";
import { useAuth } from "@/contexts/AuthContext";
import { getCycleLogs } from "@/services/cycleService";
import { colors, spacing, typography } from "@/theme";
import { CycleLog } from "@/types/cycle";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";

export default function CycleHistoryScreen() {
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
                console.error("Could not load cycle history:", error);
                setError("Couldn't load your cycle history.");
            } finally {
                setIsLoading(false);
            }
        }

        loadLogs();
    }, [userId]));

    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Cycle history" variant="detail" leftAction={<BackButton fallBackRoute="/(app)/(tabs)/trackers/cycle" />} />
            <Text style={styles.intro}>Your daily logs, newest first.</Text>
            {isLoading ? (
                <ActivityIndicator color={colors.primary} size="large" accessibilityLabel="Loading cycle history" />
            ) : error ? (
                <Text style={styles.error} accessibilityRole="alert">{error}</Text>
            ) : logs.length === 0 ? (
                <View style={styles.empty}>
                    <Text style={styles.emptyTitle}>No cycle logs yet</Text>
                    <Text style={styles.message}>Your saved daily entries will appear here.</Text>
                </View>
            ) : (
                <FlatList
                    scrollEnabled={false}
                    data={logs}
                    keyExtractor={item => item.id}
                    renderItem={({ item }) => <CycleLogCard log={item} />}
                    contentContainerStyle={{ gap: spacing.md }}
                />
            )}
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    intro: { ...typography.bodySmall, color: colors.textSecondary, marginBottom: spacing.md },
    empty: { backgroundColor: colors.backgroundAlt, borderRadius: 16, padding: spacing.lg, gap: spacing.sm },
    emptyTitle: { ...typography.heading2, color: colors.text },
    message: { ...typography.bodySmall, color: colors.textSecondary },
    error: { ...typography.bodySmall, color: colors.error }
});
