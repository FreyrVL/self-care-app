// Overview of hydration entry history

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function HydrationHistory() {
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Hydration history" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}