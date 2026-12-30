import BiometricGate from "@/components/security/BiometricGate";
import { Stack } from "expo-router";
import { Image, StyleSheet, View } from "react-native";

export default function AppLayout() {
  return (
    <BiometricGate preference="appLockEnabled" title="Skjól">
      <View style={styles.container}>
        <Image
          source={require("@assets/images/backgrounds/skjol-background.png")}
          style={styles.background}
          resizeMode="cover"
          accessible={false}
          pointerEvents="none"
        />
        <Stack screenOptions={{ headerShown: false, contentStyle: styles.screen }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="tasks" />
          <Stack.Screen name="companion" />
          <Stack.Screen name="settings" />
        </Stack>
      </View>
    </BiometricGate>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent"
  },
  background: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: "100%",
    height: "100%",
  },
  screen: {
    backgroundColor: "transparent",
  },
});