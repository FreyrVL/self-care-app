// Journal entry overview page

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";
import { useAuth } from "@/contexts/AuthContext";
import { getJournalEntries } from "@/services/journalService";
import { JournalEntry } from "@/types/journal";
import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";

type ItemProps = {
    title: string;
    content: string;
};

const JournalItem = ({ title, content }: ItemProps) => (
    <View>
        <Text>{title}</Text>
        <Text>{content}</Text>
    </View>
);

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
                data={journalEntries}
                renderItem={({ item }) => (
                    <JournalItem title={item.title || ""} content={item.content} />
                )}
                keyExtractor={(item) => item.id.toString()}
            />
        </ScreenContainer>
    );
}
