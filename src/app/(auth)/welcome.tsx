import { colors, radii, spacing, typography } from '@/theme';
import logo from "@assets/images/skjol_logo_placeholder.png";
import { Link } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';


export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={
          logo
        }
      />
      <Text style={styles.title}>
        Hi! Welcome to Skjól.
      </Text>
      <Text style={styles.subtitle}>
        Your little corner of self-care.
      </Text>
      <View style={styles.buttonGroup}>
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
    width: '80%',
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  buttonSecondary: {
    borderColor: colors.primary,
    borderWidth: 2
  },
  buttonGroup: {
    width: '100%',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xl
  },
  buttonText: {
    ...typography.bodySmall,
    color: colors.text
  }
});
