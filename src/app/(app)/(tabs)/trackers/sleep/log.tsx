// Page for logging a new sleep entry

import ScreenHeader from "@/components/layout/ScreenHeader";
import BackButton from "@/components/ui/BackButton";
import { ScreenContainer } from "react-native-screens";

export default function SleepLog() {
    <ScreenContainer>
        <ScreenHeader title="Log sleep" variant="detail" leftAction={<BackButton />} />
    </ScreenContainer>
}