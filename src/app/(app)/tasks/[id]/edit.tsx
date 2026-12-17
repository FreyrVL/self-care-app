// Page for editing a specific task (id)

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function TaskEntryEdit() {
    <ScreenContainer>
        <ScreenHeader title="Edit task" variant="page" leftAction={<BackButton />} />
    </ScreenContainer>
}