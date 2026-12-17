// Page for customising companion's appearance

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import AddButton from "@/components/ui/AddButton";
import BackButton from "@/components/ui/BackButton";

export default function CompanionCustomise() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Customise" variant="detail" leftAction={<BackButton />} rightAction={<AddButton />} />
        </ScreenContainer>
    );
}