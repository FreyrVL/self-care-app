// Page for editing a journal entry

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function JournalEntryEdit() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Journal entry" variant="page" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}