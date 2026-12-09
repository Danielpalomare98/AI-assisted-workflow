import { forwardRef, useImperativeHandle, useRef } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, sizes, spacing, typography } from '../theme';

// Checkbox whose label can contain links.
// label is an array of parts: a plain string, or { text, onPress } for a link.
// The ref exposes focus(), which moves the VoiceOver focus to the box.
const Checkbox = forwardRef(function Checkbox({ checked, onChange, label, error }, ref) {
  const boxRef = useRef(null);
  const toggle = () => onChange(!checked);
  const plainLabel = label.map((part) => (typeof part === 'string' ? part : part.text)).join('');

  // Focus for VoiceOver (a checkbox has no keyboard focus)
  useImperativeHandle(ref, () => ({
    focus() {
      if (boxRef.current) AccessibilityInfo.sendAccessibilityEvent(boxRef.current, 'focus');
    },
  }));

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        {/* The box itself */}
        <Pressable
          ref={boxRef}
          onPress={toggle}
          accessibilityRole="checkbox"
          accessibilityLabel={plainLabel}
          accessibilityHint={error}
          accessibilityState={{ checked }}
          style={styles.box}
        >
          <MaterialIcons
            name={checked ? 'check-box' : 'check-box-outline-blank'}
            size={sizes.icon}
            color={error ? colors.error : checked ? colors.primary : colors.onSurfaceVariant}
          />
        </Pressable>

        {/* Label: tapping text toggles, tapping a link runs its own action */}
        <Text style={styles.label} onPress={toggle} accessible={false}>
          {label.map((part, index) =>
            typeof part === 'string' ? (
              part
            ) : (
              <Text
                key={index}
                style={styles.link}
                onPress={part.onPress}
                accessibilityRole="link"
              >
                {part.text}
              </Text>
            )
          )}
        </Text>
      </View>

      {/* Error under the checkbox */}
      {error ? (
        <View style={styles.errorRow}>
          <MaterialIcons name="error-outline" size={sizes.iconSm} color={colors.error} />
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
});

export default Checkbox;

// Layout of the box, label and error
const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  box: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -spacing.md + spacing.xs,
  },
  label: {
    ...typography.bodyMd,
    color: colors.onSurface,
    flex: 1,
    paddingTop: spacing.md - spacing.xs,
  },
  link: {
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingLeft: sizes.touchTarget - spacing.md + spacing.xs,
  },
  error: {
    ...typography.bodySm,
    color: colors.error,
    flex: 1,
  },
});
