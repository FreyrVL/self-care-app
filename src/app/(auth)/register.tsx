
import { supabase } from '@/lib/supabase';
import { colors, radii, spacing, typography } from '@/theme';
import logo from '@assets/images/skjol_logo_placeholder.png';
import { Link } from 'expo-router';
import { KeyRound, Mail, UserRound } from 'lucide-react-native';
import { useState } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function RegisterScreen() {
  // Focus state
  const [emailIsFocused, setEmailIsFocused] = useState(false);
  const [passIsFocused, setPassIsFocused] = useState(false);
  const [nameIsFocused, setNameIsFocused] = useState(false);
  const [confirmPassIsFocused, setConfirmPassIsFocused] = useState(false);

  // Input state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // State for Supabase
  // isSubmitting - wait for register attempt to finish first
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authMessage, setAuthMessage] = useState('');

  // Validation error state
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  // Individual validation functions
  function validateName() {
    if (!name.trim()) {
      return 'Please enter your name.';
    }

    return '';
  }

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
      return 'Please enter a password.';
    }

    if (password.length < 8) {
      return 'Password must be at least 8 characters.';
    }

    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])\S{8,}$/.test(password)
    ) {
      return 'Password must contain an uppercase letter, a lowercase letter, a number, and a special character.';
    }

    return '';
  }

  function validateConfirmPassword() {
    if (!confirmPassword) {
      return 'Please confirm your password.';
    }

    if (password !== confirmPassword) {
      return 'Passwords do not match.';
    }

    return '';
  }

  // Validate the entire form
  function validateForm() {
    const errors = {
      name: validateName(),
      email: validateEmail(),
      password: validatePassword(),
      confirmPassword: validateConfirmPassword(),
    };

    setErrors(errors);

    for (const error of Object.values(errors)) {
      if (error !== '') {
        return false;
      }
    }

    return true;
  }

  // Register function
  async function registerUser() {
    // Don't submit if validation fails
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setAuthError('');
    setAuthMessage('');

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password: password,
        options: {
          data: {
            display_name: name.trim()
          }
        }

      });

      if (error) {
        setAuthError(error.message);
        return;
      }

      if (data.session) {
        setAuthMessage("Your account was created succesfully!");
      }
      // Temporarily turned off email verification for development only
      /* else{
      setAuthMessage("Registration succesfull! Please check your inbox to verify your account");
    } */
    }
    catch (error) {
      setAuthError("Oops, something went wrong. Please try again");
      console.log("Registration failed - error: " + error);
    }
    finally {
      setIsSubmitting(false);
    }
  }
  return (
    <View style={styles.container}>
      <Image style={styles.image} source={logo} />
      <Text style={styles.title}>Create your account</Text>
      <Text style={styles.subtitle}>
        Let's make a little space for you.
      </Text>

      {authMessage ? (
        <View style={styles.successMessage}>
          <Text style={styles.successMessageTitle}>You're all set</Text>
          <Text style={styles.successMessageText}>
            {authMessage}
          </Text>
          <Link style={styles.successButton} href={'/(auth)/login'}>
            <Pressable>
              <Text>
                Continue to log in
              </Text>
            </Pressable>
          </Link>
        </View>
      ) :

        <>
          <View style={styles.inputGroup}>
            {/* Name */}
            <View
              style={[
                styles.inputContainer,
                nameIsFocused && styles.inputFocused,
              ]}
            >
              <UserRound size={20} color={colors.textSecondary} />

              <TextInput
                style={styles.input}
                placeholder="Your name"
                value={name}
                autoComplete="name"
                onFocus={() => setNameIsFocused(true)}
                onBlur={() => {
                  setNameIsFocused(false);
                  setErrors(previous => ({
                    ...previous,
                    name: validateName(),
                  }));
                }}
                onChangeText={value => {
                  setName(value);
                  setErrors(previous => ({
                    ...previous,
                    name: '',
                  }));
                }}
              />
            </View>

            {errors.name !== '' && (
              <Text style={styles.errorText}>{errors.name}</Text>
            )}

            {/* Email */}
            <View
              style={[
                styles.inputContainer,
                emailIsFocused && styles.inputFocused,
              ]}
            >
              <Mail size={20} color={colors.textSecondary} />

              <TextInput
                style={styles.input}
                placeholder="Your email"
                value={email}
                autoComplete="email"
                inputMode="email"
                keyboardType="email-address"
                autoCapitalize="none"
                onFocus={() => setEmailIsFocused(true)}
                onBlur={() => {
                  setEmailIsFocused(false);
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
                }}
              />
            </View>

            {errors.email !== '' && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}

            {/* Password */}
            <View
              style={[
                styles.inputContainer,
                passIsFocused && styles.inputFocused,
              ]}
            >
              <KeyRound size={20} color={colors.textSecondary} />

              <TextInput
                style={styles.input}
                placeholder="Create a password"
                value={password}
                secureTextEntry
                autoComplete="new-password"
                onFocus={() => setPassIsFocused(true)}
                onBlur={() => {
                  setPassIsFocused(false);

                  setErrors(previous => ({
                    ...previous,
                    password: validatePassword(),
                    confirmPassword: confirmPassword
                      ? validateConfirmPassword()
                      : previous.confirmPassword,
                  }));
                }}
                onChangeText={value => {
                  setPassword(value);

                  setErrors(previous => ({
                    ...previous,
                    password: '',
                    confirmPassword: confirmPassword
                      ? value === confirmPassword
                        ? ''
                        : 'Passwords do not match.'
                      : previous.confirmPassword,
                  }));
                }}
              />
            </View>

            {errors.password !== '' && (
              <Text style={styles.errorText}>{errors.password}</Text>
            )}

            {/* Confirm password */}
            <View
              style={[
                styles.inputContainer,
                confirmPassIsFocused && styles.inputFocused,
              ]}
            >
              <KeyRound size={20} color={colors.textSecondary} />

              <TextInput
                style={styles.input}
                placeholder="Confirm your password"
                value={confirmPassword}
                secureTextEntry
                autoComplete="new-password"
                onFocus={() => setConfirmPassIsFocused(true)}
                onBlur={() => {
                  setConfirmPassIsFocused(false);
                  setErrors(previous => ({
                    ...previous,
                    confirmPassword: validateConfirmPassword(),
                  }));
                }}
                onChangeText={value => {
                  setConfirmPassword(value);
                  setErrors(previous => ({
                    ...previous,
                    confirmPassword: '',
                  }));
                }}
              />
            </View>

            {errors.confirmPassword !== '' && (
              <Text style={styles.errorText}>{errors.confirmPassword}</Text>
            )}
          </View>

          {/* Registration button */}
          <View style={styles.inputGroup}>
            <Pressable
              style={StyleSheet.flatten([
                styles.button,
                styles.buttonPrimary,
              ])}
              onPress={() => {
                registerUser();
              }}
              disabled={isSubmitting}
            >
              <Text style={styles.buttonText}>Create an account</Text>
            </Pressable>

            <Text>
              Already have an account?{' '}
              <Link style={styles.link} href="/login">
                Log me in
              </Link>
            </Text>
          </View>
        </>
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.backgroundAlt,
  },
  title: {
    ...typography.display,
    color: colors.text,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  image: {
    height: 150,
    width: 150,
    marginBottom: spacing.lg,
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
  buttonText: {},
  link: {
    borderBottomWidth: 1,
    fontWeight: '600',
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
    marginTop: spacing.xl,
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
  },
  successMessage: {
    marginVertical: 50,
    borderWidth: 1,
    height: '30%',
    paddingHorizontal: 40,
    justifyContent: 'center',
    borderRadius: radii.lg,
    borderColor: colors.border,
    backgroundColor: colors.background,
    gap: spacing.md
  },
  successMessageText: {
    ...typography.body,
    fontSize: 18

  },
  successButton: {
    ...typography.body,
    backgroundColor: colors.primary,
    color: colors.backgroundAlt,
    paddingVertical: 8,
    paddingHorizontal: 16,
    textAlign: 'center',
    borderRadius: radii.full,
    alignSelf: 'center',
    marginTop: 14
  },
  successMessageTitle: {
    ...typography.heading1,
    textAlign: 'center'
  }
});
