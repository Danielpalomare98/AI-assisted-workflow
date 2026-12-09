import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import BottomSheet from './BottomSheet';
import { colors, radius, sizes, spacing, typography } from '../theme';

// Select field that looks like an outlined text field with a chevron.
// Tapping it opens a bottom sheet with one row per option ({ label, value }).
// The ref exposes focus(), which moves the VoiceOver focus to the field.
const SelectField = forwardRef(function SelectField(
  { label, value, options, placeholder, onChange, error },
  ref
) {
  const [open, setOpen] = useState(false);
  const fieldRef = useRef(null);
  const selected = options.find((option) => option.value === value);

  // Focus for VoiceOver
  useImperativeHandle(ref, () => ({
    focus() {
      if (fieldRef.current) AccessibilityInfo.sendAccessibilityEvent(fieldRef.current, 'focus');
    },
  }));

  // Choosing an option closes the sheet
  const choose = (option) => {
    onChange(option.value);
    setOpen(false);
  };

  return (
    <View style={styles.wrapper}>
      {/* Visible label above the field */}
      <Text style={styles.label}>{label}</Text>

      {/* The field; the error is also read by VoiceOver as the hint */}
      <Pressable
        ref={fieldRef}
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`${label}, ${selected ? selected.label : placeholder}`}
        accessibilityHint={error}
        style={[styles.field, error && styles.fieldError]}
      >
        <Text style={[styles.value, !selected && styles.placeholder]}>
          {selected ? selected.label : placeholder}
        </Text>
        <MaterialIcons name="expand-more" size={sizes.icon} color={colors.onSurfaceVariant} />
      </Pressable>

      {/* Error under the field */}
      {error ? (
        <View style={styles.errorRow}>
          <MaterialIcons name="error-outline" size={sizes.iconSm} color={colors.error} />
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : null}

      {/* Options */}
      <BottomSheet visible={open} title={label} onClose={() => setOpen(false)}>
        {options.map((option) => {
          const isSelected = option.value === value;
          return (
            <Pressable
              key={option.value}
              onPress={() => choose(option)}
              accessibilityRole="button"
              accessibilityLabel={option.label}
              accessibilityState={{ selected: isSelected }}
              style={styles.option}
            >
              <Text style={styles.optionLabel}>{option.label}</Text>
              {isSelected ? (
                <MaterialIcons name="check" size={sizes.icon} color={colors.primary} />
              ) : null}
            </Pressable>
          );
        })}
      </BottomSheet>
    </View>
  );
});

export default SelectField;

// Layout and states of the field and its options
const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
  },
  label: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  field: {
    height: sizes.fieldHeight,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radius.xs,
    borderWidth: sizes.borderWidth,
    borderColor: colors.outline,
    backgroundColor: colors.surfaceContainerLowest,
  },
  fieldError: {
    borderColor: colors.error,
    borderWidth: sizes.focusBorderWidth,
  },
  value: {
    ...typography.bodyLg,
    color: colors.onSurface,
    flex: 1,
  },
  placeholder: {
    color: colors.onSurfaceVariant,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  error: {
    ...typography.bodySm,
    color: colors.error,
    flex: 1,
  },
  option: {
    height: sizes.fieldHeight,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: sizes.borderWidth,
    borderBottomColor: colors.outlineVariant,
  },
  optionLabel: {
    ...typography.bodyLg,
    color: colors.onSurface,
    flex: 1,
  },
});
