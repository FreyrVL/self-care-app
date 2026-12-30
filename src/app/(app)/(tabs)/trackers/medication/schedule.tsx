// Overview of daily/weekly/monthly medication schedule

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function MedicationSchedule() {
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Medication schedule" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}