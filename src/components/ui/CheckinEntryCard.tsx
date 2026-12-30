import { colors, radii, spacing, typography } from "@/theme";
import { CheckIn, Mood } from "@/types/check-in";
import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type CardProps = {
    checkin: CheckIn
};

const moodLabels: Record<Mood, string> = {
    very_low: "Very low", low: "Low", okay: "Okay", good: "Good", very_good: "Very good",
};

export default function CheckinEntryCard({ checkin }: CardProps) {
    const entryCreatedAt: Date = new Date(checkin.created_at);
    const dateString = entryCreatedAt.toLocaleDateString();
    const timeString = entryCreatedAt.toLocaleTimeString();

    return (
        <Link
            key={checkin.id}
            href={{ pathname: "/(app)/(tabs)/trackers/check-in/[id]", params: { id: checkin.id } }}
            asChild={true}
            accessibilityRole="link"
            accessibilityLabel={`Check-in from ${dateString}. Mood: ${moodLabels[checkin.mood]}`}
        >
            <Pressable style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.date}>{dateString} at {timeString}</Text>
                    <Text style={styles.mood}>Mood: {moodLabels[checkin.mood]}</Text>
                </View>
                {checkin.emotions?.length > 0 && <Text style={styles.emotions}>Emotions: {checkin.emotions.join(" · ")}</Text>}
                <View style={styles.metrics}>
                    {checkin.energy && <Text style={styles.metric}>Energy {checkin.energy}/5</Text>}
                    {checkin.stress && <Text style={styles.metric}>Stress {checkin.stress}/5</Text>}
                    {checkin.physical_wellbeing && <Text style={styles.metric}>Physical {checkin.physical_wellbeing}/5</Text>}
                </View>
            </Pressable>
        </Link>
    );
}


const styles = StyleSheet.create({
    intro: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.lg },
    card: { backgroundColor: colors.backgroundAlt, borderColor: colors.border, borderWidth: 1, borderRadius: radii.md, padding: spacing.base, marginBottom: spacing.md, gap: spacing.sm },
    cardHeader: { gap: spacing.xs },
    date: { ...typography.heading3, color: colors.text },
    mood: { ...typography.body, color: colors.primary },
    emotions: { ...typography.bodySmall, color: colors.textSecondary },
    metrics: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
    metric: { ...typography.label, color: colors.text, backgroundColor: colors.background, borderRadius: radii.full, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
    empty: { backgroundColor: colors.backgroundAlt, borderRadius: radii.md, padding: spacing.lg, gap: spacing.sm },
    emptyTitle: { ...typography.heading2, color: colors.text },
    message: { ...typography.bodySmall, color: colors.textSecondary },
    syncNotice: { backgroundColor: colors.backgroundAlt, borderColor: colors.border, borderWidth: 1, borderRadius: radii.md, padding: spacing.md, marginBottom: spacing.md },
});