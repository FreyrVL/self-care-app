
import { spacing } from "@/theme";
import { ReactNode } from "react";
import { Image, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

type ScreenContainerProps = {
    children: ReactNode;
    scrollable?: boolean;
    padding?: boolean;
    hasTabBar?: boolean;
};

export default function ScreenContainer({
    children,
    scrollable = true,
    padding = true,
    hasTabBar = false
}: ScreenContainerProps) {
    const insets = useSafeAreaInsets();
    const contentStyle = {
        flexGrow: 1,                                    // Content will fill up all available space if shorter than screen length, but scrolls if longer
        paddingHorizontal: padding ? spacing.lg : 0,    // Large horizontal padding
        paddingVertical: spacing.lg,                    // Large vertical padding
        paddingBottom: hasTabBar                        // Add padding to bottom now that tab bar is positioned absolute so content isn't hidden
            ? 72 + insets.bottom + 16                   // (only on screens with a tab bar, not on settings for ex.)
            : spacing.lg,
        backgroundColor: "transparent"
    };

    return (
        <SafeAreaView style={styles.container}>
            <Image
                source={require("@assets/images/backgrounds/skjol-background.png")}
                style={StyleSheet.absoluteFill}
                resizeMode="cover"
                accessible={false}
                pointerEvents="none"
            />

            {/* Soft overlay to mute the background */}
            <View
                pointerEvents="none"
                style={styles.backgroundOverlay}
            />

            {scrollable ? (
                <ScrollView
                    style={styles.scrollView}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={contentStyle}
                >
                    {children}
                </ScrollView>
            ) : (
                <View style={[styles.content, contentStyle]}>
                    {children}
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "transparent"
    },
    scrollView: {
        flex: 1,
        backgroundColor: "transparent"
    },
    content: {
        flex: 1,
        backgroundColor: "transparent"
    },
    backgroundOverlay: {
        ...StyleSheet.absoluteFill,
        backgroundColor: "rgba(249, 229, 220, 0.65)",
    },
});
