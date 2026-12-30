// Welcome screen - shown when first launched/when logged out
import ScreenContainer from '@/components/layout/ScreenContainer';
import { globalStyles } from '@/styles/globalStyles';
import logo from '@assets/images/skjol_logo_placeholder.png';
import { Link } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function WelcomeScreen() {
  return (
    <ScreenContainer>
      <View style={globalStyles.authContent}>
        <Image
          style={globalStyles.image}
          source={logo}
          resizeMode="contain"
        />

        <Text style={globalStyles.authHeading}>
          Hi! Welcome to Skjól.
        </Text>

        <Text style={globalStyles.authSubtitle}>
          Your little corner of self-care.
        </Text>

        <View style={globalStyles.authForm}>
          <Link href="/register" asChild>
            <Pressable
              style={StyleSheet.flatten([
                globalStyles.button,
                globalStyles.buttonPrimary,
              ])}
            >
              <Text style={globalStyles.buttonText}>
                Create an account
              </Text>
            </Pressable>
          </Link>

          <Link href="/login" asChild>
            <Pressable
              style={StyleSheet.flatten([
                globalStyles.button,
                globalStyles.buttonSecondary,
              ])}
            >
              <Text style={globalStyles.buttonText}>
                Log me back in
              </Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </ScreenContainer>
  );
}
