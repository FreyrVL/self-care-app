
import { colors, radii, spacing, typography } from "@/theme";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

type DeleteConfirmationProps = {
    typeOfDeletion: string;
    visible: boolean;
    onCancel: () => void;
    onConfirm: () => void;
}

export default function DeleteConfirmation({ typeOfDeletion, visible, onCancel, onConfirm }: DeleteConfirmationProps) {
    return (
        <>
            <Modal
                animationType="fade"
                transparent={true}
                visible={visible}
                onRequestClose={onCancel}
            >
                <View style={styles.menuModal}
                    accessibilityRole="alert"
                    accessibilityViewIsModal={true}>
                    {/* Invisible backdrop to darken screen when menu open & to close menu if tapped */}
                    <Pressable
                        onPress={onCancel}
                        style={styles.invisibleBackdrop}
                    />

                    {/* Cancel/confirm dialog for deleting an entry */}
                    <View style={styles.menu}
                    >
                        <View style={styles.menuHeader}>
                            <Text style={styles.menuTitle}>
                                Are you sure you want to delete this {typeOfDeletion}?
                            </Text>
                        </View>

                        <View style={styles.buttonGroup}>
                            <Pressable
                                accessibilityRole="button"
                                accessibilityLabel="Cancel deletion"
                                onPress={onCancel}
                                style={[styles.cancelDelete, styles.button]}
                            >
                                <Text style={styles.cancelText}>No, cancel</Text>
                            </Pressable>
                            <Pressable
                                accessibilityRole="button"
                                accessibilityLabel={`Confirm deletion of ${typeOfDeletion}`}
                                style={[styles.confirmDelete, styles.button]}
                                onPress={onConfirm}>
                                <Text style={styles.confirmText}>Yes, delete</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    menuModal: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    invisibleBackdrop: {
        ...StyleSheet.absoluteFill,
        backgroundColor: "rgba(72, 57, 57, 0.15)",
    },
    menu: {
        backgroundColor: colors.background,
        borderWidth: 2,
        borderRadius: radii.sm,
        borderColor: colors.border,
        padding: spacing.lg,
        width: 220,
        elevation: 6,
        gap: spacing.lg
    },
    menuHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    menuTitle: {
        ...typography.body,
        fontSize: 14,
        fontWeight: '600',
        color: colors.text,
        textAlign: 'center'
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
    button: {
        paddingVertical: spacing.sm,
        justifyContent: 'center',
        borderRadius: radii.full,
        alignItems: 'center',
        paddingHorizontal: spacing.md
    },
    confirmDelete: {
        borderColor: colors.success,
        backgroundColor: `${colors.success}33`,
        borderWidth: 2,

    },
    cancelDelete: {
        borderColor: colors.error,
        backgroundColor: `${colors.error}33`,
        borderWidth: 2,
    },
    confirmText: {
        ...typography.label,

    },
    cancelText: {
        ...typography.label
    },
    buttonGroup: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    }
});
