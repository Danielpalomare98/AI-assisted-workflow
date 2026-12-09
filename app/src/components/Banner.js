import { StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, radius, sizes, spacing, typography } from '../theme';

// Banner for messages that are not about one field: error (server error) or info.
export default function Banner({ variant = 'info', message, icon }) {
  const isError = variant === 'error';
  const textColor = isError ? colors.onErrorContainer : colors.onPrimaryContainer;

  return (
    <View
      style={[styles.banner, isError ? styles.error : styles.info]}
      accessibilityRole={isError ? 'alert' : 'summary'}
      accessibilityLiveRegion="polite"
    >
      {/* Icon and message */}
      <MaterialIcons
        name={icon || (isError ? 'error-outline' : 'info-outline')}
        size={sizes.icon}
        color={textColor}
      />
      <Text style={[styles.message, { color: textColor }]}>{message}</Text>
    </View>
  );
}

// Layout and the two variants
const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md - spacing.xs,
    padding: spacing.md,
    borderRadius: radius.sm,
  },
  error: {
    backgroundColor: colors.errorContainer,
  },
  info: {
    backgroundColor: colors.primaryContainer,
  },
  message: {
    ...typography.bodyMd,
    flex: 1,
  },
});
