import type { TextStyle } from 'react-native';
 
export const typography = {
  display: {
    fontFamily: 'Lora_400Regular',
    fontSize: 32,
    lineHeight: 42,
  },

  heading1: {
    fontFamily: 'Lora_600SemiBold',
    fontSize: 24,
    lineHeight: 32,
  },

  heading2: {
    fontFamily: 'Lora_600SemiBold',
    fontSize: 20,
    lineHeight: 28,
  },

  heading3: {
    fontFamily: 'Lora_400Regular',
    fontSize: 18,
    lineHeight: 26,
  },

  body: {
    fontFamily: 'NunitoSans_400Regular',
    fontSize: 16,
    lineHeight: 24,
  },

  bodySmall: {
    fontFamily: 'NunitoSans_400Regular',
    fontSize: 14,
    lineHeight: 21,
  },

  label: {
    fontFamily: 'NunitoSans_600SemiBold',
    fontSize: 12,
    lineHeight: 18,
  },

  button: {
    fontFamily: 'NunitoSans_700Bold',
    fontSize: 16,
    lineHeight: 22,
  },
} satisfies Record<string, TextStyle>;

export const colors = {
    primary: '#85866A',
    secondary: '#A4797D',
    background: '#F9E5DC',
    backgroundAlt: '#fff6f1',
    text: '#4B3439',
    textSecondary: '#775D59',
    border: '#CFA292',
    accent: '#D99A45',
}

// Values for spacing, expressed in dp and always multiples of 4
// Used for padding, margin, gap, ...
export const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 20,
    xl: 24,
    xxl: 28,
    xxxl: 32
}

// Values for the radius of buttons, cards, ... 
export const radii = {
    sm: 12,
    md: 20,
    lg: 28,
    full: 999 // Completely rounded (circles, pill buttons)
}

export const shadows = {
    // TO DO
}

