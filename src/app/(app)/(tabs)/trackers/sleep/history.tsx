// Overview page for sleep history

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function SleepHistory() {
    <ScreenContainer>
        <ScreenHeader title="Sleep history" variant="detail" leftAction={<BackButton />} />
    </ScreenContainer>
}