// Overview page with details for a specific medication (id)

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function MedicationEntry() {
    <ScreenContainer>
        <ScreenHeader title={'<medication name>'} variant="detail" leftAction={<BackButton />} />
    </ScreenContainer>
}