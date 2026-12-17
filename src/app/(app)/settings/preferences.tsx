// General app preferences

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function PreferencesSettings() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Preferences" variant="page" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}