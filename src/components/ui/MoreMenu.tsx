
import { colors, radii, spacing, typography } from "@/theme";
import { Ellipsis, X } from "lucide-react-native";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import DeleteButton from "./DeleteButton";
import DeleteConfirmation from "./DeleteConfirmation";

type MoreMenuProps = {
    // Let the parent screen handle the deletion
    onDelete: () => void;
    screenCategory:
    | "journal entry"
    | "check-in"
    | "task"
    | "reward"
    | "cycle entry"
    | "sleep entry";
}

export default function MoreMenu({ onDelete, screenCategory }: MoreMenuProps) {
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
        onDelete();
    }

    return (
        <>
            {/* More menu button to open menu */}
            {!menuVisible && (
                <Pressable
                    onPress={() => setMenuVisible(true)}
                    accessibilityRole="button"
                    accessibilityLabel="More options"
                    accessibilityHint="Opens additional actions"
                    accessibilityState={{ expanded: menuVisible }}>
                    <Ellipsis
                        size={20}
                        color={colors.text}
                        accessibilityRole="button"
                        accessibilityLabel="Close menu" />
                </Pressable>
            )}

            <Modal
                animationType="fade"
                transparent={true}
                visible={menuVisible}
                onRequestClose={closeMenu}
                accessibilityViewIsModal={true}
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
                            <Text style={styles.menuTitle}>
                                More options
                            </Text>

                            <Pressable onPress={closeMenu}>
                                <X size={20} color={colors.text} />
                            </Pressable>
                        </View>

                        <View style={styles.divider} />

                        <DeleteButton onPress={handleDelete} text={screenCategory} />

                        <Text style={styles.menuText}>
                            More options coming soon
                        </Text>
                    </View>
                </View>
            </Modal>
            {
                deleteDialogVisible && (
                    <DeleteConfirmation typeOfDeletion={screenCategory}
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
        top: spacing.xl,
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
        alignItems: "center",
        justifyContent: "space-between",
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
    },
});
