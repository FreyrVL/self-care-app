// Rewards overview page

import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";
import { ScreenContainer } from "react-native-screens";

export default function RewardsScreen() {
    <ScreenContainer>
        <ScreenHeader title="Rewards" variant="page" rightAction={<AddButton />} />
    </ScreenContainer>
}