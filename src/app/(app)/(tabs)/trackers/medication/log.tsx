// Page for logging a medication dose taken

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function MedicationLog() {
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Log medication" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}