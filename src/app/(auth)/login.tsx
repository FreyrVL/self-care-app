import { supabase } from '@/lib/supabase';
import { globalStyles } from '@/styles/globalStyles';
import { colors } from '@/theme';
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
        if (error.message.includes("Invalid login credentials")) {
          setAuthError("The email or password is incorrect.");
          setPassword('');
        } else {
          setAuthError("Unable to log in. Please try again.");
          setPassword('');
        }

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
    <View style={globalStyles.centeredContainer}>
      <Image
        style={globalStyles.image}
        source={
          logo
        }
      />
      <Text style={globalStyles.title}>
        Welcome to Skjól!
      </Text>
      <Text style={globalStyles.subtitle}>
      </Text>

      <View style={globalStyles.inputGroup}>
        <View style={[globalStyles.inputContainer, mailIsFocused && globalStyles.inputFocused]}>
          <Mail size={20} color={colors.textSecondary} />
          <TextInput
            secureTextEntry={false}
            autoComplete='email'
            style={globalStyles.input}
            inputMode='email'
            keyboardType='email-address'
            placeholder='Enter your email'
            autoCapitalize="none"
            autoCorrect={false}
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
          <Text style={globalStyles.errorText}>{errors.email}</Text>
        )}

        <View style={[globalStyles.inputContainer, passIsFocused && globalStyles.inputFocused]}>
          <KeyRound size={20} color={colors.textSecondary} />
          <TextInput
            secureTextEntry={true}
            autoComplete='current-password'
            style={globalStyles.input}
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
          <Text style={globalStyles.errorText}>{errors.password}</Text>
        )}

        {authError !== '' && (
          <Text style={globalStyles.errorText}>
            {authError}
          </Text>
        )}
        <Link href='/resetPassword' style={globalStyles.link}>
          <Text>
            Forgot password?
          </Text>
        </Link>
      </View>



      <View style={globalStyles.inputGroup}>
        <Pressable style={StyleSheet.flatten([globalStyles.button, globalStyles.buttonPrimary])}
          onPress={() => {
            loginUser();
          }}
          disabled={isSubmitting}
        >
          <Text style={globalStyles.buttonText}>{isSubmitting ? "Logging in..." : "Log me back in"}</Text>
        </Pressable>
        <Link href={"/register"} asChild>
          <Pressable style={StyleSheet.flatten([globalStyles.button, globalStyles.buttonSecondary])}>
            <Text style={globalStyles.buttonText}>Create an account</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
});
