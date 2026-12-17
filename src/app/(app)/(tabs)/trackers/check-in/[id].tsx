// Page for a specific check-in entry (id)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";

export default function CheckInEntry() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Check-in entry" variant="detail" leftAction={<BackButton />} rightAction={<MoreMenu />} />
        </ScreenContainer>
    );
}