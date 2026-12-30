import { useAuth } from "@/contexts/AuthContext";
import { colors, radii, spacing, typography } from "@/theme";
import { Link } from "expo-router";
import { LogOut, Menu, SettingsIcon, X } from "lucide-react-native";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type MoreMenuProps = {};

export default function HamburgerMenu({ }: MoreMenuProps) {
    const [menuVisible, setMenuVisible] = useState(false);
    const { signOut } = useAuth();
    const insets = useSafeAreaInsets();

    function closeMenu() {
        setMenuVisible(false);
    }

    async function handleSignOut() {
        try {
            await signOut();
            closeMenu();
        } catch (error) {
            console.error("Could not sign out:", error);
        }
    }

    return (
        <>
            {/* More menu button to open menu */}
            {!menuVisible && (
                <Pressable
                    onPress={() => setMenuVisible(true)}
                    hitSlop={10}
                    accessibilityRole="button"
                    accessibilityLabel="Open navigation menu"
                    accessibilityState={{ expanded: menuVisible }}>
                    <Menu size={25} strokeWidth={2} color={colors.text} />
                </Pressable>
            )}

            <Modal
                animationType="fade"
                transparent={true}
                visible={menuVisible}
                onRequestClose={closeMenu}
                statusBarTranslucent={true}
            >
                <View style={styles.menuModal}>
                    <Pressable
                        onPress={closeMenu}
                        style={styles.invisibleBackdrop}
                        accessibilityLabel="Close navigation menu"
                    />
                    {/* Menu with more options  */}
                    <View style={[
                        styles.menu,
                        { top: insets.top + spacing.lg, right: spacing.lg }
                    ]}>
                        <View style={styles.menuHeader}>
                            <Pressable
                                onPress={closeMenu}
                                hitSlop={8}
                                accessibilityRole="button"
                                accessibilityLabel="Close navigation menu">
                                <X size={25} color={colors.text} />
                            </Pressable>
                        </View>

                        <View style={styles.divider} />
                        {/* Settings */}
                        <Link href="/(app)/settings" asChild>
                            <Pressable style={styles.menuOption} onPress={closeMenu}>
                                <SettingsIcon size={22} color={colors.text} />
                                <Text style={styles.menuText}>Settings</Text>
                            </Pressable>
                        </Link>
                        {/* Sign out */}
                        <Pressable
                            onPress={handleSignOut}
                            style={styles.menuOption}
                            accessibilityRole="button"
                            accessibilityLabel="Sign out"
                        >
                            <LogOut size={22} color={colors.text} />
                            <Text style={styles.menuText}>Sign out</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    menuModal: {
        flex: 1,
    },
    invisibleBackdrop: {
        ...StyleSheet.absoluteFill,
        backgroundColor: "rgba(72, 57, 57, 0.15)",
    },
    menu: {
        position: "absolute",
        backgroundColor: colors.background,
        borderWidth: 2,
        borderRadius: radii.md,
        borderColor: colors.border,
        padding: spacing.md,
        width: 250,
        elevation: 6,
        gap: spacing.xs,
    },
    menuHeader: {
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
        minHeight: 32,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: spacing.xs,
    },
    menuText: {
        ...typography.body,
        color: colors.text,
        includeFontPadding: false,
    },
    menuOption: {
        minHeight: 48,
        alignItems: "center",
        flexDirection: "row",
        gap: spacing.md,
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.sm,
    },
});
