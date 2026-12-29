import { colors, spacing } from "@/theme";
import { ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

type ScreenContainerProps = {
    children: ReactNode;
    scrollable?: boolean;
    padding?: boolean;
}



export default function ScreenContainer({
    children,
    scrollable = true,
    padding = true,
}: ScreenContainerProps) {

    const insets = useSafeAreaInsets();


    const contentStyle = {
        flexGrow: 1,                                    // Content will fill up all available space if shorter than screen length, but scrolls if longer
        paddingHorizontal: padding ? spacing.lg : 0,    // Large horizontal padding
        paddingVertical: spacing.lg,                    // Large vertical padding
        paddingBottom: 72 + insets.bottom + 16          // Add padding to bottom now that tab bar is positioned absolute so content isn't hidden
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
            {
                scrollable ? (
                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={contentStyle}>
                        {children}
                    </ScrollView>)
                    : (
                        <View style={[{ flex: 1 }, contentStyle]}>
                            {children}
                        </View>
                    )
            }
        </SafeAreaView>
    );
}