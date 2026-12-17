// Medication dashboard

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";
import BackButton from "@/components/ui/BackButton";

export default function MedicationScreen() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Medication" variant="detail" leftAction={<BackButton />} rightAction={<AddButton />} />
        </ScreenContainer>
    );
}