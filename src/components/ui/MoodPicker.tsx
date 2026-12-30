import { colors, radii, spacing, typography } from "@/theme";
import { Mood } from "@/types/check-in";
import { Cloud, CloudLightning, CloudRain, CloudSun, Sun } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

type TagInputProps = {
    value: string | undefined,
    onChange: (mood: Mood) => void
}

export default function MoodPicker({ value, onChange }: TagInputProps) {
    return (
        <>
            <View
                style={styles.moodpicker}
                accessibilityRole="radiogroup"
                accessibilityLabel="Select your mood">
                <Pressable
                    accessibilityRole="radio"
                    accessibilityState={{
                        checked: value === "very_low"
                    }}
                    accessibilityLabel="Very low"
                    style={styles.mood}
                    onPress={() => {
                        onChange("very_low");
                    }}>
                    <View style={[styles.moodIcon, value === "very_low" && styles.selectedMood]}>
                        <CloudLightning color={colors.text} />
                    </View>
                    <Text style={styles.moodText}>Very low</Text>
                </Pressable>
                <Pressable
                    accessibilityRole="radio"
                    accessibilityState={{
                        checked: value === "low"
                    }}
                    accessibilityLabel="Low"
                    style={styles.mood}
                    onPress={() => { onChange("low") }}>
                    <View style={[styles.moodIcon, value === "low" && styles.selectedMood]}>
                        <CloudRain color={colors.text} />
                    </View>
                    <Text style={styles.moodText}>Low</Text>
                </Pressable>
                <Pressable
                    accessibilityRole="radio"
                    accessibilityState={{
                        checked: value === "okay"
                    }}
                    accessibilityLabel="Okay"
                    style={styles.mood}
                    onPress={() => { onChange("okay") }}>
                    <View style={[styles.moodIcon, value === "okay" && styles.selectedMood]}>
                        <Cloud color={colors.text} />
                    </View>
                    <Text style={styles.moodText}>Okay</Text>
                </Pressable>
                <Pressable
                    accessibilityRole="radio"
                    accessibilityState={{
                        checked: value === "good"
                    }}
                    accessibilityLabel="Good"
                    style={styles.mood}
                    onPress={() => { onChange("good") }}>
                    <View style={[styles.moodIcon, value === "good" && styles.selectedMood]}>
                        <CloudSun color={colors.text} />
                    </View>
                    <Text style={styles.moodText}>Good</Text>
                </Pressable>
                <Pressable
                    accessibilityRole="radio"
                    accessibilityState={{
                        checked: value === "very_good"
                    }}
                    accessibilityLabel="Very good"
                    style={styles.mood}
                    onPress={() => { onChange("very_good") }}>
                    <View style={[styles.moodIcon, value === "very_good" && styles.selectedMood]}>
                        <Sun color={colors.text} />
                    </View>
                    <Text style={styles.moodText}>Very good</Text>
                </Pressable>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    moodpicker: {
        borderWidth: 2,
        borderColor: colors.border,
        padding: spacing.sm,
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        borderRadius: radii.md,
        backgroundColor: colors.background
    },
    mood: {
        alignItems: "center",
        flex: 1,
    },
    moodText: {
        ...typography.label,
        fontSize: 10,
        color: colors.text,
        textAlign: 'center'
    },
    moodIcon: {
        padding: spacing.sm,
        borderRadius: radii.sm
    },
    selectedMood: {
        backgroundColor: colors.primary,
        borderRadius: radii.sm
    }
});