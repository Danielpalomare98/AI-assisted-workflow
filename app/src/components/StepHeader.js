import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, sizes, spacing, typography } from '../theme';

// Onboarding step header: "Step 1 of 3", a progress bar with one segment per step, and the page title.
export default function StepHeader({ step, total, title }) {
  return (
    <View style={styles.wrapper}>
      {/* Step counter */}
      <Text style={styles.counter}>{`Step ${step} of ${total}`}</Text>

      {/* Progress bar: done and current segments in primary */}
      <View style={styles.bar} accessible={false} importantForAccessibility="no-hide-descendants">
        {Array.from({ length: total }, (_, index) => (
          <View
            key={index}
            style={[styles.segment, index < step ? styles.segmentDone : styles.segmentTodo]}
          />
        ))}
      </View>

      {/* Page title */}
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
    </View>
  );
}

// Layout of the header
const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  counter: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  bar: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  segment: {
    flex: 1,
    height: sizes.progressHeight,
    borderRadius: radius.full,
  },
  segmentDone: {
    backgroundColor: colors.primary,
  },
  segmentTodo: {
    backgroundColor: colors.outlineVariant,
  },
  title: {
    ...typography.headlineSm,
    color: colors.onSurface,
    marginTop: spacing.sm,
  },
});
