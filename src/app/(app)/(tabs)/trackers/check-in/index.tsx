// Page to create a new check-in entry

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function CheckInScreen() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Check-in" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}