import AsyncStorage from "@react-native-async-storage/async-storage";

// Save preferences with userid attached in case a different person logs in
function getPreferencesKey(userId: string) {
    return `user_preferences_${userId}`;
}

export type UserPreferences = {
    dailyReminderEnabled: boolean;
    dailyReminderTime: string;
};

export const defaultPreferences: UserPreferences = {
    // Reminders not enabled by default
    dailyReminderEnabled: false,
    // Reminder time set to 20:00 in the evening by default
    dailyReminderTime: "20:00",
};

// Load preferences from local storage
export async function getPreferences(userId: string): Promise<UserPreferences> {
    try {
        const storedPreferences = await AsyncStorage.getItem(getPreferencesKey(userId));

        // Use defaults if user hasn't set any preferences yet
        if (storedPreferences === null) {
            return defaultPreferences;
        }

        return {
            ...defaultPreferences,
            ...JSON.parse(storedPreferences),
        };
    } catch (error) {
        console.error("Could not load preferences:", error);
        return defaultPreferences;
    }
}

// Save preferences to local storage
export async function savePreferences(userId: string,
    preferences: UserPreferences
): Promise<void> {
    try {
        await AsyncStorage.setItem(
            getPreferencesKey(userId),
            JSON.stringify(preferences)
        );
    } catch (error) {
        console.error("Could not save preferences:", error);
        throw error;
    }
}
