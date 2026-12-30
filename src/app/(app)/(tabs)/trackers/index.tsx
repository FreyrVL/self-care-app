// Trackers overview page

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import IconCard from "@/components/ui/IconCard";
import { colors, spacing } from "@/theme";
import { Bed, ChartLine, Droplet, FaceSlightlySmiling, Pill } from "lucide-react-native";
import { StyleSheet, View } from "react-native";

export default function TrackersScreen() {
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Trackers" variant="page" />

            <View style={styles.cardsContainer}>
                <IconCard
                    title="Check-in"
                    icon={<FaceSlightlySmiling size={30} />}
                    link={"/(app)/(tabs)/trackers/check-in"} columns={2} />
                <IconCard
                    title="Cycle"
                    icon={<Droplet size={30} fill={colors.error} />}
                    link={"/(app)/(tabs)/trackers/cycle"} columns={2} />
                <IconCard
                    title="Hydration"
                    icon={<Droplet size={30} />}
                    link={"/(app)/(tabs)/trackers/hydration"} columns={2} />
                <IconCard
                    title="Medication"
                    icon={<Pill size={30} />}
                    link={"/(app)/(tabs)/trackers/medication"} columns={2} />
                <IconCard
                    title="Sleep"
                    icon={<Bed size={30} />}
                    link={"/(app)/(tabs)/trackers/sleep"} columns={2} />
                <IconCard
                    title="Stats"
                    icon={<ChartLine size={30} />}
                    link={"/(app)/(tabs)/trackers/statistics"} columns={2} />
            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    cardsContainer: {
        flex: 1,
        alignContent: 'space-around',
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: spacing.sm,
        gap: spacing.md
    }
});