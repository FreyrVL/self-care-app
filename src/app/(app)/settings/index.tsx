// Main settings menu

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function SettingsScreen() {
    <ScreenContainer>
        <ScreenHeader title="Settings" variant="page" leftAction={<BackButton />} />
    </ScreenContainer>
}