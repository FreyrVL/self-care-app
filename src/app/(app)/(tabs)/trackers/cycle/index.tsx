// Cycle overview page (calendar, predictions, overview, ...)

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";
import { ScreenContainer } from "react-native-screens";

export default function CycleScreen() {
    <ScreenContainer>
        <ScreenHeader title="Cycle" variant="detail" leftAction={<BackButton />} rightAction={<MoreMenu />} />
    </ScreenContainer>
}