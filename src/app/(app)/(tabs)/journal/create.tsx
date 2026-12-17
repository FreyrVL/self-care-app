// Page for adding a new journal entry

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function JournalEntryCreate() {
    <ScreenContainer>
        <ScreenHeader title="New journal entry" variant="page" leftAction={<BackButton />} />
    </ScreenContainer>
}