// Overview of reward history (redeemed rewards)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function RewardHistory() {
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Rewards history" variant="page" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}