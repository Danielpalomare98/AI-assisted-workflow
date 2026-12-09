import { Modal, StyleSheet, Text, View } from 'react-native';
import Button from './Button';
import { colors, elevation, radius, sizes, spacing, typography } from '../theme';

// Modal dialog with a title, an optional message and a row of actions
// ({ label, variant, onPress, icon? }).
export default function Dialog({ visible, title, message, actions }) {
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <View style={styles.backdrop}>
        {/* Scrim behind the dialog */}
        <View style={styles.scrim} />

        {/* Dialog card */}
        <View style={styles.dialog} accessibilityViewIsModal>
          <Text style={styles.title} accessibilityRole="header">
            {title}
          </Text>
          {message ? <Text style={styles.message}>{message}</Text> : null}
          <View style={styles.actions}>
            {actions.map((action) => (
              <Button
                key={action.label}
                label={action.label}
                variant={action.variant}
                onPress={action.onPress}
                icon={action.icon}
              />
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}

// Layout of the backdrop and the dialog card
const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.onSurface,
    opacity: sizes.scrimOpacity,
  },
  dialog: {
    ...elevation.floating,
    width: '100%',
    maxWidth: sizes.formMaxWidth,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  title: {
    ...typography.titleLg,
    color: colors.onSurface,
  },
  message: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: -spacing.md,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
