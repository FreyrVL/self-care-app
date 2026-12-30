// Page for creating a new reward

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function RewardCreate() {
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="New reward" variant="page" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}