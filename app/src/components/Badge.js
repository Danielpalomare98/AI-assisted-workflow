import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

// Status badge, label-md text. variant: 'default' (tertiary) or one per role:
// 'admin', 'coach', 'staff', 'athlete' (DESIGN.md badge-admin, badge-coach, ...).
export default function Badge({ label, variant = 'default' }) {
  const look = variants[variant] || variants.default;

  return (
    <View style={[styles.badge, look.container]}>
      <Text style={[styles.label, look.text]}>{label}</Text>
    </View>
  );
}

// Layout of the badge and the colour pair of each variant
const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
  },
  label: {
    ...typography.labelMd,
  },
  default: { backgroundColor: colors.tertiary },
  defaultText: { color: colors.onTertiary },
  admin: { backgroundColor: colors.primary },
  adminText: { color: colors.onPrimary },
  coach: { backgroundColor: colors.primaryContainer },
  coachText: { color: colors.onPrimaryContainer },
  staff: { backgroundColor: colors.surfaceContainerHigh },
  staffText: { color: colors.onSurface },
  athlete: { backgroundColor: colors.tertiaryContainer },
  athleteText: { color: colors.onTertiaryContainer },
});

const variants = {
  default: { container: styles.default, text: styles.defaultText },
  admin: { container: styles.admin, text: styles.adminText },
  coach: { container: styles.coach, text: styles.coachText },
  staff: { container: styles.staff, text: styles.staffText },
  athlete: { container: styles.athlete, text: styles.athleteText },
};
