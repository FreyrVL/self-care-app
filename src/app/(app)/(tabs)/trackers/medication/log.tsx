// Page for logging a medication dose taken

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function MedicationLog() {
    <ScreenContainer>
        <ScreenHeader title="Log medication" variant="detail" leftAction={<BackButton />} />
    </ScreenContainer>
}