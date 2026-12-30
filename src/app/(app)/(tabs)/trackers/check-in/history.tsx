// Overview of past check-in entries

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import CheckinEntryCard from "@/components/ui/CheckinEntryCard";

import { useAuth } from "@/contexts/AuthContext";
import { getCheckins } from "@/services/checkinService";
import { globalStyles } from "@/styles/globalStyles";
import { colors, spacing } from "@/theme";
import { CheckIn } from "@/types/check-in";
import { Link, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";

export default function CheckInHistory() {
    const { session } = useAuth();
    const userId = session?.user.id;
    const [checkins, setCheckins] = useState<CheckIn[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Refresh when returning to this screen so new check-ins show up
    useFocusEffect(useCallback(() => {
        async function fetchCheckins() {
            if (!userId) { setIsLoading(false); return; }

            setIsLoading(true);
            setError(null);

            try {
                const data = await getCheckins(userId);
                setCheckins(data);
            } catch (error) {
                console.error("Could not load check-in history:", error);
                setError("Your check-in history couldn't be loaded.");
            } finally {
                setIsLoading(false);
            }
        }

        fetchCheckins();
    }, [userId])
    );

    return (
        <ScreenContainer>
            <ScreenHeader title="Check-in history" variant="detail" leftAction={<BackButton />} />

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
                !isLoading && !error && checkins.length !== 0 && (
                    <FlatList
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{
                            gap: spacing.md
                        }}
                        data={checkins}
                        renderItem={({ item }) => (
                            <CheckinEntryCard checkin={item} />
                        )}
                        keyExtractor={(item) => item.id.toString()}
                    />
                )
            }
            {
                !isLoading && !error && checkins.length === 0 && (
                    <View style={styles.container}>
                        <Text style={styles.infoText}>You have no check-in entries yet!<br />
                            Create your first one using the button below and it will show up here.
                        </Text>
                        <Link href={{
                            pathname: "/(app)/(tabs)/trackers/check-in",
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