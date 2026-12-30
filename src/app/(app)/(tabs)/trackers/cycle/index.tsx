// Cycle overview page (calendar, predictions, overview, ...)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function CycleScreen() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Cycle" variant="page" leftAction={<BackButton />} />

        </ScreenContainer>
    );
}