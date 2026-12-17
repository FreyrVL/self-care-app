// Page for a specific reward (id)

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";
import { ScreenContainer } from "react-native-screens";

export default function Reward() {
    <ScreenContainer>
        <ScreenHeader title="<reward name>" variant="page" leftAction={<BackButton />} rightAction={<MoreMenu />} />
    </ScreenContainer>
}