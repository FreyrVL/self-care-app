// Journal entry overview page

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";
import JournalEntryCard from "@/components/ui/JournalEntryCard";
import { useAuth } from "@/contexts/AuthContext";
import { getJournalEntries } from "@/services/journalService";
import { spacing } from "@/theme";
import { JournalEntry } from "@/types/journal";
import { useEffect, useState } from "react";
import { FlatList } from "react-native";

export default function JournalScreen() {
    const { session } = useAuth();
    const userId = session?.user.id;
    const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);

    useEffect(() => {
        if (!userId) return;

        const fetchEntries = async () => {
            try {
                const data = await getJournalEntries(userId);
                setJournalEntries(data);
            } catch (error) {
                console.error("Failed to fetch entries:", error);
            }
        };

        fetchEntries();
    }, [userId]);

    return (
        <ScreenContainer>
            <ScreenHeader title="Journal" variant="page" rightAction={<AddButton />} />
            <FlatList
                contentContainerStyle={{
                    gap: spacing.md
                }}
                data={journalEntries}
                renderItem={({ item }) => (
                    <JournalEntryCard title={item.title || ""} content={item.content} id={item.id} />
                )}
                keyExtractor={(item) => item.id.toString()}
            />
        </ScreenContainer>
    );
}