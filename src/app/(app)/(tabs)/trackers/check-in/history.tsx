// Overview of past check-in entries

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function CheckInHistory() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Check-in history" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}