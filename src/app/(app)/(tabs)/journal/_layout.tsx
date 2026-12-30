import BiometricGate from "@/components/security/BiometricGate";
import { Stack } from "expo-router";

export default function JournalLayout() {
    return (
        <BiometricGate preference="journalLockEnabled" title="Journal">
            <Stack screenOptions={{ headerShown: false }} />
        </BiometricGate>
    );
}
