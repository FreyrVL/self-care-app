// Page for a specific reward (id)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";

export default function Reward() {
    function handleDelete() {
        // placeholder event handler
    }
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="<reward name>" variant="page" leftAction={<BackButton />} rightAction={<MoreMenu onDelete={handleDelete} screenCategory="reward" />} />
        </ScreenContainer>
    );
}