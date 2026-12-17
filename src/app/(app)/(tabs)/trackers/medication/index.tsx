// Medication dashboard

import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function MedicationScreen() {
    <ScreenContainer>
        <ScreenHeader title="Medication" variant="detail" leftAction={<BackButton />} rightAction={<AddButton />} />
    </ScreenContainer>
}