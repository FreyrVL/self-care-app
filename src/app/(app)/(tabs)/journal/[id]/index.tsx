// Page for a specific journal entry (id)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";
import { useAuth } from "@/contexts/AuthContext";
import { getJournalEntry } from "@/services/journalService";
import { globalStyles } from "@/styles/globalStyles";
import { colors, radii, spacing, typography } from "@/theme";
import { JournalEntry } from "@/types/journal";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function JournalEntryDetails() {
    const { session } = useAuth();
    const userId = session?.user.id;
    const [journalEntry, setJournalEntry] = useState<JournalEntry>();
    const { id } = useLocalSearchParams<{ id: string }>();
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!userId) return;
        setError(null);

        const fetchEntry = async () => {
            try {
                const data = await getJournalEntry(userId, id);
                setJournalEntry(data);
            } catch (error) {
                setError("Failed to fetch journal entry");
                console.error("Failed to fetch entry:", error);
            }
            finally {
                setIsLoading(false);
            }
        };

        setIsLoading(true);
        fetchEntry();

    }, [userId, id]);

    var entryCreatedAt: Date;
    var dateString = "";

    if (journalEntry) {
        entryCreatedAt = new Date(journalEntry.created_at);
        dateString = entryCreatedAt.toLocaleDateString();
    }

    return (
        <ScreenContainer>
            <ScreenHeader title="Journal entry" variant="page" leftAction={<BackButton />} rightAction={<MoreMenu />} />
            {error && (
                <View style={globalStyles.errorContainer}>
                    <Text style={globalStyles.errorText}>{error}</Text>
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
                        {journalEntry?.title && (
                            <Text style={styles.title}>{journalEntry?.title}</Text>
                        )}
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
        borderRadius: radii.md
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
    }
});