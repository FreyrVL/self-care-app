// Journal entry overview page

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";
import JournalEntryCard from "@/components/ui/JournalEntryCard";
import { useAuth } from "@/contexts/AuthContext";
import { getJournalEntries } from "@/services/journalService";
import { globalStyles } from "@/styles/globalStyles";
import { colors, spacing } from "@/theme";
import { JournalEntry } from "@/types/journal";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

export default function JournalScreen() {
    const { session } = useAuth();
    const userId = session?.user.id;
    const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!userId) return;
        setError(null);

        const fetchEntries = async () => {
            try {
                const data = await getJournalEntries(userId);
                setJournalEntries(data);
            } catch (error) {
                setError("Failed to fetch journal entries.");
                console.error("Failed to fetch entries:", error);
            }
            finally {
                setIsLoading(false);
            }
        };

        setIsLoading(true);
        fetchEntries();

    }, [userId]);

    return (
        <ScreenContainer scrollable={false}>
            <ScreenHeader title="Journal" variant="page" rightAction={<AddButton />} />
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
                !isLoading && (
                    <FlatList
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{
                            gap: spacing.md
                        }}
                        data={journalEntries}
                        renderItem={({ item }) => (
                            <JournalEntryCard entry={item} />
                        )}
                        keyExtractor={(item) => item.id.toString()}
                    />
                )
            }

        </ScreenContainer>
    );
}