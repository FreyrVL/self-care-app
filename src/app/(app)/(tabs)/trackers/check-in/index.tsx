// Page to create a new check-in entry

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoodPicker from "@/components/ui/MoodPicker";
import NumberPicker from "@/components/ui/NumberPicker";
import TagInput from "@/components/ui/TagInput";
import { spacing, typography } from "@/theme";
import { StyleSheet, Text, View } from "react-native";

export default function CheckInScreen() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Check-in" variant="detail" leftAction={<BackButton />} />
            <View style={styles.checkinForm}>
                <View style={styles.category}>
                    <Text style={styles.categoryTitle}>How are you feeling?</Text>
                    <TagInput />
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
                    <Text style={styles.categoryTitle}>Physical wellbeing</Text>
                    <NumberPicker />
                </View>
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
    }
});