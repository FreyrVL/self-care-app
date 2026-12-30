import BiometricGate from "@/components/security/BiometricGate";
import { Stack } from "expo-router";

export default function CycleLayout() {
    return (
        <BiometricGate preference="cycleLockEnabled" title="Cycle">
            <Stack screenOptions={{ headerShown: false }} />
        </BiometricGate>
    );
}
