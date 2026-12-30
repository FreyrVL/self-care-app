// Home page/dashboard

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from '@/components/layout/ScreenHeader';
import HomeActions from '@/components/ui/HomeActions';
import IconCard from "@/components/ui/IconCard";
import { useAuth } from '@/contexts/AuthContext';
import { hasCheckedInToday } from "@/services/checkinService";
import { colors, radii, spacing, typography } from "@/theme";
import logo from "@assets/images/skjol_logo_placeholder.png";
import { Link, useFocusEffect } from "expo-router";
import { Bed, ChartLine, Droplet, FaceSlightlySmiling, Heart, Pill } from "lucide-react-native";
import { useCallback, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
    const [checkedInToday, setCheckedInToday] = useState<boolean>(false);
    const { signOut, session } = useAuth();
    const [error, setError] = useState<string>();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const userId = session?.user.id;
    const [greeting, setGreeting] = useState<string>("");
    const userName = session?.user.user_metadata["display_name"];
    const [menuIsVisible, setMenuIsVisible] = useState<boolean>(false);

    useFocusEffect(
        useCallback(() => {
            getGreeting();
            (async () => {
                try {
                    setIsLoading(true);
                    setCheckedInToday(await hasCheckedInToday(userId!));
                } catch (error) {
                    setError("Problem getting check-in status for today");
                } finally {
                    setIsLoading(false);
                }
            })();
        }, [userId])
    );

    // Calculates appropriate user greeting based on time of day
    function getGreeting() {
        const today = new Date(Date.now());
        const currentTimeInMinutes = today.getHours() * 60 + today.getMinutes();
        const startOfMorning = 5 * 60 + 0;      // 5:00
        const endOfMorning = 11 * 60 + 59;      // 11:59
        const startOfAfternoon = 12 * 60 + 0;   // 12:00
        const endOfAfternoon = 17 * 60 + 59;    // 17:59
        const startOfEvening = 18 * 60 + 0;     // 18:00
        const endOfEvening = 4 * 60 + 59;       // 4:59

        if (currentTimeInMinutes >= startOfMorning && currentTimeInMinutes <= endOfMorning) setGreeting("Good morning, " + userName);
        if (currentTimeInMinutes >= startOfAfternoon && currentTimeInMinutes <= endOfAfternoon) setGreeting("Good afternoon, " + userName);
        if (currentTimeInMinutes >= startOfEvening || currentTimeInMinutes <= endOfEvening) setGreeting("Good evening, " + userName);
    }

    return (
        <>
            <ScreenContainer>
                <ScreenHeader title='Skjól' variant='home' rightAction={<HomeActions />} />
                <Text style={styles.greeting}>
                    {greeting}
                </Text>
                <View style={styles.homeContainer}>
                    <Image
                        style={styles.logo}
                        source={logo}
                    />
                    {
                        !checkedInToday && !isLoading ?
                            <View style={styles.checkinContainer}>
                                <Text style={styles.checkinTitle}>How are you feeling today?</Text>
                                <Text style={styles.checkinText}>Take a moment to check-in with yourself.</Text>
                                <Link asChild={true} href={"/(app)/(tabs)/trackers/check-in"}>
                                    <Pressable style={styles.checkinButton}>
                                        <Heart size={12} color={colors.backgroundAlt} />
                                        <Text style={styles.checkinButtonText}>Start daily check-in</Text>
                                    </Pressable>
                                </Link>
                            </View> : null
                    }

                    {/* Quick access to the different trackers */}
                    <Text style={styles.category}>Quick log</Text>
                    <View>
                        <View style={styles.cardsContainer}>
                            <IconCard
                                columns={3}
                                title="Check-in"
                                icon={<FaceSlightlySmiling size={25} />}
                                link={"/(app)/(tabs)/trackers/check-in"} />
                            <IconCard
                                columns={3}
                                title="Cycle"
                                icon={<Droplet size={25} fill={colors.error} />}
                                link={"/(app)/(tabs)/trackers/cycle"} />
                            <IconCard
                                columns={3}
                                title="Hydration"
                                icon={<Droplet size={25} />}
                                link={"/(app)/(tabs)/trackers/hydration"} />
                            <IconCard
                                columns={3}
                                title="Medication"
                                icon={<Pill size={25} />}
                                link={"/(app)/(tabs)/trackers/medication"} />
                            <IconCard
                                columns={3}
                                title="Sleep"
                                icon={<Bed size={25} />}
                                link={"/(app)/(tabs)/trackers/sleep"} />
                            <IconCard
                                columns={3}
                                title="Stats"
                                icon={<ChartLine size={25} />}
                                link={"/(app)/(tabs)/trackers/statistics"} />
                        </View>
                    </View>
                </View>
            </ScreenContainer>
        </>
    );
}

const styles = StyleSheet.create({
    homeContainer: {
        flex: 1,
    },
    logo: {
        aspectRatio: '1',
        width: 120,
        height: 120,
        alignSelf: 'center'
    },
    checkinContainer: {
        borderWidth: 2,
        borderColor: colors.border,
        padding: spacing.md,
        borderRadius: radii.md,
        marginTop: spacing.md
    },
    checkinTitle: {
        ...typography.heading2,
        color: colors.text
    },
    checkinText: {
        ...typography.bodySmall,
        color: colors.text
    },
    checkinButton: {
        backgroundColor: colors.secondary,
        padding: spacing.sm,
        borderRadius: radii.full,
        marginTop: spacing.sm,
        justifyContent: 'center',
        flexDirection: 'row',
        gap: spacing.xs,
    },
    checkinButtonText: {
        ...typography.label,
        color: colors.backgroundAlt
    },
    category: {
        ...typography.heading2,
        marginTop: spacing.sm
    },
    cardsContainer: {
        flex: 1,
        alignContent: 'space-around',
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: spacing.sm,
        gap: spacing.md
    },
    greeting: {
        ...typography.heading2,
        color: colors.text,
        marginBottom: spacing.sm
    }
});
