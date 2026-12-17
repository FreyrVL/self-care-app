// Overview of recent sleep records/last night's record

import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function SleepScreen() {
    <ScreenContainer>
        <ScreenHeader title="Sleep" variant="detail" leftAction={<BackButton />} rightAction={<AddButton />} />
    </ScreenContainer>
}