// Page for a specific sleep entry (id)

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";
import { ScreenContainer } from "react-native-screens";

export default function SleepEntry() {
    <ScreenContainer>
        <ScreenHeader title="Sleep entry" variant="detail" leftAction={<BackButton />} rightAction={<MoreMenu />} />
    </ScreenContainer>
}