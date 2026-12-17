// Tasks overview page

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";

export default function TasksScreen() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Tasks" variant="page" rightAction={<AddButton />} />
        </ScreenContainer>
    );
}