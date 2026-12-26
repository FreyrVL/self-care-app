// Page to create a new check-in entry

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoodPicker from "@/components/ui/MoodPicker";

export default function CheckInScreen() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Check-in" variant="detail" leftAction={<BackButton />} />
            <MoodPicker />
        </ScreenContainer>
    );
}