// Detail view for a saved daily check-in, including a confirmed delete action.

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import DeleteButton from "@/components/ui/DeleteButton";
import DeleteConfirmation from "@/components/ui/DeleteConfirmation";

import { useAuth } from "@/contexts/AuthContext";
import { deleteCheckin, getCheckin } from "@/services/checkinService";
import { colors, radii, spacing, typography } from "@/theme";
import { CheckIn, Mood } from "@/types/check-in";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

const moodLabels: Record<Mood, string> = {
    very_low: "Very low", low: "Low", okay: "Okay", good: "Good", very_good: "Very good",
};

export default function CheckInEntry() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { session } = useAuth();
    const userId = session?.user.id;

    const [checkin, setCheckin] = useState<CheckIn | null>(null);
    const [loading, setLoading] = useState(true);
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [menuIsVisible, setMenuIsVisible] = useState<boolean>(false);

    useEffect(() => {
        async function fetchCheckin() {
            if (!userId || !id) { setLoading(false); return; }
            try {
                const data = await getCheckin(userId, id);
                if (data) setCheckin(data);
            } catch (error) {
                console.error("Could not load check-in:", error);
                setError("Could not load this check-in. Please try again.");
            } finally {
                setLoading(false);
            }
        }
        fetchCheckin();
    }, [id, userId]);

    async function handleDelete() {
        if (!checkin || !userId || isDeleting) return;

        setIsDeleting(true);
        setError(null);

        try {
            await deleteCheckin(userId, checkin.id);
            setMenuIsVisible(false);
            router.dismissTo("/(app)/(tabs)/trackers/check-in/history");
        } catch (error) {
            setError("Could not delete check-in. Please try again.");
            console.error("Error deleting check-in:", error);

        } finally {
            setIsDeleting(false);
        }
    }

    const entryCreatedAt = checkin ? new Date(checkin.created_at) : null;
    const dateString = entryCreatedAt?.toLocaleDateString() ?? "";
    const timeString = entryCreatedAt?.toLocaleTimeString() ?? "";

    return (
        <ScreenContainer>
            <ScreenHeader
                title="Check-in entry"
                variant="detail"
                leftAction={<BackButton fallBackRoute="/(app)/(tabs)/trackers/check-in/history" />}
                rightAction={isDeleting ? <ActivityIndicator size={"small"} color={colors.primary} /> :
                    <DeleteButton onPress={() => { setMenuIsVisible(true) }} />
                }
            />
            {menuIsVisible && <DeleteConfirmation
                typeOfDeletion="check-in"
                visible={menuIsVisible}
                onCancel={() => { setMenuIsVisible(false) }}
                onConfirm={() => { handleDelete() }} />}
            {loading ? <ActivityIndicator color={colors.primary} /> : null}
            {error ? <Text accessibilityRole="alert" style={styles.text}>{error}</Text> : null}
            {checkin ? (
                <View style={styles.card}>
                    <Text style={styles.date}>{dateString} at {timeString}</Text>
                    <Text style={styles.heading}>Mood</Text>
                    <Text style={styles.text}>{moodLabels[checkin.mood]}</Text>
                    {checkin.emotions?.length ? <><Text style={styles.heading}>How you were feeling</Text><Text style={styles.text}>{checkin.emotions.join(" · ")}</Text></> : null}
                    {([
                        ["Energy", checkin.energy],
                        ["Stress", checkin.stress],
                        ["Physical wellbeing", checkin.physical_wellbeing],
                    ] as const).map(([label, value]) => value !== null ? (
                        <View key={label} style={styles.metricRow}>
                            <Text style={styles.heading}>{label}</Text>
                            <Text style={styles.text}>{value} / 5</Text>
                        </View>
                    ) : null)}
                </View>
            ) : null}
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    card: { backgroundColor: colors.backgroundAlt, borderColor: colors.border, borderWidth: 1, borderRadius: radii.md, padding: spacing.lg, gap: spacing.sm },
    date: { ...typography.heading2, color: colors.text, marginBottom: spacing.sm },
    heading: { ...typography.heading3, color: colors.text },
    text: { ...typography.body, color: colors.textSecondary },
    metricRow: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.sm, marginTop: spacing.xs, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
});