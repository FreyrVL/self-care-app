import { colors, radii, spacing, typography } from "@/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";

type NumberPickerProps = {
    value: number | undefined,
    onChange: (number: number) => void
}

const numberOptions = [1, 2, 3, 4, 5];

export default function NumberPicker({ value, onChange }: NumberPickerProps) {
    return (
        <>
            <View
                style={styles.numberpicker}
                accessibilityRole="radiogroup"
                accessibilityLabel="Select a rating from 1 to 5">
                {numberOptions.map((option) => (
                    <Pressable
                        key={option}
                        accessibilityState={{
                            checked: value === option
                        }}
                        accessibilityLabel={`Level ${option} out of 5`}
                        style={styles.number}
                        onPress={() => { onChange(option) }}>
                        <Text style={[styles.numberText, value === option && styles.selectedNumber]}>{option}</Text>
                    </Pressable>
                ))}
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    numberpicker: {
        borderWidth: 2,
        borderColor: colors.border,
        padding: spacing.xs,
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        borderRadius: radii.md,
        backgroundColor: colors.background
    },
    number: {
        alignItems: "center",
        flex: 1,
    },
    numberText: {
        ...typography.label,
        color: colors.text,
        textAlign: 'center',
        padding: spacing.sm,
        borderRadius: radii.full,
        aspectRatio: 1
    },
    selectedNumber: {
        backgroundColor: colors.primary,
        color: colors.background
    }
});