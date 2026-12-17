// Personal data & data export

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function DataSettings() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Data & storage" variant="page" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}