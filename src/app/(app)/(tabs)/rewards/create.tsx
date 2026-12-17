// Page for creating a new reward

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function RewardCreate() {
    <ScreenContainer>
        <ScreenHeader title="New reward" variant="page" leftAction={<BackButton />} />
    </ScreenContainer>
}