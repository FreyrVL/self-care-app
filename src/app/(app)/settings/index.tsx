// Main settings menu

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

import { DateTimePicker } from '@expo/ui/community/datetime-picker';

import { ActivityIndicator, Platform, StyleSheet, Switch, Text, View } from "react-native";

import { useEffect, useState } from "react";

import { useAuth } from "@/contexts/AuthContext";
import { cancelDailyCheckinReminder, scheduleDailyCheckinReminder } from "@/services/notificationService";
import { getPreferences, savePreferences, UserPreferences } from "@/services/preferencesService";
import { colors, spacing, typography } from "@/theme";


export default function SettingsScreen() {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [preferences, setPreferences] = useState<UserPreferences>();
    const { userId } = useAuth();

    // Load preferences when opening page
    useEffect(() => {
        async function loadSettings() {
            if (!userId) {
                setIsLoading(false);
                return;
            }

            try {
                setIsLoading(true);
                const savedPreferences = await getPreferences(userId);
                if (savedPreferences) {
                    setPreferences(savedPreferences);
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
    }, [userId]);


    async function updatePreferences(
        updatedPreferences: UserPreferences
    ) {
        setError(null);

        if (!userId) {
            setError("Please log in again to update your preferences.");
            return;
        }

        setIsSaving(true);

        try {
            if (updatedPreferences.dailyReminderEnabled) {
                const result = await scheduleDailyCheckinReminder(
                    updatedPreferences.dailyReminderTime
                );

                if (!result.scheduled) {
                    if (result.reason === "unsupported") {
                        setError(
                            "Notifications are not available on this platform."
                        );
                    } else {
                        setError(
                            "Notifications are disabled. Please allow notifications in your device settings to enable reminders."
                        );
                    }

                    return;
                }
            } else {
                await cancelDailyCheckinReminder();
            }

            await savePreferences(userId, updatedPreferences);

            setPreferences(updatedPreferences);

        } catch (error) {
            console.error("Could not update preferences:", error);

            setError(
                "Error updating preferences, please try again."
            );
        } finally {
            setIsSaving(false);
        }
    }


    function handleTimeChange(selectedTime?: Date) {
        if (!selectedTime) return;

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

        const webtime = new Date();
        webtime.setHours(hours, minutes, 0, 0);
        handleTimeChange(webtime);
    }

    function handleReminderToggle(value: boolean) {
        if (preferences) {
            updatePreferences({
                ...preferences,
                dailyReminderEnabled: value
            })
        }
    }

    function getPickerDate(time: string): Date {
        const [hours, minutes] = time.split(":").map(Number);

        const date = new Date();
        date.setHours(hours, minutes, 0, 0);

        return date;
    }

    return (
        <ScreenContainer>
            <ScreenHeader title="Settings" variant="page" leftAction={<BackButton />} />
            <Text style={styles.categoryTitle}>Daily check-in</Text>
            {error && (
                <Text style={{ color: colors.error }}
                    accessibilityRole="alert"
                    accessibilityLiveRegion="polite">
                    {error}
                </Text>
            )}
            {isLoading ? <ActivityIndicator size="large" color={colors.primary} /> : (
                <View style={styles.container}>
                    <View style={styles.settingContainer}>
                        <Text style={styles.label}>Enable reminders for daily check-in</Text>
                        <Switch
                            accessibilityLabel="Toggle for daily check-in reminders"
                            accessibilityHint="Turns daily check-in reminders on or off"
                            disabled={isLoading || isSaving}
                            value={preferences?.dailyReminderEnabled ?? false}
                            onValueChange={(value) => {
                                handleReminderToggle(value);
                            }} />
                    </View>
                    {
                        preferences?.dailyReminderEnabled && (
                            <View style={styles.settingContainer}>
                                <Text style={styles.label}>Pick a reminder time</Text>
                                {Platform.OS === "web" ? (
                                    <input
                                        type="time"
                                        value={preferences.dailyReminderTime}
                                        onChange={handleWebTimeChange}
                                        disabled={isLoading || isSaving}
                                    />
                                ) : (
                                    <DateTimePicker
                                        disabled={isLoading || isSaving}
                                        value={getPickerDate(preferences.dailyReminderTime)}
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
            )}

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