// Page for adding a new journal entry

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";


export default function JournalEntryCreate() {
    return (
        <ScreenContainer>
            <ScreenHeader title="New journal entry" variant="page" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}