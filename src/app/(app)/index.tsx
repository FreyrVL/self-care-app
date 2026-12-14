
import { useAuth } from '@/contexts/AuthContext';
import { colors, radii, spacing, typography } from '@/theme';
import logo from "@assets/images/skjol_logo_placeholder.png";
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const {signOut} = useAuth();
  return (
    <View style={styles.container}>
                  <Image
                style={styles.image}
                source={
                logo
            }
            />
      <Text style={styles.title}>Skjól</Text>
      <Text style={styles.subtitle}>
        A little space to take care of yourself.
      </Text>

      <Pressable onPress={signOut} style={StyleSheet.flatten([styles.button, styles.buttonPrimary])}>
        <Text>Log out</Text>
      </Pressable>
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
    image:{
  height: 150,
  width: 150,
  resizeMode: 'contain',
  },
    button: {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      borderRadius: radii.full,
      width: '25%',
      alignItems: 'center',
      marginTop: 20
    },
    buttonPrimary: {
      backgroundColor: colors.primary,
    },
});
