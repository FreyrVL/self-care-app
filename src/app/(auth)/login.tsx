import { colors, radii, spacing, typography } from '@/theme';
import logo from "@assets/images/skjol_logo_placeholder.png";
import { Link } from 'expo-router';
import { KeyRound, Mail } from 'lucide-react-native';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';


export default function LoginScreen() {
  const [mailIsFocused, setMailIsFocused] = useState(false);
  const [passIsFocused, setPassIsFocused] = useState(false);
  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={
          logo
        }
      />
      <Text style={styles.title}>
        Welcome to Skjól!
      </Text>
      <Text style={styles.subtitle}>
      </Text>

      <View style={styles.inputGroup}>
        <View style={[styles.inputContainer, mailIsFocused && styles.inputFocused]}>
          <Mail size={20} color={colors.textSecondary}/>
          <TextInput
            secureTextEntry={false}
            autoComplete='email'
            style={styles.input}
            inputMode='email'
            keyboardType='email-address'
            placeholder='Enter your email'
            onFocus={() => setMailIsFocused(true)}
            onBlur={() => setMailIsFocused(false)}
          />
        </View>

        <View style={[styles.inputContainer, passIsFocused && styles.inputFocused]}>
          <KeyRound size={20} color={colors.textSecondary} />
          <TextInput
            secureTextEntry={true}
            autoComplete='current-password'
            style={styles.input}
            placeholder='Enter your password'
            onFocus={() => setPassIsFocused(true)}
            onBlur={() => setPassIsFocused(false)}
          />
        </View>
        <Link href='/resetPassword' style={styles.link}>
          <Text>
            Forgot password?
          </Text>
        </Link>
      </View>


      <View style={styles.inputGroup}>
        <Link href={"/register"} asChild>
          <Pressable style={StyleSheet.flatten([styles.button, styles.buttonPrimary])}>
            <Text style={styles.buttonText}>Create an account</Text>
          </Pressable>
        </Link>

        <Link href={"/login"} asChild>
          <Pressable style={StyleSheet.flatten([styles.button, styles.buttonSecondary])}>
            <Text style={styles.buttonText}>Log me back in</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  title: {
    ...typography.display,
    color: colors.text,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary
  },
  image: {
    height: 150,
    width: 150,
    marginBottom: spacing.lg
  },
  button: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.full,
    width: '100%',
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  buttonSecondary: {
    borderColor: colors.primary,
    borderWidth: 2
  },
  buttonText: {

  },
  link: {
    alignSelf: 'flex-end',
    borderBottomWidth: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radii.full,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    width: '100%',
  },
  inputFocused: {
    borderColor: colors.accent,
    borderWidth: 2,
  },
  inputGroup: {
    width: '60%',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xl
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.text,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 0,
  },
});
