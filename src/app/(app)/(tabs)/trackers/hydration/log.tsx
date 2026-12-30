// Page for creating a new hydration entry

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function HydrationLog() {
    return (
        <ScreenContainer hasTabBar>
            <ScreenHeader title="Log hydration" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}