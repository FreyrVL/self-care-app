import { colors, radii, spacing, typography } from "@/theme";
import { Link } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type CardProps = {
    id: string,
    title: string;
    content: string;
};

export default function JournalEntryCard({ title, content, id }: CardProps) {
    return (
        <SafeAreaView style={styles.card}>
            <Link href={{
                pathname: "/(app)/(tabs)/journal/[id]",
                params: { id: id }
            }}>
                <Pressable>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.content}>{content}</Text>
                </Pressable>
            </Link>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    card: {
        borderWidth: 2,
        borderColor: colors.border,
        borderRadius: radii.md,
        padding: spacing.md,

    },
    title: {
        ...typography.heading3
    },
    content: {
        ...typography.bodySmall
    }
});
