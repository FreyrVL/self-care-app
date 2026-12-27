import { colors, radii, spacing, typography } from "@/theme";
import { Mood } from "@/types/check-in";
import { Cloud, CloudLightning, CloudRain, CloudSun, Sun } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function MoodPicker() {

    const [mood, setMood] = useState<Mood | null>(null);

    return (
        <>
            <View style={styles.moodpicker}>
                <Pressable style={styles.mood} onPress={() => { setMood("very_low") }}>
                    <View style={[styles.moodIcon, mood === "very_low" && styles.selectedMood]}>
                        <CloudLightning />
                    </View>
                    <Text style={styles.moodText}>Very low</Text>
                </Pressable>
                <Pressable style={styles.mood} onPress={() => { setMood("low") }}>
                    <View style={[styles.moodIcon, mood === "low" && styles.selectedMood]}>
                        <CloudRain />
                    </View>
                    <Text style={styles.moodText}>Low</Text>
                </Pressable>
                <Pressable style={styles.mood} onPress={() => { setMood("okay") }}>
                    <View style={[styles.moodIcon, mood === "okay" && styles.selectedMood]}>
                        <Cloud />
                    </View>
                    <Text style={styles.moodText}>Okay</Text>
                </Pressable>
                <Pressable style={styles.mood} onPress={() => { setMood("good") }}>
                    <View style={[styles.moodIcon, mood === "good" && styles.selectedMood]}>
                        <CloudSun />
                    </View>
                    <Text style={styles.moodText}>Good</Text>
                </Pressable>
                <Pressable style={styles.mood} onPress={() => { setMood("very_good") }}>
                    <View style={[styles.moodIcon, mood === "very_good" && styles.selectedMood]}>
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