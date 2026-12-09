import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, radius, sizes, spacing, typography } from '../theme';

// Button with the five DESIGN.md variants: filled, tonal, outlined, text and danger.
export default function Button({
  label,
  onPress,
  variant = 'filled',
  loading = false,
  disabled = false,
  icon,
  accessibilityHint,
}) {
  const look = variants[variant];
  const inactive = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: inactive, busy: loading }}
      // Extra touch area so the 40 px button reaches the 48 px touch target
      hitSlop={(sizes.touchTarget - sizes.buttonHeight) / 2}
      style={({ pressed }) => [
        styles.base,
        look.container,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      {/* Spinner while loading, otherwise optional icon + label */}
      {loading ? (
        <ActivityIndicator color={look.text.color} />
      ) : (
        <View style={styles.content}>
          {icon ? <MaterialIcons name={icon} size={sizes.iconSm} color={look.text.color} /> : null}
          <Text style={[styles.label, look.text]}>{label}</Text>
        </View>
      )}
    </Pressable>
  );
}

// Shared layout and the style of each variant
const styles = StyleSheet.create({
  base: {
    height: sizes.buttonHeight,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  label: {
    ...typography.labelLg,
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.38,
  },
  filled: { backgroundColor: colors.primary },
  filledText: { color: colors.onPrimary },
  tonal: { backgroundColor: colors.secondaryContainer },
  tonalText: { color: colors.onSecondaryContainer },
  outlined: {
    backgroundColor: colors.surface,
    borderWidth: sizes.borderWidth,
    borderColor: colors.outline,
  },
  outlinedText: { color: colors.primary },
  text: { paddingHorizontal: spacing.md - spacing.xs },
  textText: { color: colors.primary },
  danger: { backgroundColor: colors.error },
  dangerText: { color: colors.onError },
});

const variants = {
  filled: { container: styles.filled, text: styles.filledText },
  tonal: { container: styles.tonal, text: styles.tonalText },
  outlined: { container: styles.outlined, text: styles.outlinedText },
  text: { container: styles.text, text: styles.textText },
  danger: { container: styles.danger, text: styles.dangerText },
};
