// Page for creating a new medication

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function MedicationEntryCreate() {
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Add medication" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}