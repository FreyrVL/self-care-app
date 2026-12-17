// Page for creating a new task

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function TaskEntryCreate() {
    return (
        <ScreenContainer>
            <ScreenHeader title="New task" variant="page" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}