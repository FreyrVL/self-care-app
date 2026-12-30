import { colors, spacing, typography } from "@/theme";
import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

/*
    ScreenHeader variants:
    - Home: App title, notifications, hamburger menu
    - Page: Page title, optional subtitle, optional action (such as add)
    - Detail: Detail/edit/create screens - Page title, back button, optional action

    ScreenHeaderProps
    variant: 'home' | 'page' | 'detail',
    title?: string,
    subtitle?: string,
    leftAction?: ReactNode,         For the back button on the left
    rightAction?: ReactNode         For the add/more/action button on the right
*/

type ScreenHeaderProps =
    | {
        variant: 'home',
        title: string,
        rightAction?: ReactNode
    }
    | {
        variant: 'page',
        title: string,
        subtitle?: string,
        leftAction?: ReactNode,
        rightAction?: ReactNode
    }
    | {
        variant: 'detail',
        title: string,
        leftAction?: ReactNode,
        rightAction?: ReactNode
    }

export default function ScreenHeader(props: ScreenHeaderProps) {
    const { variant, title, rightAction } = props;
    const leftAction = variant !== 'home' ? props.leftAction : undefined;

    return (
        <View
            accessibilityRole="header"
            style={[
                styles.container,
                variant === 'home' && styles.homeContainer,
            ]}>
            {leftAction && (
                <View style={styles.leftAction}>
                    {leftAction}
                </View>
            )}
            <View style={styles.titleContainer}>
                <Text
                    style={[
                        styles.title,
                        variant === 'home' && styles.homeTitle,
                    ]}
                    numberOfLines={2}>
                    {title}
                </Text>

                {variant === 'page' && props.subtitle && (
                    <Text style={styles.subtitle}>
                        {props.subtitle}
                    </Text>
                )}
            </View>
            {rightAction && (
                <View style={styles.rightAction}>
                    {rightAction}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        paddingVertical: spacing.md,
    },

    homeContainer: {
        justifyContent: 'space-between',
    },

    leftAction: {
        flexShrink: 0
    },
    rightAction: {
        flexShrink: 0
    },
    titleContainer: {
        flex: 1,
        gap: spacing.xs,
    },

    title: {
        ...typography.heading1,
        color: colors.text,
    },
    homeTitle: {
        ...typography.display,
    },
    subtitle: {
        ...typography.bodySmall,
        color: colors.textSecondary,
    },
});