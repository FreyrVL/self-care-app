// Main settings menu

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

import DateTimePicker from '@expo/ui/community/datetime-picker';

import { Platform, StyleSheet, Switch, Text, View } from "react-native";

import { useEffect, useState } from "react";

import { getPreferences, savePreferences, UserPreferences } from "@/services/preferencesService";
import { colors, spacing, typography } from "@/theme";


export default function SettingsScreen() {
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [preferences, setPreferences] = useState<UserPreferences>();
    const [time, setTime] = useState<Date>(new Date());
    const [remindersActive, setRemindersActive] = useState<boolean>(false);

    // Load preferences when opening page
    useEffect(() => {
        async function loadSettings() {
            setIsLoading(true);
            try {
                const savedPreferences = await getPreferences();
                if (savedPreferences) {
                    setPreferences(savedPreferences);
                    setTime(new Date(savedPreferences.dailyReminderTime));
                    setRemindersActive(savedPreferences.dailyReminderEnabled);
                }
            }
            catch (error) {
                setError("Couldn't load your preferences");
            }
            finally {
                setIsLoading(false);
            }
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

        const hours = String(selectedTime.getHours()).padStart(2, "0");
        const minutes = String(selectedTime.getMinutes()).padStart(2, "0");

        if (preferences) {
            updatePreferences({
                ...preferences,
                dailyReminderTime: `${hours}:${minutes}`
            });
        }
    }

    // DateTimePicker for android/ios doesn't show in browser
    // The app should normally always be used on a mobile device using the installed app,
    // However this serves as a fallback for web so there can never be no time picker
    function handleWebTimeChange(e: React.ChangeEvent<HTMLInputElement>) {
        const [hours, minutes] = e.target.value.split(":").map(Number);
        if (isNaN(hours) || isNaN(minutes)) return;

        const webtime = new Date(time);
        webtime.setHours(hours, minutes, 0, 0);
        handleTimeChange(webtime);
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
            <Text style={styles.categoryTitle}>Daily check-in</Text>
            <View style={styles.container}>
                <View style={styles.settingContainer}>
                    <Text style={styles.label}>Enable reminders for daily check-in</Text>
                    <Switch value={remindersActive} onValueChange={(value) => {
                        handleReminderToggle(value);
                    }} />
                </View>
                {
                    remindersActive && (
                        <View style={styles.settingContainer}>
                            <Text style={styles.label}>Pick a reminder time</Text>
                            {Platform.OS === "web" ? (
                                <input
                                    type="time"
                                    value={"20:00"}
                                    onChange={handleWebTimeChange}
                                />
                            ) : (
                                <DateTimePicker
                                    value={time}
                                    onValueChange={(event, timePicked) => {
                                        handleTimeChange(timePicked)
                                    }}
                                    mode="time"
                                />
                            )}
                        </View>
                    )
                }
            </View>

        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    label: {
        ...typography.label,
        color: colors.text
    },

    categoryTitle: {
        ...typography.heading2,
        color: colors.text
    },

    container: {
        flex: 1,
        gap: spacing.sm
    },
    settingContainer: {
        maxWidth: '80%',
        gap: spacing.xs
    }
});