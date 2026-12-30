import { colors, spacing } from '@/theme';
import { Tabs } from 'expo-router';
import { Activity, BookOpen, Gift, House } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import '../../../../global.css';

export default function TabsLayout() {
    const insets = useSafeAreaInsets();
    return (
        <Tabs screenOptions={{
            headerShown: false,

            tabBarActiveTintColor: colors.text,
            tabBarInactiveTintColor: colors.textSecondary,
            sceneStyle: { backgroundColor: "transparent" },
            tabBarLabelStyle: {
                fontSize: 11,
                fontWeight: '600',
                marginTop: spacing.xs,
            },

            tabBarStyle: {
                position: 'absolute', // Allows screen content to render behind the rounded top corners
                left: 0,
                right: 0,
                bottom: 0,

                backgroundColor: colors.background,
                borderTopWidth: 0,
                borderTopLeftRadius: 24,
                borderTopRightRadius: 24,
                paddingTop: spacing.sm,

                // Fixes navigation bar being behind Android's navigation bar
                paddingBottom: insets.bottom,
                height: 72 + insets.bottom,
                // ----------------------------------------------------------

                elevation: 8,
                shadowColor: colors.secondary,
                shadowOffset: { width: 0, height: -3 },
                shadowOpacity: 0.24,
                shadowRadius: 8,

            },
        }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarAccessibilityLabel: "Home tab",
                    tabBarIcon: ({ focused, color }) => (
                        <View style={[
                            styles.iconContainer,
                            focused && styles.activeIcon,
                        ]}>
                            <House size={20} color={color} />
                        </View>
                    ),
                }}
            />

            <Tabs.Screen
                name="trackers"
                options={{
                    title: 'Trackers',
                    tabBarAccessibilityLabel: "Trackers tab",
                    tabBarIcon: ({ focused, color }) => (
                        <View style={[
                            styles.iconContainer,
                            focused && styles.activeIcon,
                        ]}>
                            <Activity size={20} color={color} />
                        </View>
                    ),
                }}
            />

            <Tabs.Screen
                name="journal"
                options={{
                    title: 'Journal',
                    tabBarAccessibilityLabel: "Journal tab",
                    popToTopOnBlur: true,
                    tabBarIcon: ({ focused, color }) => (
                        <View style={[
                            styles.iconContainer,
                            focused && styles.activeIcon,
                        ]}>
                            <BookOpen size={20} color={color} />
                        </View>
                    ),
                }}
            />

            <Tabs.Screen
                name="rewards"
                options={{
                    title: 'Rewards',
                    tabBarAccessibilityLabel: "Rewards tab",
                    tabBarIcon: ({ focused, color }) => (
                        <View style={[
                            styles.iconContainer,
                            focused && styles.activeIcon,
                        ]}>
                            <Gift size={20} color={color} />
                        </View>
                    ),
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    iconContainer: {
        width: 40,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 12,
    },

    activeIcon: {
        backgroundColor: colors.primary,
    },
});