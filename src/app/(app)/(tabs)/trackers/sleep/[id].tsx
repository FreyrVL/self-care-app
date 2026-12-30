// Page for a specific sleep entry (id)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";

export default function SleepEntry() {
    function handleDelete() {
        // placeholder event handler
    }
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Sleep entry" variant="detail" leftAction={<BackButton />} rightAction={<MoreMenu onDelete={handleDelete} screenCategory="sleep entry" />} />
        </ScreenContainer>
    );
}