// Overview of today's hydration progress

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function HydrationScreen() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Hydration" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}