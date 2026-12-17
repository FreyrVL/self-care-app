// Overview of medication history (taken on time, which meds, how many, when, ...)

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function MedicationHistory() {
    <ScreenContainer>
        <ScreenHeader title="Medication history" variant="detail" leftAction={<BackButton />} />
    </ScreenContainer>
}