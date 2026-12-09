import { forwardRef, useImperativeHandle, useRef } from 'react';
import { AccessibilityInfo, Image, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import Button from './Button';
import { colors, radius, sizes, spacing, typography } from '../theme';

// Logo field: label, "Choose logo" button, preview, helper text and error.
// The page opens the picker (onChoose) and checks the file; this component only shows the result.
// The ref exposes focus(), which moves the VoiceOver focus to the field.
const LogoPicker = forwardRef(function LogoPicker(
  { label, uri, onChoose, onRemove, error, helperText },
  ref
) {
  const fieldRef = useRef(null);

  // Focus for VoiceOver
  useImperativeHandle(ref, () => ({
    focus() {
      if (fieldRef.current) AccessibilityInfo.sendAccessibilityEvent(fieldRef.current, 'focus');
    },
  }));

  // Show the preview only for a file that passed the checks
  const showPreview = uri && !error;

  return (
    <View style={styles.wrapper}>
      {/* Visible label; also the VoiceOver focus target on error */}
      <Text
        ref={fieldRef}
        style={styles.label}
        accessibilityLabel={label}
        accessibilityHint={error}
      >
        {label}
      </Text>

      <View style={styles.row}>
        <Button label="Choose logo" variant="outlined" onPress={onChoose} />

        {/* Preview or empty placeholder */}
        <View style={styles.preview}>
          {showPreview ? (
            <Image source={{ uri }} style={styles.image} accessibilityIgnoresInvertColors />
          ) : (
            <MaterialIcons name="image" size={sizes.icon} color={colors.onSurfaceVariant} />
          )}
        </View>

        {helperText ? <Text style={styles.helper}>{helperText}</Text> : null}
      </View>

      {/* Remove action once a file is chosen */}
      {uri ? (
        <View style={styles.remove}>
          <Button label="Remove logo" variant="text" icon="delete-outline" onPress={onRemove} />
        </View>
      ) : null}

      {/* Error (E11 or E12) */}
      {error ? (
        <View style={styles.errorRow}>
          <MaterialIcons name="error-outline" size={sizes.iconSm} color={colors.error} />
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
});

export default LogoPicker;

// Layout of the logo field
const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  label: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  preview: {
    width: sizes.logoPreview,
    height: sizes.logoPreview,
    borderRadius: radius.sm,
    borderWidth: sizes.borderWidth,
    borderColor: colors.outlineVariant,
    backgroundColor: colors.surfaceContainerLowest,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  helper: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    flex: 1,
  },
  remove: {
    alignItems: 'flex-start',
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
});
