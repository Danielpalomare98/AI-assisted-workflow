import { forwardRef, useImperativeHandle, useRef } from 'react';
import { AccessibilityInfo, StyleSheet, Text, TextInput, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, radius, sizes, spacing, typography } from '../theme';

// Outlined text field with a visible label, helper text and an error state.
// The ref exposes focus(), which puts the cursor and the VoiceOver focus in the input.
const TextField = forwardRef(function TextField(
  {
    label,
    value,
    onChangeText,
    helperText,
    error,
    readOnly = false,
    secureTextEntry,
    keyboardType,
    autoComplete,
    textContentType,
    autoCapitalize,
  },
  ref
) {
  const inputRef = useRef(null);

  // Focus for the keyboard and for VoiceOver
  useImperativeHandle(ref, () => ({
    focus() {
      inputRef.current?.focus();
      if (inputRef.current) AccessibilityInfo.sendAccessibilityEvent(inputRef.current, 'focus');
    },
  }));

  return (
    <View style={styles.wrapper}>
      {/* Visible label above the input */}
      <Text style={styles.label}>{label}</Text>

      {/* Input; the error is also read by VoiceOver as the hint */}
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        editable={!readOnly}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoComplete={autoComplete}
        textContentType={textContentType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        accessibilityLabel={label}
        accessibilityHint={error || helperText}
        accessibilityState={{ disabled: readOnly }}
        style={[styles.input, readOnly && styles.readOnly, error && styles.inputError]}
        placeholderTextColor={colors.onSurfaceVariant}
      />

      {/* Error message replaces the helper text */}
      {error ? (
        <View style={styles.errorRow}>
          <MaterialIcons name="error-outline" size={sizes.iconSm} color={colors.error} />
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : helperText ? (
        <Text style={styles.helper}>{helperText}</Text>
      ) : null}
    </View>
  );
});

export default TextField;

// Layout and states of the field
const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
  },
  label: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  input: {
    ...typography.bodyLg,
    height: sizes.fieldHeight,
    paddingHorizontal: spacing.md,
    borderRadius: radius.xs,
    borderWidth: sizes.borderWidth,
    borderColor: colors.outline,
    backgroundColor: colors.surfaceContainerLowest,
    color: colors.onSurface,
  },
  readOnly: {
    backgroundColor: colors.surfaceContainer,
    borderColor: colors.outlineVariant,
    color: colors.onSurfaceVariant,
  },
  inputError: {
    borderColor: colors.error,
    borderWidth: sizes.focusBorderWidth,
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
  helper: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
});
