// Page for a specific task (id)

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";
import { ScreenContainer } from "react-native-screens";

export default function TaskEntry() {
    <ScreenContainer>
        <ScreenHeader title="<task name>" variant="page" leftAction={<BackButton />} rightAction={<MoreMenu />} />
    </ScreenContainer>
}