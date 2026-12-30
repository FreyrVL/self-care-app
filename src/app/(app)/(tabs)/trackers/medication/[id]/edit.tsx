// Page to edit a specific medication (id)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function MedicationEntryEdit() {
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Edit" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}