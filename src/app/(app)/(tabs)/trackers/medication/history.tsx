// Overview of medication history (taken on time, which meds, how many, when, ...)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function MedicationHistory() {
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Medication history" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}