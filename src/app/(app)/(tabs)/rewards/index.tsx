// Rewards overview page

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";

export default function RewardsScreen() {
    function handleAdd() {
        // placeholder event handler
    }

    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Rewards" variant="page" rightAction={<AddButton onPress={handleAdd} />} />
        </ScreenContainer>
    );
}