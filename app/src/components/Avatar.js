import { StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, radius, sizes, typography } from '../theme';

// Round avatar (DESIGN.md avatar): the initials in a primary-container circle.
// A person icon is shown only when no initials are given. size is 'sm' or 'lg'.
export default function Avatar({ initials, size = 'sm' }) {
  const diameter = size === 'lg' ? sizes.avatarLg : sizes.avatarSm;
  const iconSize = size === 'lg' ? sizes.icon * 2 : sizes.icon;

  return (
    <View
      style={[styles.circle, { width: diameter, height: diameter }]}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      {/* Initials, or person icon */}
      {initials ? (
        <Text style={styles.initials}>{initials}</Text>
      ) : (
        <MaterialIcons name="person-outline" size={iconSize} color={colors.onPrimaryContainer} />
      )}
    </View>
  );
}

// Layout of the circle
const styles = StyleSheet.create({
  circle: {
    borderRadius: radius.full,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    ...typography.titleMd,
    color: colors.onPrimaryContainer,
  },
});
