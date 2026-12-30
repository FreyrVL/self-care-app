import BiometricGate from "@/components/security/BiometricGate";
import { Stack } from "expo-router";
import { Image, StyleSheet } from "react-native";

export default function AppLayout() {
  return (
    <BiometricGate preference="appLockEnabled" title="Skjól">
      <Image
        source={require("@/assets/images/backgrounds/skjol-background.png")}
        style={styles.background}
        resizeMode="cover"
        accessible={false}
      />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="tasks" />
        <Stack.Screen name="companion" />
        <Stack.Screen name="settings" />
      </Stack>
    </BiometricGate>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    ...StyleSheet.absoluteFill,
    width: undefined,
    height: undefined,
  },
  screen: {
    backgroundColor: "transparent",
  },
});