// Page for a specific journal entry (id)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";
import { useAuth } from "@/contexts/AuthContext";
import { getJournalEntry } from "@/services/journalService";
import { colors, radii, spacing, typography } from "@/theme";
import { JournalEntry } from "@/types/journal";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function JournalEntryDetails() {
    const { session } = useAuth();
    const userId = session?.user.id;
    const [journalEntry, setJournalEntry] = useState<JournalEntry>();
    const { id } = useLocalSearchParams<{ id: string }>();

    useEffect(() => {
        if (!userId) return;

        const fetchEntry = async () => {
            try {
                const data = await getJournalEntry(userId, id);
                setJournalEntry(data);
            } catch (error) {
                console.error("Failed to fetch entry:", error);
            }
        };

        fetchEntry();
    }, [userId]);
    return (
        <ScreenContainer>
            <ScreenHeader title="Journal entry" variant="page" leftAction={<BackButton />} rightAction={<MoreMenu />} />
            <SafeAreaView style={[styles.container]}>
                <Text style={styles.title}>{journalEntry?.title}</Text>
                <Text style={styles.content}>{journalEntry?.content}</Text>
            </SafeAreaView>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    container: {
        height: '100%',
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
    }
});