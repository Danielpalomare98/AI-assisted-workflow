import { StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, radius, sizes, spacing, typography } from '../theme';

// Centred status message: icon in a circle, a title, optional text and actions (children).
// Used for the link states on S2 (E1, E2, E3 and "new link sent").
export default function StatusMessage({ icon, title, text, children }) {
  return (
    <View style={styles.wrapper}>
      {/* Icon circle */}
      <View style={styles.iconCircle} importantForAccessibility="no-hide-descendants">
        <MaterialIcons name={icon} size={sizes.icon + spacing.sm} color={colors.onSurfaceVariant} />
      </View>

      {/* Message */}
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {text ? <Text style={styles.text}>{text}</Text> : null}

      {/* Actions */}
      {children ? <View style={styles.actions}>{children}</View> : null}
    </View>
  );
}

// Layout of the message
const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    gap: spacing.md,
  },
  iconCircle: {
    width: sizes.statusIcon,
    height: sizes.statusIcon,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.headlineSm,
    color: colors.onSurface,
    textAlign: 'center',
  },
  text: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
  },
  actions: {
    alignSelf: 'stretch',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
});
