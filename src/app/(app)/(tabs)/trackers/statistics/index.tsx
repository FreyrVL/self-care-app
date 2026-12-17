// Overview page of stats related to all trackers, overall wellbeing, ...

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function StatsScreen() {
    <ScreenContainer>
        <ScreenHeader title="Stats" variant="detail" leftAction={<BackButton />} />
    </ScreenContainer>
}