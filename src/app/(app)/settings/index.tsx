// Main settings menu

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

import DateTimePicker from "@react-native-community/datetimepicker";

import { useEffect, useState } from "react";
import { ActivityIndicator, Platform, Pressable, StyleSheet, Switch, Text, View } from "react-native";

import { useAuth } from "@/contexts/AuthContext";
import { cancelDailyCheckinReminder, scheduleDailyCheckinReminder } from "@/services/notificationService";
import { getPreferences, savePreferences, UserPreferences } from "@/services/preferencesService";
import { colors, radii, spacing, typography } from "@/theme";

export default function SettingsScreen() {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [preferences, setPreferences] = useState<UserPreferences>();
    const { userId } = useAuth();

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
            } catch (error) {
                console.error("Could not load preferences:", error);
                setError("Couldn't load your preferences");
            } finally {
                setIsLoading(false);
            }
        }

        loadSettings();
    }, [userId]);

    async function updatePreferences(updatedPreferences: UserPreferences) {
        setError(null);

        if (!userId) {
            setError("Please log in again to update your preferences.");
            return false;
        }

        setIsSaving(true);

        try {
            if (updatedPreferences.dailyReminderEnabled) {
                const result = await scheduleDailyCheckinReminder(
                    updatedPreferences.dailyReminderTime
                );

                if (!result.scheduled) {
                    if (result.reason === "unsupported") {
                        setError("Notifications are not available on this platform.");
                    } else {
                        setError("Notifications are disabled. Please allow notifications in your device settings to enable reminders.");
                    }
                    return false;
                }
            } else {
                await cancelDailyCheckinReminder();
            }

            await savePreferences(userId, updatedPreferences);
            setPreferences(updatedPreferences);
            return true;
        } catch (error) {
            console.error("Could not update preferences:", error);
            setError("Error updating preferences, please try again.");
            return false;
        } finally {
            setIsSaving(false);
        }
    }

    function getPickerDate(time: string): Date {
        const [hours, minutes] = time.split(":").map(Number);
        const date = new Date();
        date.setHours(hours, minutes, 0, 0);
        return date;
    }

    async function handleTimeChange(selectedTime?: Date) {
        setShowTimePicker(false);
        if (!selectedTime || !preferences) return;

        const hours = String(selectedTime.getHours()).padStart(2, "0");
        const minutes = String(selectedTime.getMinutes()).padStart(2, "0");

        await updatePreferences({
            ...preferences,
            dailyReminderTime: `${hours}:${minutes}`
        });
    }

    function handleWebTimeChange(e: React.ChangeEvent<HTMLInputElement>) {
        const [hours, minutes] = e.target.value.split(":").map(Number);
        if (isNaN(hours) || isNaN(minutes) || !preferences) return;

        const webtime = new Date();
        webtime.setHours(hours, minutes, 0, 0);
        handleTimeChange(webtime);
    }

    async function handleReminderToggle(value: boolean) {
        if (!preferences || isSaving) return;

        setError(null);

        if (value) {
            // Request permission and schedule the reminder, but let the user
            // choose when to open the time picker.
            const result = await scheduleDailyCheckinReminder(preferences.dailyReminderTime);

            if (!result.scheduled) {
                if (result.reason === "unsupported") {
                    setError("Notifications are not available on this platform.");
                } else {
                    setError("Notifications are disabled. Please allow notifications in your device settings to enable reminders.");
                }
                return;
            }

            const enabledPreferences = { ...preferences, dailyReminderEnabled: true };
            try {
                setIsSaving(true);
                await savePreferences(userId!, enabledPreferences);
                setPreferences(enabledPreferences);
            } catch (error) {
                console.error("Could not enable reminders:", error);
                setError("Couldn't enable reminders. Please try again.");
            } finally {
                setIsSaving(false);
            }
        } else {
            await updatePreferences({
                ...preferences,
                dailyReminderEnabled: false
            });
            setShowTimePicker(false);
        }
    }

    return (
        <ScreenContainer>
            <ScreenHeader title="Settings" variant="page" leftAction={<BackButton />} />
            <Text style={styles.categoryTitle}>Daily check-in</Text>
            {error && (
                <Text style={styles.error}
                    accessibilityRole="alert"
                    accessibilityLiveRegion="polite">
                    {error}
                </Text>
            )}

            {isLoading ? (
                <ActivityIndicator size="large" color={colors.primary} />
            ) : (
                <View style={styles.container}>
                    <View style={styles.settingContainer}>
                        <Text style={styles.label}>Enable reminders for daily check-in</Text>
                        <Switch
                            accessibilityLabel="Toggle for daily check-in reminders"
                            accessibilityHint="Turns daily check-in reminders on or off"
                            disabled={isLoading || isSaving}
                            value={preferences?.dailyReminderEnabled ?? false}
                            onValueChange={handleReminderToggle}
                        />
                    </View>

                    {preferences?.dailyReminderEnabled && (
                        <View style={styles.settingContainer}>
                            <Text style={styles.label}>Reminder time</Text>
                            {Platform.OS === "web" ? (
                                <input
                                    type="time"
                                    value={preferences.dailyReminderTime}
                                    onChange={handleWebTimeChange}
                                    disabled={isLoading || isSaving}
                                />
                            ) : (
                                <>
                                    <Pressable
                                        style={styles.timeButton}
                                        onPress={() => setShowTimePicker(true)}
                                        disabled={isLoading || isSaving}
                                        accessibilityRole="button"
                                        accessibilityLabel={`Reminder time ${preferences.dailyReminderTime}. Tap to change.`}
                                    >
                                        <Text style={styles.timeButtonText}>{preferences.dailyReminderTime}</Text>
                                    </Pressable>
                                    {showTimePicker && (
                                        <DateTimePicker
                                            value={getPickerDate(preferences.dailyReminderTime)}
                                            mode="time"
                                            onValueChange={(event, selectedTime) => {
                                                if (selectedTime) {
                                                    handleTimeChange(selectedTime);
                                                }
                                            }}
                                        />
                                    )}
                                </>
                            )}
                        </View>
                    )}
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
        maxWidth: "80%",
        gap: spacing.xs
    },
    timeButton: {
        alignSelf: "flex-start",
        borderWidth: 1,
        borderColor: colors.primary,
        borderRadius: radii.md,
        backgroundColor: colors.backgroundAlt,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        minWidth: 100,
        alignItems: "center"
    },
    timeButtonText: {
        ...typography.body,
        color: colors.text
    },
    error: {
        ...typography.bodySmall,
        color: colors.error
    }
});
