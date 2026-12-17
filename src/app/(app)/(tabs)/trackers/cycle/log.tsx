// Page for recording a cycle entry (events, symptoms, details,...)

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function CycleLog() {
    <ScreenContainer>
        <ScreenHeader title="Log cycle" variant="detail" leftAction={<BackButton />} />
    </ScreenContainer>
}