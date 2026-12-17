// Page for a specific check-in entry (id)

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";
import { ScreenContainer } from "react-native-screens";

export default function CheckInEntry() {
    <ScreenContainer>
        <ScreenHeader title="Check-in entry" variant="detail" leftAction={<BackButton />} rightAction={<MoreMenu />} />
    </ScreenContainer>
}