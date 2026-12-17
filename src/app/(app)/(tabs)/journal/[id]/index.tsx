// Page for a specific journal entry (id)

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";
import { ScreenContainer } from "react-native-screens";

export default function JournalEntry() {
    <ScreenContainer>
        <ScreenHeader title="Journal entry" variant="page" leftAction={<BackButton />} rightAction={<MoreMenu />} />
    </ScreenContainer>
}