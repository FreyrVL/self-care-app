// Overview page for sleep history

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function SleepHistory() {
    <ScreenContainer>
        <ScreenHeader title="Sleep history" variant="detail" leftAction={<BackButton />} />
    </ScreenContainer>
}