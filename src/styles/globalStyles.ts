
import { colors, radii, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
  // Containers
  centeredContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  screenContainer: {
    backgroundColor: colors.background,
  },
  // Typography
  title: {
    ...typography.display,
    color: colors.text,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary
  },

  // Images
  image: {
    height: 150,
    width: 150,
    marginBottom: spacing.lg
  },

  // Buttons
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
    ...typography.button,
    color: colors.text
  },
  buttonGroup: {
    width: '100%',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xl
  },

  // Url's
  link: {
    alignSelf: 'flex-end',
    borderBottomWidth: 1,
  },
  linkText: {
    ...typography.bodySmall,
    color: colors.text
  },

  // Inputs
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
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
    color: colors.text,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 0,
  },

  // Error/succes messages
  errorText: {
    color: colors.accent,
    fontSize: 13,
    alignSelf: 'flex-end',
    textAlign: 'right'
  },
  errorContainer: {
    borderWidth: 2,
    padding: spacing.xs,
    borderColor: colors.accent,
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
    color: colors.text,
    textAlign: 'center'
  },

  // Sizing classes
  // Width
  fullWidth: {
    width: '100%'
  },
  w25: {
    width: '25%'
  },
  w50: {
    width: '50%'
  },
  w75: {
    width: '75%'
  },
  w80: {
    width: '80%'
  },
  wfull: {
    width: '100%'
  },

  // Bold text
  bold: {
    fontWeight: '600',
  },

  // Gaps for spacing
  gapSm: {
    flex: 1,
    gap: spacing.sm
  },

  // Authentication screens
  authContent: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
  },

  authForm: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.xl,
  },

  authHeading: {
    ...typography.display,
    color: colors.text,
    textAlign: 'center',
  },

  authSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
});
