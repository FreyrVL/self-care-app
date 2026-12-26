import { colors, radii, spacing, typography } from "@/theme";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function NumberPicker() {
    const [number, setNumber] = useState<number | null>(null);
    const numberOptions = [1, 2, 3, 4, 5];

    return (
        <>
            <View style={styles.numberpicker}>
                {numberOptions.map((option) => (
                    <Pressable key={option} style={styles.number} onPress={() => { setNumber(option) }}>
                        <Text style={[styles.numberText, number === option && styles.selectedNumber]}>{option}</Text>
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
        borderRadius: radii.md
    },
    number: {
        alignItems: "center",
        flex: 1,
    },
    numberText: {
        ...typography.label,
        color: colors.text,
        wordWrap: 'wrap',
        textAlign: 'center',
        padding: spacing.sm,
        borderRadius: radii.full,
        aspectRatio: '1'
    },
    selectedNumber: {
        backgroundColor: colors.primary,
        color: colors.background
    }
});