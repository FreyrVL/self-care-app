
import { supabase } from "@/lib/supabase";
import { colors, radii, spacing, typography } from "@/theme";
import { Link } from "expo-router";
import { LogOut, Menu, SettingsIcon, X } from "lucide-react-native";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import DeleteConfirmation from "./DeleteConfirmation";

type MoreMenuProps = {
    // Let the parent screen handle the deletion

}

export default function HamburgerMenu({ }: MoreMenuProps) {
    const [menuVisible, setMenuVisible] = useState(false);
    const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);

    function closeMenu() {
        // Close the more menu
        setMenuVisible(false);
    }

    function handleDelete() {
        // Close the more menu so we have one modal open at a time
        setMenuVisible(false);
        // Open the delete confirm modal
        setDeleteDialogVisible(true);
    }
    function cancelDelete() {
        // Close the delete confirm modal
        setDeleteDialogVisible(false);
    }
    function confirmDelete() {
        // Close the delete confirm modal
        setDeleteDialogVisible(false);
        // Let the parent handle the confirmed deletion
    }

    async function signOut() {
        await supabase.auth.signOut();
    }

    return (
        <>
            {/* More menu button to open menu */}
            {!menuVisible && (
                <Pressable onPress={() => setMenuVisible(true)}>
                    <Menu size={20} color={colors.text} />
                </Pressable>
            )}

            <Modal
                animationType="fade"
                transparent={true}
                visible={menuVisible}
                onRequestClose={closeMenu}
            >
                <View style={styles.menuModal}>
                    {/* Invisible backdrop to darken screen when menu open & to close menu if tapped */}
                    <Pressable
                        onPress={closeMenu}
                        style={styles.invisibleBackdrop}
                    />

                    {/* Menu box with more menu options */}
                    <View style={styles.menu}>
                        <View style={styles.menuHeader}>
                            <Pressable onPress={closeMenu}>
                                <X size={20} color={colors.text} />
                            </Pressable>
                        </View>

                        <View style={styles.divider} />
                        <Link href={"/(app)/settings"}>
                            <Pressable style={styles.menuOption}>
                                <SettingsIcon size={15} />
                                <Text style={styles.menuText}>Settings</Text>
                            </Pressable>
                        </Link>

                        <Pressable onPress={signOut} style={styles.menuOption}>
                            <LogOut size={15} />
                            <Text style={styles.menuText}>Sign out</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
            {
                deleteDialogVisible && (
                    <DeleteConfirmation typeOfDeletion={"journal"}
                        visible={true}
                        onCancel={cancelDelete}
                        onConfirm={confirmDelete} />
                )
            }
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
        top: spacing.xxxl,
        right: spacing.sm,
        backgroundColor: colors.background,
        borderWidth: 2,
        borderRadius: radii.sm,
        borderColor: colors.border,
        padding: spacing.md,
        width: 220,
        elevation: 6,
    },
    menuHeader: {
        flexDirection: "row",
        justifyContent: 'flex-end',
        alignItems: "flex-end",
    },
    menuTitle: {
        ...typography.heading3,
        fontSize: 14,
        fontWeight: '600',
        color: colors.text,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: spacing.sm,
    },
    menuText: {
        ...typography.bodySmall,
        color: colors.text,
        includeFontPadding: false,
    },
    menuOption: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: spacing.xs,
    },
});
