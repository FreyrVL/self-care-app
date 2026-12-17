// Overview page with details for a specific medication (id)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function MedicationEntry() {
    return (
        <ScreenContainer>
            <ScreenHeader title={'<medication name>'} variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}