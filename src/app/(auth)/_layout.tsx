import { Stack } from 'expo-router';

export const unstable_settings = {
  // Set welcome as the page to load after logout/if there's no session
  // Using unstable settings (SDK 58) since initialRouteName is deprecated
  anchor: 'welcome',
};

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="welcome" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="resetPassword" />
    </Stack>
  );
}