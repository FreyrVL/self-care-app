// Overview page of stats related to all trackers, overall wellbeing, ...

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function StatsScreen() {
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Stats" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}