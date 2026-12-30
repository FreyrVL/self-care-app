
import BiometricGate from "@/components/security/BiometricGate";
import { Stack } from "expo-router";

export default function AppLayout() {
  return (
    <BiometricGate preference="appLockEnabled" title="Skjól">
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: "transparent"
          }
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="tasks" />
        <Stack.Screen name="companion" />
        <Stack.Screen name="settings" />
      </Stack>
    </BiometricGate>
  );
}
