import { colors, spacing, typography } from "@/theme";
import { Trash } from "lucide-react-native";
import { Pressable, StyleSheet, Text } from "react-native";

type DeleteButtonProps = {
    onPress: () => void,
    text?: string
}

export default function DeleteButton({ onPress, text }: DeleteButtonProps) {
    return (
        <Pressable
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={`Delete ${text ?? "item"}`}
            onPress={onPress} style={styles.optionContainer}
            accessibilityHint="Opens a confirmation dialog"
        >
            <Trash color={colors.text} size={18} />
            {text && <Text style={styles.optionText}>Delete {text}</Text>}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    optionContainer: {
        flex: 1,
        flexDirection: 'row',
        gap: spacing.xs
    },
    optionText: {
        ...typography.bodySmall,
        color: colors.text
    }
});