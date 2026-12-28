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
import { Link, router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";

export default function JournalScreen() {
    const { session } = useAuth();
    const userId = session?.user.id;
    const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Refetch journal items after a router.dismissTo (replacing useEffect)
    useFocusEffect(
        useCallback(() => {
            if (!userId) return;

            async function fetchEntries() {
                try {
                    setIsLoading(true);
                    setError(null);

                    const data = await getJournalEntries(userId!);
                    setJournalEntries(data);
                } catch (error) {
                    setError("Failed to fetch journal entries.");
                    console.error("Failed to fetch journal entries:", error);
                } finally {
                    setIsLoading(false);
                }
            }

            fetchEntries();
        }, [userId])
    );

    function redirectCreate() {
        router.push("/(app)/(tabs)/journal/create")
    }

    return (
        <ScreenContainer scrollable={false}>
            <ScreenHeader title="Journal" variant="page" rightAction={<AddButton onPress={redirectCreate} />} />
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
                !isLoading && !error && journalEntries.length !== 0 && (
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
            {
                !isLoading && !error && journalEntries.length === 0 && (
                    <View style={styles.container}>
                        <Text style={styles.infoText}>You have no journal entries yet!<br />
                            Create your first one using the button below and it will show up here.
                        </Text>
                        <Link href={{
                            pathname: "/(app)/(tabs)/journal/create",
                        }}>
                            <Pressable style={[globalStyles.button, globalStyles.buttonPrimary]}>
                                <Text>
                                    New journal entry
                                </Text>
                            </Pressable>
                        </Link>
                    </View>
                )
            }

        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: spacing.sm,
        gap: spacing.lg
    },
    infoText: {
        lineHeight: 20,
        width: '80%',
        alignSelf: 'center'
    }
});