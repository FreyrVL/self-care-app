import { colors, radii, spacing, typography } from "@/theme";
import { Href, router } from "expo-router";
import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type IconCardProps = {
    title: string;
    icon: ReactNode;
    link: Href;
    columns: number
}
export default function IconCard({ title, icon, link, columns }: IconCardProps) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={title}
            style={[styles.card, columns === 2 && styles.twoColsCard, columns === 3 && styles.threeColsCard]}
            onPress={() => {
                router.navigate(link)
            }}
            accessibilityHint={`Opens ${title}`}
        >
            <View style={styles.cardIcon}>{icon}</View>
            <Text style={[styles.cardTitle, columns === 2 && styles.twoColsTitle, columns === 3 && styles.threeColsTitle]}>{title}</Text>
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
        aspectRatio: 1,                 // keeps cards square
        justifyContent: 'center',
        alignItems: 'center',
        gap: spacing.sm
    },
    cardTitle: {
        ...typography.bodySmall,
        textAlign: 'center',
    },
    cardIcon: {
        paddingTop: spacing.sm
    },
    twoColsCard: {
        width: `${(100 / 2) - 2.5}%`,   // 100% width / number of columns - some extra width
        maxWidth: `${100 / 2}%`,        // don't allow rows with only one card to span too wide
    },
    threeColsCard: {
        width: `${(100 / 3) - 3}%`,   // 100% width / number of columns - some extra width
        maxWidth: `${100 / 3}%`,        // don't allow rows with only one card to span too wide
    },
    twoColsTitle: {

    },
    threeColsTitle: {
        fontSize: 11
    }
});