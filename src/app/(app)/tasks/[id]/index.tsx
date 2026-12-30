// Page for a specific task (id)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";

export default function TaskEntry() {
    function handleDelete() {
        // placeholder event handler
    }
    return (
        <ScreenContainer>
            <ScreenHeader title="<task name>" variant="page" leftAction={<BackButton />} rightAction={<MoreMenu onDelete={handleDelete} screenCategory="task" />} />
        </ScreenContainer>
    );
}