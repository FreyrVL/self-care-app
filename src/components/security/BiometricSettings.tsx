import { useAuth } from "@/contexts/AuthContext";
import { getPreferences, savePreferences, UserPreferences } from "@/services/preferencesService";
import { colors, radii, spacing, typography } from "@/theme";
import * as LocalAuthentication from "expo-local-authentication";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Switch, Text, View } from "react-native";

export default function BiometricSettings() {
    const { userId } = useAuth();
    const [preferences, setPreferences] = useState<UserPreferences>();
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isActive = true;

        async function loadSettings() {
            if (!userId) {
                setIsLoading(false);
                return;
            }

            try {
                const saved = await getPreferences(userId);
                if (isActive) setPreferences(saved);
            } catch (error) {
                console.error("Could not load biometric settings:", error);
                if (isActive) setError("Couldn't load biometric settings.");
            } finally {
                if (isActive) setIsLoading(false);
            }
        }

        loadSettings();
        return () => { isActive = false; };
    }, [userId]);

    async function handleToggle(key: "appLockEnabled" | "cycleLockEnabled" | "journalLockEnabled", value: boolean) {
        if (!userId || !preferences || isSaving) return;

        setError(null);

        if (value) {
            try {
                const hasHardware = await LocalAuthentication.hasHardwareAsync();
                const isEnrolled = await LocalAuthentication.isEnrolledAsync();

                if (!hasHardware || !isEnrolled) {
                    setError("Set up fingerprint or face unlock in your device settings before enabling this option.");
                    return;
                }

                const result = await LocalAuthentication.authenticateAsync({
                    promptMessage: "Confirm your identity to enable this lock",
                    cancelLabel: "Cancel",
                    disableDeviceFallback: false
                });

                if (!result.success) {
                    setError("Authentication wasn't completed, so this lock wasn't enabled.");
                    return;
                }
            } catch (error) {
                console.error("Could not verify biometric availability:", error);
                setError("Biometric authentication isn't available right now.");
                return;
            }
        }

        const updated: UserPreferences = { ...preferences, [key]: value };

        try {
            setIsSaving(true);
            await savePreferences(userId, updated);
            setPreferences(updated);
        } catch (error) {
            console.error("Could not save biometric settings:", error);
            setError("Couldn't save this setting. Please try again.");
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Privacy & security</Text>
            <Text style={styles.description}>
                Choose whether to protect the app or private sections with your device&apos;s biometric or screen-lock authentication. All locks are off by default.
            </Text>

            {isLoading ? (
                <ActivityIndicator color={colors.primary} accessibilityLabel="Loading privacy settings" />
            ) : (
                <>
                    <SettingRow
                        label="Lock the whole app"
                        description="Ask for authentication when opening Skjól."
                        value={preferences?.appLockEnabled ?? false}
                        disabled={isSaving || !preferences}
                        onChange={value => handleToggle("appLockEnabled", value)}
                    />
                    <SettingRow
                        label="Lock Cycle"
                        description="Protect your period and symptom logs."
                        value={preferences?.cycleLockEnabled ?? false}
                        disabled={isSaving || !preferences}
                        onChange={value => handleToggle("cycleLockEnabled", value)}
                    />
                    <SettingRow
                        label="Lock Journal"
                        description="Protect your personal journal entries."
                        value={preferences?.journalLockEnabled ?? false}
                        disabled={isSaving || !preferences}
                        onChange={value => handleToggle("journalLockEnabled", value)}
                    />
                </>
            )}

            {isSaving && <ActivityIndicator size="small" color={colors.primary} accessibilityLabel="Saving privacy settings" />}
            {!!error && <Text style={styles.error} accessibilityRole="alert">{error}</Text>}
        </View>
    );
}

type SettingRowProps = {
    label: string;
    description: string;
    value: boolean;
    disabled: boolean;
    onChange: (value: boolean) => void;
};

function SettingRow({ label, description, value, disabled, onChange }: SettingRowProps) {
    return (
        <View style={styles.row}>
            <View style={styles.textGroup}>
                <Text style={styles.label}>{label}</Text>
                <Text style={styles.description}>{description}</Text>
            </View>
            <Switch
                value={value}
                onValueChange={onChange}
                disabled={disabled}
                accessibilityRole="switch"
                accessibilityLabel={label}
                accessibilityHint={description}
                accessibilityState={{ checked: value, disabled }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { backgroundColor: colors.backgroundAlt, borderWidth: 1, borderColor: colors.border, borderRadius: radii.md, padding: spacing.base, gap: spacing.md, marginTop: spacing.xl },
    heading: { ...typography.heading2, color: colors.text },
    description: { ...typography.bodySmall, color: colors.textSecondary },
    row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.md },
    textGroup: { flex: 1, gap: spacing.xs },
    label: { ...typography.body, color: colors.text },
    error: { ...typography.bodySmall, color: colors.error }
});
