// Page for editing a journal entry

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function JournalEntryEdit() {
    <ScreenContainer>
        <ScreenHeader title="Journal entry" variant="page" leftAction={<BackButton />} />
    </ScreenContainer>
}