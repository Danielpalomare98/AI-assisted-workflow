import { Pressable, StyleSheet, Text, View } from 'react-native';
import Avatar from './Avatar';
import Badge from './Badge';
import { colors, radius, sizes, spacing, typography } from '../theme';

// Initials of a full name: first letter of the first and the last word ("Laura Gómez" -> "LG")
function initialsOf(name) {
  const words = name.trim().split(/\s+/);
  return `${words[0].charAt(0)}${words.length > 1 ? words[words.length - 1].charAt(0) : ''}`;
}

// One user of the list (DESIGN.md card): avatar with initials, full name, email,
// role badge (its colour depends on the role) and the discipline (if any).
export default function UserCard({ name, email, role, discipline, onPress }) {
  const summary = [name, email, role, discipline].filter(Boolean).join(', ');

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={summary}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Avatar initials={initialsOf(name)} />

      {/* Name, email, role and discipline */}
      <View style={styles.text}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email} numberOfLines={1}>
          {email}
        </Text>
        <View style={styles.roleRow}>
          <Badge label={role} variant={role.toLowerCase()} />
          {discipline ? <Text style={styles.discipline}>{discipline}</Text> : null}
        </View>
      </View>
    </Pressable>
  );
}

// Layout of the card
const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: sizes.borderWidth,
    borderColor: colors.outlineVariant,
    backgroundColor: colors.surfaceContainerLowest,
  },
  pressed: {
    opacity: 0.8,
  },
  text: {
    flex: 1,
    gap: spacing.xs / 2,
  },
  name: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  email: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  roleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  discipline: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
});
