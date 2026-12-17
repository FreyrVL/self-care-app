// Main settings menu

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function SettingsScreen() {
    <ScreenContainer>
        <ScreenHeader title="Settings" variant="page" leftAction={<BackButton />} />
    </ScreenContainer>
}