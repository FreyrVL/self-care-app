// Page for creating a new medication

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function MedicationEntryCreate() {
    <ScreenContainer>
        <ScreenHeader title="Add medication" variant="detail" leftAction={<BackButton />} />
    </ScreenContainer>
}