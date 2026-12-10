import { colors, radii, spacing, typography } from '@/theme';
import logo from "@assets/images/skjol_logo_placeholder.png";
import { Link } from 'expo-router';
import { KeyRound, Mail, UserRound } from 'lucide-react-native';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';


export default function LoginScreen() {
  const [mailIsFocused, setMailIsFocused] = useState(false);
  const [passIsFocused, setPassIsFocused] = useState(false);
  const [nameIsFocused, setNameIsFocused] = useState(false);
  const [confirmPassIsFocused, setConfirmPassIsFocused] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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
        <View style={[styles.inputContainer, nameIsFocused && styles.inputFocused]}>
          <UserRound size={20} color={colors.textSecondary} />
          <TextInput
            secureTextEntry={false}
            autoComplete='email'
            style={styles.input}
            inputMode='email'
            keyboardType='email-address'
            placeholder='Your name'
            onFocus={() => setNameIsFocused(true)}
            onBlur={() => setNameIsFocused(false)}
          />
        </View>
        <View style={[styles.inputContainer, mailIsFocused && styles.inputFocused]}>
          <Mail size={20} color={colors.textSecondary} />
          <TextInput
            secureTextEntry={false}
            autoComplete='email'
            style={styles.input}
            inputMode='email'
            keyboardType='email-address'
            placeholder='Your email'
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
            placeholder='Create a password'
            onFocus={() => setPassIsFocused(true)}
            onBlur={() => setPassIsFocused(false)}
          />
        </View>

        <View style={[styles.inputContainer, confirmPassIsFocused && styles.inputFocused]}>
          <KeyRound size={20} color={colors.textSecondary} />
          <TextInput
            secureTextEntry={true}
            autoComplete='current-password'
            style={styles.input}
            placeholder='Confirm your password'
            onFocus={() => setConfirmPassIsFocused(true)}
            onBlur={() => setConfirmPassIsFocused(false)}
          />
        </View>
      </View>


      <View style={styles.inputGroup}>
        <Link href={"/register"} asChild>
          <Pressable style={StyleSheet.flatten([styles.button, styles.buttonPrimary])}>
            <Text style={styles.buttonText}>Create an account</Text>
          </Pressable>
        </Link>

        <Text>
          Already have an account? <Link style={styles.link} href={'/(auth)/login'}>Log me in</Link>
        </Text>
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
    fontWeight: '600'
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
