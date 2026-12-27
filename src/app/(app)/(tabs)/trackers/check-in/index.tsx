// Page to create a new check-in entry

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoodPicker from "@/components/ui/MoodPicker";
import NumberPicker from "@/components/ui/NumberPicker";
import TagInput from "@/components/ui/TagInput";
import { useAuth } from "@/contexts/AuthContext";
import { colors, radii, spacing, typography } from "@/theme";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CheckInScreen() {
    const { session } = useAuth();
    const [emotions, setEmotions] = useState<string[]>([]);
    const [energy, setEnergy] = useState();
    const [stress, setStress] = useState();
    const [wellbeing, setWellbeing] = useState();

    function handleCheckin() {

    }

    return (
        <ScreenContainer>
            <ScreenHeader title="Check-in" variant="detail" leftAction={<BackButton />} />
            <Text style={styles.greeting}>Hey {session!.user.user_metadata["display_name"]}, let's check-in for a moment</Text>
            <View style={styles.checkinForm}>
                <View style={styles.category}>
                    <Text style={styles.categoryTitle}>How are you feeling?</Text>
                    <TagInput value={emotions} onChange={setEmotions} />
                </View>
                <View style={styles.category}>
                    <Text style={styles.categoryTitle}>Mood</Text>
                    <MoodPicker />
                </View>
                <View style={styles.category}>
                    <Text style={styles.categoryTitle}>Energy</Text>
                    <NumberPicker />
                </View>
                <View style={styles.category}>
                    <Text style={styles.categoryTitle}>Stress</Text>
                    <NumberPicker />
                </View>
                <View style={styles.category}>
                    <Text style={styles.categoryTitle}>Physical wellbeing</Text>
                    <NumberPicker />
                </View>

                <Pressable style={styles.checkinButton}>
                    <Text style={styles.buttonText}>Check-in</Text>
                </Pressable>
            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    checkinForm: {
        gap: spacing.sm
    },
    categoryTitle: {
        ...typography.heading3
    },
    category: {
        gap: spacing.xs
    },
    greeting: {
        ...typography.heading1
    },
    checkinButton: {
        flexGrow: 0,
        backgroundColor: colors.primary,
        alignSelf: 'center',
        padding: spacing.md,
        borderRadius: radii.full,
        marginTop: spacing.sm
    },
    buttonText: {
        color: colors.text
    }
});