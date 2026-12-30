// Page for a specific cycle entry (id)

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import MoreMenu from "@/components/ui/MoreMenu";

export default function CycleEntry() {
    function handleDelete() {
        // placeholder event handler
    }

    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Cycle entry" variant="detail" leftAction={<BackButton />} rightAction={<MoreMenu screenCategory="cycle entry" onDelete={handleDelete} />} />
        </ScreenContainer>
    );
}