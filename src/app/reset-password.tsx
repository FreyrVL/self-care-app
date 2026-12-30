
import ScreenContainer from "@/components/layout/ScreenContainer";
import { supabase } from "@/lib/supabase";
import { globalStyles } from "@/styles/globalStyles";
import { colors, radii, spacing } from "@/theme";
import logo from "@assets/images/skjol_logo_placeholder.png";
import * as Linking from "expo-linking";
import { Link, router } from "expo-router";
import { KeyRound, Mail } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
    Image,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export default function ResetPasswordScreen() {
    // Input focus state
    const [emailIsFocused, setEmailIsFocused] = useState(false);
    const [passIsFocused, setPassIsFocused] = useState(false);
    const [confirmPassIsFocused, setConfirmPassIsFocused] = useState(false);

    // Input state
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Screen state
    const [isRecovery, setIsRecovery] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [authError, setAuthError] = useState("");
    const [authMessage, setAuthMessage] = useState("");

    // Validation errors
    const [errors, setErrors] = useState({
        email: "",
        password: "",
        confirmPassword: "",
    });

    // Handle the recovery link sent by Supabase
    useEffect(() => {
        async function handleRecoveryUrl(url: string) {
            try {
                const parsedUrl = new URL(url);
                const code = parsedUrl.searchParams.get("code");

                if (code) {
                    const { error } =
                        await supabase.auth.exchangeCodeForSession(code);

                    if (error) {
                        setAuthError(
                            "This password reset link is invalid or has expired."
                        );
                        return;
                    }

                    setIsRecovery(true);
                    setAuthError("");
                    return;
                }

                // Support token-based recovery links as well
                const hashParams = new URLSearchParams(
                    parsedUrl.hash.replace(/^#/, "")
                );

                const accessToken = hashParams.get("access_token");
                const refreshToken = hashParams.get("refresh_token");

                if (accessToken && refreshToken) {
                    const { error } = await supabase.auth.setSession({
                        access_token: accessToken,
                        refresh_token: refreshToken,
                    });

                    if (error) {
                        setAuthError(
                            "This password reset link is invalid or has expired."
                        );
                        return;
                    }

                    setIsRecovery(true);
                    setAuthError("");
                }
            } catch (error) {
                console.error("Could not process password reset link:", error);
                setAuthError(
                    "Something went wrong while opening your reset link."
                );
            }
        }

        // Listen for incoming recovery links
        const urlSubscription = Linking.addEventListener("url", ({ url }) => {
            handleRecoveryUrl(url);
        });

        // Check whether the app was opened through a recovery link
        Linking.getInitialURL().then(url => {
            if (url) {
                handleRecoveryUrl(url);
            }
        });

        // Listen for Supabase password recovery events
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(event => {
            if (event === "PASSWORD_RECOVERY") {
                setIsRecovery(true);
                setAuthError("");
            }
        });

        return () => {
            urlSubscription.remove();
            subscription.unsubscribe();
        };
    }, []);

    // Validation
    function validateEmail() {
        if (!email.trim()) {
            return "Please enter your email.";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return "Please enter a valid email address.";
        }

        return "";
    }

    function validatePassword() {
        if (!password) {
            return "Please enter a password.";
        }

        if (password.length < 8) {
            return "Password must be at least 8 characters.";
        }

        if (
            !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])\S{8,}$/.test(
                password
            )
        ) {
            return "Password must contain an uppercase letter, a lowercase letter, a number, and a special character.";
        }

        return "";
    }

    function validateConfirmPassword() {
        if (!confirmPassword) {
            return "Please confirm your password.";
        }

        if (password !== confirmPassword) {
            return "Passwords do not match.";
        }

        return "";
    }

    // Request a password reset email
    async function requestPasswordReset() {
        const emailError = validateEmail();

        setErrors({
            email: emailError,
            password: "",
            confirmPassword: "",
        });

        setAuthError("");
        setAuthMessage("");

        if (emailError) {
            return;
        }

        setIsSubmitting(true);

        try {
            const redirectTo = Linking.createURL("reset-password");

            const { error } = await supabase.auth.resetPasswordForEmail(
                email.trim(),
                {
                    redirectTo,
                }
            );

            if (error) {
                setAuthError(
                    "Unable to send the reset email. Please try again."
                );
                return;
            }

            setAuthMessage(
                "If an account exists with this email address, you will receive a password reset link shortly. Please check your inbox."
            );
        } catch (error) {
            console.error("Password reset request failed:", error);
            setAuthError("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    // Update the password
    async function updatePassword() {
        const passwordError = validatePassword();
        const confirmPasswordError = validateConfirmPassword();

        setErrors({
            email: "",
            password: passwordError,
            confirmPassword: confirmPasswordError,
        });

        setAuthError("");
        setAuthMessage("");

        if (passwordError || confirmPasswordError) {
            return;
        }

        setIsSubmitting(true);

        try {
            const { error } = await supabase.auth.updateUser({
                password,
            });

            if (error) {
                setAuthError(
                    "Unable to update your password. Please try again."
                );
                return;
            }

            setAuthMessage("Your password has been updated successfully!");
            setPassword("");
            setConfirmPassword("");
        } catch (error) {
            console.error("Password update failed:", error);
            setAuthError("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <ScreenContainer>
            <View style={globalStyles.authContent}>
                {/* Logo */}
                <Image
                    style={globalStyles.image}
                    source={logo}
                    resizeMode="contain"
                />

                {/* Heading */}
                <Text style={globalStyles.authHeading}>
                    {isRecovery
                        ? "Choose a new password"
                        : "Reset your password"}
                </Text>

                <Text style={globalStyles.authSubtitle}>
                    {isRecovery
                        ? "Choose a new password for your account."
                        : "Enter your email address and we will send you a reset link."}
                </Text>

                {authMessage ? (
                    /* Success message */
                    <View style={styles.successCard}>
                        <Text style={globalStyles.successMessageTitle}>
                            {isRecovery ? "All done!" : "Check your inbox"}
                        </Text>

                        <Text style={styles.successMessageText}>
                            {authMessage}
                        </Text>

                        <Pressable
                            style={StyleSheet.flatten([
                                globalStyles.button,
                                globalStyles.buttonPrimary,
                                styles.successButton,
                            ])}
                            onPress={() => router.replace("/login")}
                            accessibilityRole="button"
                        >
                            <Text style={globalStyles.buttonText}>
                                Back to login
                            </Text>
                        </Pressable>
                    </View>
                ) : (
                    /* Form */
                    <View style={globalStyles.authForm}>
                        {!isRecovery ? (
                            <>
                                {/* Email */}
                                <View
                                    style={[
                                        globalStyles.inputContainer,
                                        emailIsFocused &&
                                        globalStyles.inputFocused,
                                    ]}
                                >
                                    <Mail
                                        size={20}
                                        color={colors.textSecondary}
                                        accessible={false}
                                    />

                                    <TextInput
                                        style={globalStyles.input}
                                        placeholder="Enter your email"
                                        placeholderTextColor={colors.text}
                                        value={email}
                                        autoComplete="email"
                                        inputMode="email"
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                        accessibilityLabel="Email address"
                                        accessibilityHint="Enter your email address"
                                        onFocus={() =>
                                            setEmailIsFocused(true)
                                        }
                                        onBlur={() => {
                                            setEmailIsFocused(false);
                                            setErrors(previous => ({
                                                ...previous,
                                                email: validateEmail(),
                                            }));
                                        }}
                                        onChangeText={value => {
                                            setEmail(value);
                                            setErrors(previous => ({
                                                ...previous,
                                                email: "",
                                            }));
                                            setAuthError("");
                                            setAuthMessage("");
                                        }}
                                    />
                                </View>

                                {errors.email !== "" && (
                                    <Text
                                        style={globalStyles.errorText}
                                        accessibilityRole="alert"
                                    >
                                        {errors.email}
                                    </Text>
                                )}
                            </>
                        ) : (
                            <>
                                {/* New password */}
                                <View
                                    style={[
                                        globalStyles.inputContainer,
                                        passIsFocused &&
                                        globalStyles.inputFocused,
                                    ]}
                                >
                                    <KeyRound
                                        size={20}
                                        color={colors.textSecondary}
                                        accessible={false}
                                    />

                                    <TextInput
                                        style={globalStyles.input}
                                        placeholder="New password"
                                        placeholderTextColor={colors.text}
                                        value={password}
                                        secureTextEntry
                                        autoComplete="new-password"
                                        accessibilityLabel="New password"
                                        accessibilityHint="Choose a new password"
                                        onFocus={() =>
                                            setPassIsFocused(true)
                                        }
                                        onBlur={() => {
                                            setPassIsFocused(false);
                                            setErrors(previous => ({
                                                ...previous,
                                                password: validatePassword(),
                                            }));
                                        }}
                                        onChangeText={value => {
                                            setPassword(value);
                                            setErrors(previous => ({
                                                ...previous,
                                                password: "",
                                            }));
                                            setAuthError("");
                                        }}
                                    />
                                </View>

                                {errors.password !== "" && (
                                    <Text
                                        style={globalStyles.errorText}
                                        accessibilityRole="alert"
                                    >
                                        {errors.password}
                                    </Text>
                                )}

                                {/* Confirm password */}
                                <View
                                    style={[
                                        globalStyles.inputContainer,
                                        confirmPassIsFocused &&
                                        globalStyles.inputFocused,
                                    ]}
                                >
                                    <KeyRound
                                        size={20}
                                        color={colors.textSecondary}
                                        accessible={false}
                                    />

                                    <TextInput
                                        style={globalStyles.input}
                                        placeholder="Confirm new password"
                                        placeholderTextColor={colors.text}
                                        value={confirmPassword}
                                        secureTextEntry
                                        autoComplete="new-password"
                                        accessibilityLabel="Confirm new password"
                                        accessibilityHint="Confirm your new password"
                                        onFocus={() =>
                                            setConfirmPassIsFocused(true)
                                        }
                                        onBlur={() => {
                                            setConfirmPassIsFocused(false);
                                            setErrors(previous => ({
                                                ...previous,
                                                confirmPassword:
                                                    validateConfirmPassword(),
                                            }));
                                        }}
                                        onChangeText={value => {
                                            setConfirmPassword(value);
                                            setErrors(previous => ({
                                                ...previous,
                                                confirmPassword: "",
                                            }));
                                            setAuthError("");
                                        }}
                                    />
                                </View>

                                {errors.confirmPassword !== "" && (
                                    <Text
                                        style={globalStyles.errorText}
                                        accessibilityRole="alert"
                                    >
                                        {errors.confirmPassword}
                                    </Text>
                                )}
                            </>
                        )}

                        {/* Authentication error */}
                        {authError !== "" && (
                            <Text
                                style={globalStyles.errorText}
                                accessibilityRole="alert"
                            >
                                {authError}
                            </Text>
                        )}

                        {/* Submit button */}
                        <Pressable
                            style={StyleSheet.flatten([
                                globalStyles.button,
                                globalStyles.buttonPrimary,
                            ])}
                            onPress={
                                isRecovery
                                    ? updatePassword
                                    : requestPasswordReset
                            }
                            disabled={isSubmitting}
                            accessibilityRole="button"
                            accessibilityLabel={
                                isSubmitting
                                    ? "Please wait"
                                    : isRecovery
                                        ? "Update password"
                                        : "Send password reset email"
                            }
                        >
                            <Text style={globalStyles.buttonText}>
                                {isSubmitting
                                    ? "Please wait..."
                                    : isRecovery
                                        ? "Update password"
                                        : "Send reset link"}
                            </Text>
                        </Pressable>

                        <Link href="/login" style={globalStyles.link}>
                            <Text style={globalStyles.subtitle}>
                                Back to login
                            </Text>
                        </Link>
                    </View>
                )}
            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    successCard: {
        width: "100%",
        maxWidth: 360,
        alignSelf: "center",
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.md,
        marginTop: spacing.xl,
        padding: spacing.lg,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radii.lg,
        backgroundColor: colors.backgroundAlt,
    },

    successMessageText: {
        ...globalStyles.successMessageText,
        color: colors.textSecondary,
        textAlign: "center",
        marginVertical: spacing.xs,
    },

    successButton: {
        marginTop: spacing.sm,
    },
});
