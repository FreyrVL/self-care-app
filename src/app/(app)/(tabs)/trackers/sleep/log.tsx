// Page for logging a new sleep entry

import ScreenContainer from "@/components/layout/ScreenContainer";
import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";

export default function SleepLog() {
    return (
        <ScreenContainer>
            <ScreenHeader title="Log sleep" variant="detail" leftAction={<BackButton />} />
        </ScreenContainer>
    );
}