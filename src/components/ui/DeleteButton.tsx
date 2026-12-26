import { colors, spacing, typography } from "@/theme";
import { Trash } from "lucide-react-native";
import { Pressable, StyleSheet, Text } from "react-native";

type DeleteButtonProps = {
    onPress: () => void
}

export default function DeleteButton({ onPress }: DeleteButtonProps) {
    return (
        <Pressable onPress={onPress} style={styles.optionContainer}>
            <Trash color={colors.text} size={18} />
            <Text style={styles.optionText}>Delete journal</Text>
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