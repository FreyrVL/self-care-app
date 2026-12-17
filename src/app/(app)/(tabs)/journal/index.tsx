// Journal entry overview page

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";

export default function JournalScreen() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Journal" variant="page" rightAction={<AddButton />} />
        </ScreenContainer>
    );
}