// Page to create a new check-in entry

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoodPicker from "@/components/ui/MoodPicker";
import NumberPicker from "@/components/ui/NumberPicker";
import TagInput from "@/components/ui/TagInput";

import { useAuth } from "@/contexts/AuthContext";
import { createCheckin } from "@/services/checkinService";
import { colors, radii, spacing, typography } from "@/theme";
import { CreateCheckIn, Mood } from "@/types/check-in";
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

export default function CheckInScreen() {
    const { session, userId } = useAuth();
    const username = session?.user.user_metadata["display_name"] || "there";

    const [emotions, setEmotions] = useState<string[]>([]);
    const [mood, setMood] = useState<Mood | undefined>();
    const [energy, setEnergy] = useState<number | undefined>();
    const [stress, setStress] = useState<number | undefined>();
    const [wellbeing, setWellbeing] = useState<number | undefined>();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleCheckin() {
        if (!userId) return;
        if (emotions.length === 0 || !mood || !stress || !wellbeing || !energy) {
            setError("Please complete all fields before saving.");
            return
        }

        setIsSubmitting(true);

        try {
            const createCheckinData: CreateCheckIn = {
                mood: mood,
                emotions: emotions,
                energy: energy,
                stress: stress,
                physical_wellbeing: wellbeing
            }
            const data = await createCheckin(userId, createCheckinData);
            if (data) { router.dismissTo("/(app)/(tabs)/trackers/check-in/history") };
        }
        catch (error) {
            setError("Error creating a new check-in, please try again.")
            console.log("Error creating a new check-in: ", error);
        }
        finally {
            setIsSubmitting(false);
        }
    }

    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Check-in" variant="detail" leftAction={<BackButton />} />
            <Text style={styles.greeting}>Hey {username}, let&apos;s check-in for a moment</Text>
            <View style={styles.checkinForm}>
                <View style={styles.category}>
                    <Text style={styles.categoryTitle}>How are you feeling?</Text>
                    <TagInput value={emotions} onChange={setEmotions} />
                </View>
                <View style={styles.category}>
                    <Text style={styles.categoryTitle}>Mood</Text>
                    <MoodPicker value={mood} onChange={setMood} />
                </View>
                <View style={styles.category}>
                    <Text style={styles.categoryTitle}>Energy</Text>
                    <NumberPicker value={energy} onChange={setEnergy} />
                </View>
                <View style={styles.category}>
                    <Text style={styles.categoryTitle}>Stress</Text>
                    <NumberPicker value={stress} onChange={setStress} />
                </View>
                <View style={styles.category}>
                    <Text style={styles.categoryTitle}>Physical wellbeing</Text>
                    <NumberPicker value={wellbeing} onChange={setWellbeing} />
                </View>

                {isSubmitting ?
                    <ActivityIndicator size={"small"} color={colors.primary} /> :
                    <Pressable style={styles.checkinButton} onPress={handleCheckin}>
                        <Text style={styles.buttonText}>Check-in</Text>
                    </Pressable>}
            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    checkinForm: {
        gap: spacing.sm,
    },
    categoryTitle: {
        ...typography.heading3,
        color: colors.text
    },
    category: {
        gap: spacing.xs,

    },
    greeting: {
        ...typography.heading1,
        color: colors.text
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