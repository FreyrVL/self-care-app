// Page for adding a new journal entry

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import SaveButton from "@/components/ui/SaveButton";

import { useAuth } from "@/contexts/AuthContext";
import { editJournalEntry, getJournalEntry } from "@/services/journalService";
import { colors, radii, spacing, typography } from "@/theme";
import { EditJournalEntry, JournalEntry } from "@/types/journal";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, TextInput, View } from "react-native";

export default function JournalEntryEdit() {
    const { id } = useLocalSearchParams<{ id: string }>();

    const { userId } = useAuth();

    const [titleIsFocused, setTitleIsFocused] = useState(false);
    const [contentIsFocused, setContentIsFocused] = useState(false);

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const [journalEntry, setJournalEntry] = useState<JournalEntry | undefined>(undefined);
    const saveDisabled = content.trim().length === 0;
    const [error, setError] = useState<string | null>(null);

    async function handleSave() {
        if (!userId || !content.trim()) {
            return;
        }

        setIsSubmitting(true);

        try {
            const journalEntry: EditJournalEntry = {
                title: title.trim() || null,
                content: content.trim(),
            };
            const editedEntry = await editJournalEntry(userId, id, journalEntry);

            if (editedEntry) {
                router.dismissTo({
                    pathname: "/(app)/(tabs)/journal/[id]",
                    params: { id: id }
                });
            }
        }
        catch (error) {
            setError("Failed to edit journal entry.");
            console.log("Failed to edit journal entry.");
        }
        finally {
            setIsSubmitting(false);
        }
    }

    useEffect(() => {
        if (!userId || !id) return;

        async function fetchEntry() {
            try {
                const data = await getJournalEntry(userId!, id);
                setJournalEntry(data);

                setTitle(data.title ?? '');
                setContent(data.content);

            } catch (error) {
                setError("Failed to fetch journal entry.");
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        }

        fetchEntry();
    }, [userId, id]);

    return (
        <ScreenContainer hasTabBar>
            <View style={styles.screenContent}>
                <ScreenHeader
                    title="Edit journal entry"
                    variant="page"
                    leftAction={<BackButton fallBackRoute={"/(app)/(tabs)/journal"} />}
                    rightAction={<SaveButton onPress={handleSave} isSubmitting={isSubmitting} disabled={saveDisabled} />}
                />

                {isLoading ? (
                    <ActivityIndicator
                        size="large"
                        color={colors.primary}
                    />
                ) : (
                    <View style={styles.inputGroup}>
                        <View style={[
                            styles.inputContainer,
                            titleIsFocused && styles.inputFocused
                        ]}>
                            <TextInput
                                style={styles.input}
                                placeholder="Title (optional)"
                                placeholderTextColor={colors.text}
                                value={title}
                                onFocus={() => setTitleIsFocused(true)}
                                onBlur={() => setTitleIsFocused(false)}
                                onChangeText={setTitle}
                                accessibilityLabel="Journal title"
                                accessibilityHint="Type a new journal title here, or leave blank"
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
                                accessibilityHint="Change your journal entry's text here"
                            />
                        </View>
                    </View>
                )}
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
        borderRadius: radii.md,
        paddingVertical: spacing.xs,
        paddingHorizontal: spacing.md,
        width: '100%',
        backgroundColor: colors.background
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
});