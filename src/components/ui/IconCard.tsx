import { colors, radii, spacing, typography } from "@/theme";
import { Href, router } from "expo-router";
import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type IconCardProps = {
    title: string;
    icon: ReactNode;
    link: Href;
}
export default function IconCard({ title, icon, link }: IconCardProps) {
    return (
        <Pressable style={styles.card}
            onPress={() => {
                router.navigate(link)
            }}>
            <View style={styles.cardIcon}>{icon}</View>
            <Text style={styles.cardTitle}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        borderWidth: 2,
        borderColor: colors.border,
        backgroundColor: colors.backgroundAlt,
        padding: spacing.lg,
        borderRadius: radii.md,
        flexGrow: 1,                    // fill remaining gaps automatically
        width: `${(100 / 2) - 2.5}%`,   // 100% width / number of columns - some extra width
        maxWidth: `${100 / 2}%`,        // don't allow rows with only one card to span too wide
        aspectRatio: 1,                 // keeps cards square
        justifyContent: 'center',
        alignItems: 'center',
        gap: spacing.sm
    },
    cardTitle: {
        ...typography.bodySmall,
        textAlign: 'center',
        maxWidth: '90%',
    },
    cardIcon: {
        paddingTop: spacing.sm
    }
});