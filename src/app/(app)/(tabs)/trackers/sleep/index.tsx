// Overview of recent sleep records/last night's record

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";
import BackButton from "@/components/ui/BackButton";

export default function SleepScreen() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Sleep" variant="detail" leftAction={<BackButton />} rightAction={<AddButton />} />
        </ScreenContainer>
    );
}