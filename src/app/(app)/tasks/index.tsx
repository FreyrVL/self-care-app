// Tasks overview page

import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";
import { ScreenContainer } from "react-native-screens";

export default function TasksScreen() {
    <ScreenContainer>
        <ScreenHeader title="Tasks" variant="page" rightAction={<AddButton />} />
    </ScreenContainer>
}