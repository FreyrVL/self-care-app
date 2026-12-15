import { globalStyles } from '@/styles/globalStyles';
import logo from "@assets/images/skjol_logo_placeholder.png";
import { Link } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';


export default function WelcomeScreen() {
  return (
    <View style={globalStyles.centeredContainer}>
      <Image
        style={globalStyles.image}
        source={
          logo
        }
      />
      <Text style={globalStyles.title}>
        Hi! Welcome to Skjól.
      </Text>
      <Text style={globalStyles.subtitle}>
        Your little corner of self-care.
      </Text>
      <View style={globalStyles.buttonGroup}>
        <Link href={"/register"} asChild>
          <Pressable style={StyleSheet.flatten([globalStyles.button, globalStyles.buttonPrimary, globalStyles.w50])}>
            <Text style={globalStyles.buttonText}>Create an account</Text>
          </Pressable>
        </Link>

        <Link href={"/login"} asChild>
          <Pressable style={StyleSheet.flatten([globalStyles.button, globalStyles.buttonSecondary, globalStyles.w50])}>
            <Text style={globalStyles.buttonText}>Log me back in</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({

});
