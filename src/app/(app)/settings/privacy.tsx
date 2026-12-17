// Privacy & biometric settings

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function PrivacySettings() {
    <ScreenContainer>
        <ScreenHeader title="Privacy & security" variant="page" leftAction={<BackButton />} />
    </ScreenContainer>
}