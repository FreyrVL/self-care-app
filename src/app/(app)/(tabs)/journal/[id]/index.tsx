// Page for a specific journal entry (id)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";

export default function JournalEntry() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Journal entry" variant="page" leftAction={<BackButton />} rightAction={<MoreMenu />} />
        </ScreenContainer>
    );
}