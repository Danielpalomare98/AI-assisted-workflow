import { StyleSheet, Text, TextInput, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, radius, sizes, spacing, typography } from '../theme';

// Rounded search field with a search icon and a visible label above it.
export default function SearchField({ label, value, onChangeText, placeholder }) {
  return (
    <View style={styles.wrapper}>
      {/* Visible label */}
      <Text style={styles.label}>{label}</Text>

      {/* Icon and input */}
      <View style={styles.field}>
        <MaterialIcons name="search" size={sizes.icon} color={colors.onSurfaceVariant} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.onSurfaceVariant}
          accessibilityLabel={label}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          clearButtonMode="while-editing"
          style={styles.input}
        />
      </View>
    </View>
  );
}

// Layout of the search field
const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
  },
  label: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  field: {
    height: sizes.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    borderWidth: sizes.borderWidth,
    borderColor: colors.outline,
    backgroundColor: colors.surfaceContainerLowest,
  },
  input: {
    ...typography.bodyLg,
    flex: 1,
    height: '100%',
    color: colors.onSurface,
  },
});
