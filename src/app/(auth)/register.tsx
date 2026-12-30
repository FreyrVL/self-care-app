import ScreenContainer from '@/components/layout/ScreenContainer';
import { supabase } from '@/lib/supabase';
import { globalStyles } from '@/styles/globalStyles';
import { colors } from '@/theme';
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
  const [emailIsFocused, setEmailIsFocused] = useState(false);
  const [passIsFocused, setPassIsFocused] = useState(false);
  const [nameIsFocused, setNameIsFocused] = useState(false);
  const [confirmPassIsFocused, setConfirmPassIsFocused] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authMessage, setAuthMessage] = useState('');

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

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
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])\S{8,}$/.test(
        password
      )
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

  async function registerUser() {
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
            display_name: name.trim(),
          },
        },
      });

      if (error) {
        setAuthError(error.message);
        return;
      }

      if (data.session) {
        setAuthMessage('Your account was created successfully!');
      } else if (data.user) {
        setAuthMessage(
          'Registration successful! Please check your inbox to verify your account.'
        );
      }
    } catch (error) {
      setAuthError('Oops, something went wrong. Please try again.');
      console.log('Registration failed - error: ' + error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ScreenContainer>
      <View style={globalStyles.authContent}>
        <Image
          style={globalStyles.image}
          source={logo}
          resizeMode="contain"
        />

        <Text style={globalStyles.authHeading}>
          Create your account
        </Text>

        <Text style={globalStyles.authSubtitle}>
          Let&apos;s make a little space for you.
        </Text>

        {authMessage ? (
          <View style={globalStyles.successMessage}>
            <Text style={globalStyles.successMessageTitle}>
              You&apos;re all set
            </Text>

            <Text style={globalStyles.successMessageText}>
              {authMessage}
            </Text>

            <Link href="/login" asChild>
              <Pressable style={globalStyles.successButton}>
                <Text style={globalStyles.buttonText}>
                  Continue to log in
                </Text>
              </Pressable>
            </Link>
          </View>
        ) : (
          <>
            <View style={globalStyles.authForm}>
              {/* Name */}
              <View
                style={[
                  globalStyles.inputContainer,
                  nameIsFocused &&
                  globalStyles.inputFocused,
                ]}
              >
                <UserRound
                  size={20}
                  color={colors.textSecondary}
                />

                <TextInput
                  style={globalStyles.input}
                  placeholder="Your name"
                  value={name}
                  autoComplete="name"
                  accessibilityLabel="Your name"
                  accessibilityHint='Enter your name'
                  placeholderTextColor={colors.text}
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
                <Text
                  style={globalStyles.errorText}
                  accessibilityRole="alert"
                >
                  {errors.name}
                </Text>
              )}

              {/* Email */}
              <View
                style={[
                  globalStyles.inputContainer,
                  emailIsFocused &&
                  globalStyles.inputFocused,
                ]}
              >
                <Mail
                  size={20}
                  color={colors.textSecondary}
                />

                <TextInput
                  style={globalStyles.input}
                  placeholder="Your email"
                  value={email}
                  autoComplete="email"
                  inputMode="email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  accessibilityLabel="Email address"
                  accessibilityHint='Enter your email'
                  placeholderTextColor={colors.text}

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
                <Text
                  style={globalStyles.errorText}
                  accessibilityRole="alert"
                >
                  {errors.email}
                </Text>
              )}

              {/* Password */}
              <View
                style={[
                  globalStyles.inputContainer,
                  passIsFocused &&
                  globalStyles.inputFocused,
                ]}
              >
                <KeyRound
                  size={20}
                  color={colors.textSecondary}
                />

                <TextInput
                  style={globalStyles.input}
                  placeholder="Create a password"
                  value={password}
                  secureTextEntry
                  autoComplete="new-password"
                  accessibilityLabel="Create a password"
                  accessibilityHint='Choose a password'
                  placeholderTextColor={colors.text}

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
                <Text
                  style={globalStyles.errorText}
                  accessibilityRole="alert"
                >
                  {errors.password}
                </Text>
              )}

              {/* Confirm password */}
              <View
                style={[
                  globalStyles.inputContainer,
                  confirmPassIsFocused &&
                  globalStyles.inputFocused,
                ]}
              >
                <KeyRound
                  size={20}
                  color={colors.textSecondary}
                />

                <TextInput
                  style={globalStyles.input}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  secureTextEntry
                  autoComplete="new-password"
                  accessibilityLabel="Confirm your password"
                  accessibilityHint='Confirm your chosen password'
                  placeholderTextColor={colors.text}

                  onFocus={() =>
                    setConfirmPassIsFocused(true)
                  }
                  onBlur={() => {
                    setConfirmPassIsFocused(false);
                    setErrors(previous => ({
                      ...previous,
                      confirmPassword:
                        validateConfirmPassword(),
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
                <Text
                  style={globalStyles.errorText}
                  accessibilityRole="alert"
                >
                  {errors.confirmPassword}
                </Text>
              )}

              {authError !== '' && (
                <Text
                  style={globalStyles.errorText}
                  accessibilityRole="alert"
                >
                  {authError}
                </Text>
              )}

              {/* Registration button */}
              <Pressable
                style={StyleSheet.flatten([
                  globalStyles.button,
                  globalStyles.buttonPrimary,
                ])}
                onPress={registerUser}
                disabled={isSubmitting}
                accessibilityRole="button"
              >
                <Text style={globalStyles.buttonText}>
                  {isSubmitting
                    ? 'Creating account...'
                    : 'Create an account'}
                </Text>
              </Pressable>

              <Text style={globalStyles.subtitle}>
                Already have an account?{' '}
                <Link
                  style={globalStyles.link}
                  href="/login"
                >
                  Log me in
                </Link>
              </Text>
            </View>
          </>
        )}
      </View>
    </ScreenContainer>
  );
}
