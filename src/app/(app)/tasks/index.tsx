// Tasks overview page

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";

export default function TasksScreen() {
    function handleAdd() {
        // placeholder event handler
    }
    return (
        <ScreenContainer>
            <ScreenHeader title="Tasks" variant="page" rightAction={<AddButton onPress={handleAdd} />} />
        </ScreenContainer>
    );
}