// Account related settings

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function AccountSettings() {
    <ScreenContainer>
        <ScreenHeader title="Account" variant="page" leftAction={<BackButton />} />
    </ScreenContainer>
}