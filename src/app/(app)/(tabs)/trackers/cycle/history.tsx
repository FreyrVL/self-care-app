// Overview of cycle entry history

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function CycleHistory() {
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Cycle history" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}