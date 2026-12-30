// Page for recording a cycle entry (events, symptoms, details,...)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function CycleLog() {
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Log cycle" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}