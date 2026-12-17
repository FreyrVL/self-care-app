// Page for creating a new task

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function TaskEntryCreate() {
    <ScreenContainer>
        <ScreenHeader title="New task" variant="page" leftAction={<BackButton />} />
    </ScreenContainer>
}