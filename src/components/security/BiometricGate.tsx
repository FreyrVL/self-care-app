import ScreenContainer from "@/components/layout/ScreenContainer";
import { useAuth } from "@/contexts/AuthContext";
import { getPreferences } from "@/services/preferencesService";
import { colors, radii, spacing, typography } from "@/theme";
import * as LocalAuthentication from "expo-local-authentication";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

type BiometricPreference = "appLockEnabled" | "cycleLockEnabled" | "journalLockEnabled";

type BiometricGateProps = {
    preference: BiometricPreference;
    children: React.ReactNode;
    title: string;
};

export default function BiometricGate({ preference, children, title }: BiometricGateProps) {
    const { userId } = useAuth();
    const [isChecking, setIsChecking] = useState(true);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [isRequired, setIsRequired] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function authenticate() {
        try {
            setIsChecking(true);
            setError(null);

            const hasHardware = await LocalAuthentication.hasHardwareAsync();
            const isEnrolled = await LocalAuthentication.isEnrolledAsync();

            if (!hasHardware || !isEnrolled) {
                setError("Biometric authentication is no longer available on this device. Please check your device security settings.");
                return;
            }

            const result = await LocalAuthentication.authenticateAsync({
                promptMessage: `Unlock ${title}`,
                cancelLabel: "Cancel",
                disableDeviceFallback: false
            });

            if (result.success) {
                setIsUnlocked(true);
            } else {
                setError(result.error === "user_cancel"
                    ? "Unlock cancelled. You can try again when you're ready."
                    : "We couldn't verify your identity. Please try again.");
            }
        } catch (error) {
            console.error("Biometric authentication failed:", error);
            setError("Biometric authentication couldn't be started.");
        } finally {
            setIsChecking(false);
        }
    }

    useEffect(() => {
        let isActive = true;

        async function checkPreference() {
            if (!userId) {
                if (isActive) {
                    setIsLoaded(true);
                    setIsChecking(false);
                }
                return;
            }

            try {
                const preferences = await getPreferences(userId);
                if (!isActive) return;

                const enabled = preferences[preference];
                setIsRequired(enabled);
                setIsLoaded(true);

                if (enabled) {
                    await authenticate();
                } else {
                    setIsUnlocked(true);
                    setIsChecking(false);
                }
            } catch (error) {
                console.error("Could not load biometric preferences:", error);
                if (isActive) {
                    setError("Couldn't check your security settings.");
                    setIsLoaded(true);
                    setIsChecking(false);
                }
            }
        }

        checkPreference();

        return () => {
            isActive = false;
        };
    }, [userId, preference, authenticate]);

    if (isLoaded && (!isRequired || isUnlocked)) {
        return <>{children}</>;
    }

    return (
        <ScreenContainer scrollable={false}>
            <View style={styles.container}>
                <Text style={styles.title}>{title} is locked</Text>
                <Text style={styles.message}>Verify your identity to continue.</Text>
                {isChecking && <ActivityIndicator size="large" color={colors.primary} accessibilityLabel={`Authenticating to unlock ${title}`} />}
                {!!error && <Text style={styles.error}>{error}</Text>}
                {isLoaded && !isChecking && (
                    <Pressable accessibilityRole="button" accessibilityLabel={`Try to unlock ${title} again`} disabled={isChecking} style={styles.button} onPress={authenticate}>
                        <Text style={styles.buttonText}>Try again</Text>
                    </Pressable>
                )}
            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center", gap: spacing.md },
    title: { ...typography.heading1, color: colors.text, textAlign: "center" },
    message: { ...typography.body, color: colors.textSecondary, textAlign: "center" },
    error: { ...typography.bodySmall, color: colors.error, textAlign: "center" },
    button: { backgroundColor: colors.primary, borderRadius: radii.full, paddingVertical: spacing.md, paddingHorizontal: spacing.xl },
    buttonText: { ...typography.button, color: colors.backgroundAlt }
});
