import { colors, radii, spacing, typography } from "@/theme";
import { CycleLog } from "@/types/cycle";
import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type CycleLogCardProps = {
    log: CycleLog;
};

const flowLabels = {
    spotting: "Spotting",
    light: "Light",
    medium: "Medium",
    heavy: "Heavy"
};

export default function CycleLogCard({ log }: CycleLogCardProps) {
    const dateLabel = new Date(`${log.log_date}T12:00:00`).toLocaleDateString();

    return (
        <Link
            href={{ pathname: "/(app)/(tabs)/trackers/cycle/[id]", params: { id: log.id } }}
            asChild
        >
            <Pressable accessibilityRole="button" accessibilityLabel={`${dateLabel}. ${log.bleeding ? "Period" : "No bleeding"}.${log.bleeding && log.flow ? ` Flow: ${flowLabels[log.flow]}.` : ""}${log.symptoms.length ? ` Symptoms: ${log.symptoms.join(", ")}.` : ""} Open cycle log details.`} style={styles.card}>
                <View style={styles.header}>
                    <Text style={styles.date}>{dateLabel}</Text>
                    <Text style={styles.status}>{log.bleeding ? "Period" : "No bleeding"}</Text>
                </View>
                {log.bleeding && log.flow && (
                    <Text style={styles.detail}>Flow: {flowLabels[log.flow]}</Text>
                )}
                {log.symptoms.length > 0 && (
                    <Text style={styles.detail}>Symptoms: {log.symptoms.join(" · ")}</Text>
                )}
                {!!log.notes && <Text numberOfLines={2} style={styles.detail}>{log.notes}</Text>}
            </Pressable>
        </Link>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.backgroundAlt,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: radii.md,
        minHeight: 44,
        padding: spacing.base,
        gap: spacing.xs
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: spacing.sm
    },
    date: {
        ...typography.heading3,
        color: colors.text
    },
    status: {
        ...typography.label,
        color: colors.primary
    },
    detail: {
        ...typography.bodySmall,
        color: colors.textSecondary
    }
});
