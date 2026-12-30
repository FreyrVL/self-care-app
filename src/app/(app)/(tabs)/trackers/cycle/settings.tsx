// Page for managing cycle tracking settings

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function CycleSettings() {
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Cycle settings" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}