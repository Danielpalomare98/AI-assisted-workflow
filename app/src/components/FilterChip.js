import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, sizes, spacing, typography } from '../theme';

// Filter chip. Not selected: secondary container. Selected: primary (selected state).
export default function FilterChip({ label, selected = false, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      // Extra touch area so the 32 px chip reaches the 48 px touch target
      hitSlop={(sizes.touchTarget - sizes.chipHeight) / 2}
      style={[styles.chip, selected && styles.selected]}
    >
      <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
    </Pressable>
  );
}

// Layout and the two states of the chip
const styles = StyleSheet.create({
  chip: {
    height: sizes.chipHeight,
    paddingHorizontal: spacing.md - spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.secondaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {
    backgroundColor: colors.primary,
  },
  label: {
    ...typography.labelLg,
    color: colors.onSecondaryContainer,
  },
  selectedLabel: {
    color: colors.onPrimary,
  },
});
