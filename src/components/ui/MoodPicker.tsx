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
            <View style={styles.moodpicker}>
                <Pressable style={styles.mood} onPress={() => {
                    onChange("very_low");
                }}>
                    <View style={[styles.moodIcon, value === "very_low" && styles.selectedMood]}>
                        <CloudLightning />
                    </View>
                    <Text style={styles.moodText}>Very low</Text>
                </Pressable>
                <Pressable style={styles.mood} onPress={() => { onChange("low") }}>
                    <View style={[styles.moodIcon, value === "low" && styles.selectedMood]}>
                        <CloudRain />
                    </View>
                    <Text style={styles.moodText}>Low</Text>
                </Pressable>
                <Pressable style={styles.mood} onPress={() => { onChange("okay") }}>
                    <View style={[styles.moodIcon, value === "okay" && styles.selectedMood]}>
                        <Cloud />
                    </View>
                    <Text style={styles.moodText}>Okay</Text>
                </Pressable>
                <Pressable style={styles.mood} onPress={() => { onChange("good") }}>
                    <View style={[styles.moodIcon, value === "good" && styles.selectedMood]}>
                        <CloudSun />
                    </View>
                    <Text style={styles.moodText}>Good</Text>
                </Pressable>
                <Pressable style={styles.mood} onPress={() => { onChange("very_good") }}>
                    <View style={[styles.moodIcon, value === "very_good" && styles.selectedMood]}>
                        <Sun />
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
        borderRadius: radii.md
    },
    mood: {
        alignItems: "center",
        flex: 1,
    },
    moodText: {
        ...typography.label,
        fontSize: 10,
        color: colors.text,
        wordWrap: 'wrap',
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