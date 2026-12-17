// Page for a specific cycle entry (id)

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";
import { ScreenContainer } from "react-native-screens";

export default function CycleEntry() {
    <ScreenContainer>
        <ScreenHeader title="Cycle entry" variant="detail" leftAction={<BackButton />} rightAction={<MoreMenu />} />
    </ScreenContainer>
}