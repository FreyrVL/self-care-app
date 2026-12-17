// Account related settings

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function AccountSettings() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Account" variant="page" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}