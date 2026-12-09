import { StyleSheet, Text, View } from 'react-native';
import Button from './Button';
import { colors, elevation, radius, spacing, typography } from '../theme';

// Quick tour tip card: "Tip 1 of 3", title and text, Skip tour, and Next (or Done on the last tip).
export default function TourTip({ step, total, title, text, onNext, onSkip, isLast }) {
  return (
    <View style={styles.card} accessibilityViewIsModal>
      {/* Counter */}
      <Text style={styles.counter}>{`Tip ${step} of ${total}`}</Text>

      {/* Tip text with the highlighted element in bold */}
      <Text style={styles.text}>
        <Text style={styles.title}>{`${title}: `}</Text>
        {text}
      </Text>

      {/* Actions */}
      <View style={styles.actions}>
        <Button label="Skip tour" variant="text" onPress={onSkip} />
        <Button label={isLast ? 'Done' : 'Next'} variant="filled" onPress={onNext} />
      </View>
    </View>
  );
}

// Layout of the tip card
const styles = StyleSheet.create({
  card: {
    ...elevation.floating,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  counter: {
    ...typography.labelMd,
    color: colors.onSurfaceVariant,
  },
  text: {
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  title: {
    ...typography.labelLg,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
});
