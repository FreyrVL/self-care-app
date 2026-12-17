// Rewards overview page

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";

export default function RewardsScreen() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Rewards" variant="page" rightAction={<AddButton />} />
        </ScreenContainer>
    );
}