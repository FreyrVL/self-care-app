// Page for adding a new journal entry

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import SaveButton from "@/components/ui/SaveButton";

import { useAuth } from "@/contexts/AuthContext";
import { createJournalEntry } from "@/services/journalService";
import { colors, radii, spacing, typography } from "@/theme";
import { CreateJournalEntry } from "@/types/journal";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function JournalEntryCreate() {
    const { userId } = useAuth();

    const [titleIsFocused, setTitleIsFocused] = useState(false);
    const [contentIsFocused, setContentIsFocused] = useState(false);

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const [isSubmitting, setIsSubmitting] = useState(false);
    const saveDisabled = content.trim().length === 0;
    const [error, setError] = useState<string | null>(null);

    async function handleSave() {
        if (!userId || !content.trim()) {
            return;
        }

        setIsSubmitting(true);

        try {
            const journalEntry: CreateJournalEntry = {
                title: title.trim() || null,
                content: content.trim(),
            };
            const createdEntry = await createJournalEntry(userId, journalEntry);

            if (createdEntry) {
                router.dismissTo("/(app)/(tabs)/journal");
            }
        }
        catch (error) {
            setError("Failed to create journal entry.");
            console.log("Failed to create journal entry.");
        }
        finally {
            setIsSubmitting(false);
        }
    }

    return (
        <ScreenContainer hasTabBar>
            <View style={styles.screenContent}>
                <ScreenHeader
                    title="New journal entry"
                    variant="page"
                    leftAction={<BackButton fallBackRoute={"/(app)/(tabs)/journal"} />}
                    rightAction={<SaveButton onPress={handleSave} isSubmitting={isSubmitting} disabled={saveDisabled} />}
                />
                {error && (
                    <Text style={styles.error}
                        accessibilityRole="alert"
                        accessibilityLiveRegion="polite">
                        {error}
                    </Text>
                )}

                <View style={styles.inputGroup}>
                    <View style={[
                        styles.inputContainer,
                        titleIsFocused && styles.inputFocused
                    ]}>
                        <TextInput
                            style={styles.input}
                            placeholder="Title (optional)"
                            value={title}
                            placeholderTextColor={colors.text}
                            onFocus={() => setTitleIsFocused(true)}
                            onBlur={() => setTitleIsFocused(false)}
                            onChangeText={setTitle}
                            accessibilityHint="Enter a journal title, or leave blank"
                            accessibilityLabel="Journal title"
                        />
                    </View>

                    <View style={[
                        styles.inputContainer,
                        styles.contentContainer,
                        contentIsFocused && styles.inputFocused
                    ]}>
                        <TextInput
                            multiline
                            style={[styles.input, styles.contentInput]}
                            placeholder="A space for all your thoughts"
                            placeholderTextColor={colors.text}
                            value={content}
                            onFocus={() => setContentIsFocused(true)}
                            onBlur={() => setContentIsFocused(false)}
                            onChangeText={setContent}
                            accessibilityLabel="Journal text"
                            accessibilityHint="Type your journal entry here"
                        />
                    </View>
                </View>
            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    screenContent: {
        flex: 1,
    },

    // Inputs
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: colors.border,
        backgroundColor: colors.background,
        borderRadius: radii.md,
        paddingVertical: spacing.xs,
        paddingHorizontal: spacing.md,
        width: '100%',
    },
    inputFocused: {
        borderColor: colors.accent,
        borderWidth: 2,
    },
    inputGroup: {
        flex: 1,
        gap: spacing.sm,
    },
    contentContainer: {
        flex: 1,
        alignItems: 'stretch',
    },
    input: {
        flex: 1,
        ...typography.bodySmall,
        color: colors.text,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderWidth: 0,
    },
    contentInput: {
        textAlignVertical: 'top',
    },
    error: {
        ...typography.bodySmall,
        color: colors.error
    }
});