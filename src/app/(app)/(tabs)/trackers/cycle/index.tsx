// Cycle overview page (calendar, predictions, overview, ...)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";

export default function CycleScreen() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Cycle" variant="detail" leftAction={<BackButton />} rightAction={<MoreMenu />} />
        </ScreenContainer>
    );
}