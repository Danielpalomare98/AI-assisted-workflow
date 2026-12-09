import { StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, sizes, spacing, typography } from '../theme';

// List of password rules. A rule that is met gets a tick.
// With showErrors (E4), the rules not met turn to the error colour with a cross.
export default function PasswordRules({ rules, showErrors = false }) {
  return (
    <View style={styles.list}>
      {rules.map((rule) => {
        const failed = showErrors && !rule.met;
        const icon = rule.met ? 'check' : failed ? 'close' : 'radio-button-unchecked';
        const color = rule.met ? colors.primary : failed ? colors.error : colors.onSurfaceVariant;
        return (
          // One row per rule; VoiceOver reads the rule and whether it is met
          <View
            key={rule.label}
            style={styles.row}
            accessible
            accessibilityLabel={rule.label}
            accessibilityState={{ checked: rule.met }}
          >
            <MaterialIcons name={icon} size={sizes.iconSm} color={color} />
            <Text style={[styles.text, { color }]}>{rule.label}</Text>
          </View>
        );
      })}
    </View>
  );
}

// Layout of the rule list
const styles = StyleSheet.create({
  list: {
    gap: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  text: {
    ...typography.bodySm,
  },
});
