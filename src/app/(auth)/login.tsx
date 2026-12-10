import { supabase } from '@/lib/supabase';
import { colors, radii, spacing, typography } from '@/theme';
import logo from "@assets/images/skjol_logo_placeholder.png";
import { Link } from 'expo-router';
import { KeyRound, Mail } from 'lucide-react-native';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function LoginScreen() {
  const [mailIsFocused, setMailIsFocused] = useState(false);
  const [passIsFocused, setPassIsFocused] = useState(false);

  // Input state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // State for Supabase
  // isSubmitting - wait for login attempt to finish first
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState('');

  // Validation error state
  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });

  // Individual validation functions
  function validateEmail() {
    if (!email.trim()) {
      return 'Please enter your email.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return 'Please enter a valid email address.';
    }

    return '';
  }

  function validatePassword() {
    if (!password) {
      return 'Please enter your password.';
    }

    return '';
  }

  // Validate the entire form
  function validateForm() {
    // Clear old auth errors since we're trying a new login
    setAuthError('');
    const errors = {
      email: validateEmail(),
      password: validatePassword(),
    };

    setErrors(errors);

    for (const error of Object.values(errors)) {
      if (error !== '') {
        return false;
      }
    }

    return true;
  }

  async function loginUser() {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setAuthError('');

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password
      });

      if (error) {
        setAuthError("The email/password you entered is incorrect \nPlease try again");
        setPassword('');
        return;
      }

      if (data.session) {
        console.log("Login succesful")
      }
    }
    catch (error) {
      setAuthError("Oops, something went wrong. Please try again");
      console.log("Login failed - error: " + error);
    }
    finally {
      setIsSubmitting(false);
    }
  }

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
          <Mail size={20} color={colors.textSecondary} />
          <TextInput
            secureTextEntry={false}
            autoComplete='email'
            style={styles.input}
            inputMode='email'
            keyboardType='email-address'
            placeholder='Enter your email'
            onFocus={() => setMailIsFocused(true)}
            value={email}
            onBlur={() => {
              setMailIsFocused(false);
              setErrors(previous => ({
                ...previous,
                email: validateEmail(),
              }));
            }}
            onChangeText={value => {
              setEmail(value);
              setErrors(previous => ({
                ...previous,
                email: '',
              }));
              setAuthError('');
            }}
          />
        </View>
        {errors.email !== '' && (
          <Text style={styles.errorText}>{errors.email}</Text>
        )}

        <View style={[styles.inputContainer, passIsFocused && styles.inputFocused]}>
          <KeyRound size={20} color={colors.textSecondary} />
          <TextInput
            secureTextEntry={true}
            autoComplete='current-password'
            style={styles.input}
            placeholder='Enter your password'
            value={password}
            onFocus={() => setPassIsFocused(true)}
            onBlur={() => {
              setPassIsFocused(false);
              setErrors(previous => ({
                ...previous,
                password: validatePassword(),
              }));
            }}
            onChangeText={value => {
              setPassword(value);
              setErrors(previous => ({
                ...previous,
                password: '',
              }));
              setAuthError('');
            }}
          />
        </View>
        {errors.password !== '' && (
          <Text style={styles.errorText}>{errors.password}</Text>
        )}

                {authError !== '' && (
          <Text style={styles.errorText}>
            {authError}
          </Text>
        )}
        <Link href='/resetPassword' style={styles.link}>
          <Text>
            Forgot password?
          </Text>
        </Link>
      </View>



      <View style={styles.inputGroup}>
        <Pressable style={StyleSheet.flatten([styles.button, styles.buttonPrimary])}
          onPress={() => {
            loginUser();
          }}
          disabled={isSubmitting}
        >
          <Text style={styles.buttonText}>{isSubmitting ? "Logging in..." : "Log me back in"}</Text>
        </Pressable>
        <Link href={"/register"} asChild>
          <Pressable style={StyleSheet.flatten([styles.button, styles.buttonSecondary])}>
            <Text style={styles.buttonText}>Create an account</Text>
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
  errorText: {
    color: colors.accent,
    fontSize: 13,
    alignSelf: 'flex-end',
    textAlign: 'right'
  },
});
