// Page for customising companion's appearance

import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function CompanionCustomise() {
    <ScreenContainer>
        <ScreenHeader title="Customise" variant="detail" leftAction={<BackButton />} rightAction={<AddButton />} />
    </ScreenContainer>
}