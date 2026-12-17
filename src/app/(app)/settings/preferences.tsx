// General app preferences

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function PreferencesSettings() {
    <ScreenContainer>
        <ScreenHeader title="Preferences" variant="page" leftAction={<BackButton />} />
    </ScreenContainer>
}