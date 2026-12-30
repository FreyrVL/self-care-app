// Page for a specific journal entry (id)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import EditButton from "@/components/ui/EditButton";
import MoreMenu from "@/components/ui/MoreMenu";

import { useAuth } from "@/contexts/AuthContext";
import { deleteJournalEntry, getJournalEntry } from "@/services/journalService";
import { globalStyles } from "@/styles/globalStyles";
import { colors, radii, spacing, typography } from "@/theme";
import { JournalEntry } from "@/types/journal";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function JournalEntryDetails() {
    const { userId } = useAuth();
    const [journalEntry, setJournalEntry] = useState<JournalEntry>();
    const { id } = useLocalSearchParams<{ id: string }>();
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);

    useEffect(() => {
        if (!userId) return;

        async function fetchEntry() {
            try {
                setError(null);
                setIsLoading(true);

                const data = await getJournalEntry(userId!, id);

                setJournalEntry(data);
            } catch (error) {
                setError("Failed to fetch journal entry");
                console.error("Failed to fetch entry:", error);
            }
            finally {
                setIsLoading(false);
            }
        };
        fetchEntry();

    }, [userId, id]);

    let entryCreatedAt: Date;
    let dateString = "";

    if (journalEntry) {
        entryCreatedAt = new Date(journalEntry.created_at);
        dateString = entryCreatedAt.toLocaleDateString();
    }

    function handleEdit() {
        if (!journalEntry) return;
        router.push({
            pathname: "/(app)/(tabs)/journal/[id]/edit",
            params: { id: journalEntry.id },
        });
    }

    async function handleDelete() {
        if (!userId || !journalEntry) return;
        if (isDeleting) return;

        try {
            setIsDeleting(true);
            await deleteJournalEntry(userId, journalEntry.id);
            router.dismissTo("/(app)/(tabs)/journal");
        }
        catch (error) {
            setError("Failed to delete the journal entry");
            console.error("Failed to delete the journal entry: ", error);
        }
        finally {
            setIsDeleting(false);
        }
    }

    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Journal entry" variant="page" leftAction={<BackButton fallBackRoute={"/(app)/(tabs)/journal"} />} rightAction={<MoreMenu onDelete={handleDelete} screenCategory="journal entry" />} />
            {error && (
                <View style={globalStyles.errorContainer}>
                    <Text style={globalStyles.errorText}
                        accessibilityRole="alert"
                        accessibilityLiveRegion="polite"
                    >{error}</Text>
                </View>
            )}
            {
                isLoading && (
                    <ActivityIndicator size={'large'} color={colors.primary} />
                )
            }
            {
                !isLoading && !error && (
                    <View style={styles.container}>
                        <View style={styles.row}>
                            {journalEntry?.title && (
                                <Text style={styles.title}>{journalEntry?.title}</Text>
                            )}
                            {journalEntry && (
                                <EditButton onPress={() => { handleEdit() }} />
                            )
                            }
                        </View>
                        <Text style={styles.smallText}>{dateString}</Text>
                        <Text style={styles.content}>{journalEntry?.content}</Text>
                    </View>
                )
            }

        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        gap: spacing.md,
        borderWidth: 2,
        borderColor: colors.border,
        padding: spacing.md,
        borderRadius: radii.md,
        backgroundColor: colors.background
    },
    title: {
        ...typography.heading2
    },
    content: {
        ...typography.bodySmall
    },
    smallText: {
        ...typography.label,
        color: colors.textSecondary
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    }
});