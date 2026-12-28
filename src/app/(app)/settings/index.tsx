// Main settings menu

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

import DateTimePicker from '@expo/ui/community/datetime-picker';

import { StyleSheet, Switch, Text, View } from "react-native";

import { useEffect, useState } from "react";

import { getPreferences, savePreferences, UserPreferences } from "@/services/preferencesService";
import { colors, typography } from "@/theme";


export default function SettingsScreen() {
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [preferences, setPreferences] = useState<UserPreferences>();
    const [time, setTime] = useState<Date>(new Date());
    const [remindersActive, setRemindersActive] = useState<boolean>(false);

    // Load preferences when opening page
    useEffect(() => {
        async function loadSettings() {
            const savedPreferences = await getPreferences();
            setPreferences(savedPreferences);
            setIsLoading(false);
        }

        loadSettings();
    }, []);

    async function updatePreferences(updatedPreferences: UserPreferences) {
        setPreferences(updatedPreferences);
        setError(null);

        try {
            setIsSaving(true);
            await savePreferences(updatedPreferences);
        }
        catch (error) {
            setError("Error updating preferences, please try again");
        }
        finally {
            setIsSaving(false);
        }
    }

    function handleTimeChange(selectedTime?: Date) {
        if (!selectedTime) return;

        setTime(selectedTime);

        if (preferences) {
            updatePreferences({
                ...preferences,
                dailyReminderTime: selectedTime.toISOString()
            });
        }
    }

    function handleReminderToggle(value: boolean) {
        setRemindersActive(value);

        if (preferences) {
            updatePreferences({
                ...preferences,
                dailyReminderEnabled: value
            })
        }
    }

    return (
        <ScreenContainer>
            <ScreenHeader title="Settings" variant="page" leftAction={<BackButton />} />
            <View>
                <Text style={styles.label}>Enable reminders for daily check-in</Text>
                <Switch value={remindersActive} onValueChange={(value) => {
                    handleReminderToggle(value);
                }} />
            </View>
            {
                remindersActive && (
                    <View>
                        <Text style={styles.label}>Pick a reminder time</Text>
                        <DateTimePicker
                            value={time}
                            onValueChange={(event, selectedTime) => {
                                handleTimeChange(selectedTime);
                            }}
                            mode="time"
                        />
                    </View>
                )
            }

        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    label: {
        ...typography.label,
        color: colors.text
    }
});