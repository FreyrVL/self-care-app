import { colors, radii, spacing, typography } from "@/theme";
import { JournalEntry } from "@/types/journal";
import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type CardProps = {
    entry: JournalEntry
};

export default function JournalEntryCard({ entry }: CardProps) {
    const entryCreatedAt: Date = new Date(entry.created_at);
    const dateString = entryCreatedAt.toLocaleDateString();

    return (
        <View style={styles.card}>
            <Link href={{
                pathname: "/(app)/(tabs)/journal/[id]",
                params: { id: entry.id }
            }}
                accessibilityRole="link"
                accessibilityLabel={`Journal entry from ${dateString}.`}
                asChild={true}>
                <Pressable style={{ gap: spacing.xs }}>
                    {entry.title && (
                        <Text style={styles.title}>{entry.title}</Text>
                    )}
                    <Text style={styles.content}
                        numberOfLines={2}>{entry.content}
                    </Text>
                    <Text style={styles.smallText}>{dateString}</Text>
                </Pressable>
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderWidth: 2,
        borderColor: colors.border,
        borderRadius: radii.md,
        padding: spacing.md,
        backgroundColor: colors.background
    },
    title: {
        ...typography.heading3
    },
    content: {
        ...typography.bodySmall
    },
    smallText: {
        ...typography.label,
        color: colors.textSecondary
    }
});
