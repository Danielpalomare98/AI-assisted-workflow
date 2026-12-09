// Design tokens from DESIGN.md. This is the only file with raw colour and size values.

// Colour roles (Material 3 baseline, club palette)
export const colors = {
  primary: '#6A1B9A',
  onPrimary: '#FFFFFF',
  primaryContainer: '#F0DBFF',
  onPrimaryContainer: '#3E0A63',
  secondary: '#625B71',
  onSecondary: '#FFFFFF',
  secondaryContainer: '#E8DEF8',
  onSecondaryContainer: '#4A4458',
  tertiary: '#7A5A00',
  onTertiary: '#FFFFFF',
  tertiaryContainer: '#FFDF9E',
  onTertiaryContainer: '#5B4300',
  error: '#B3261E',
  onError: '#FFFFFF',
  errorContainer: '#F9DEDC',
  onErrorContainer: '#8C1D18',
  surface: '#FEF7FF',
  onSurface: '#1D1B20',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainer: '#F3EDF7',
  surfaceContainerHigh: '#ECE6F0',
  onSurfaceVariant: '#49454F',
  outline: '#79747E',
  outlineVariant: '#CAC4D0',
};

// Font families loaded in the root layout (Roboto 400 and 500 only)
export const fonts = {
  regular: 'Roboto_400Regular',
  medium: 'Roboto_500Medium',
};

// Type scale as React Native text styles
export const typography = {
  headlineLg: { fontFamily: fonts.regular, fontSize: 32, lineHeight: 40 },
  headlineSm: { fontFamily: fonts.regular, fontSize: 24, lineHeight: 32 },
  titleLg: { fontFamily: fonts.regular, fontSize: 22, lineHeight: 28 },
  titleMd: { fontFamily: fonts.medium, fontSize: 16, lineHeight: 24, letterSpacing: 0.15 },
  bodyLg: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24, letterSpacing: 0.5 },
  bodyMd: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 20, letterSpacing: 0.25 },
  bodySm: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 16, letterSpacing: 0.4 },
  labelLg: { fontFamily: fonts.medium, fontSize: 14, lineHeight: 20, letterSpacing: 0.1 },
  labelMd: { fontFamily: fonts.medium, fontSize: 12, lineHeight: 16, letterSpacing: 0.5 },
};

// Spacing on the 4 px grid
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  marginMobile: 16,
  marginDesktop: 24,
};

// Corner radius ("rounded" in DESIGN.md)
export const radius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 28,
  full: 9999,
};

// Component sizes and other fixed values
export const sizes = {
  buttonHeight: 40,
  fieldHeight: 56,
  appBarHeight: 64,
  touchTarget: 48,
  formMaxWidth: 480,
  contentMaxWidth: 1200,
  borderWidth: 1,
  focusBorderWidth: 2,
  icon: 24,
  iconSm: 16,
  logoPreview: 56,
  statusIcon: 80,
  progressHeight: 4,
  scrimOpacity: 0.32,
  // Story 02
  avatarSm: 40,
  avatarLg: 72,
  chipHeight: 32,
  sideMenuWidth: 300,
  sheetHandleWidth: 32,
  sheetHandleHeight: 4,
};

// Shadow for elements that float over content (dialogs, tour tips)
export const elevation = {
  floating: {
    shadowColor: colors.onSurface,
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
};
