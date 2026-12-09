import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, radius, sizes, spacing, typography } from '../theme';

// Top app bar (DESIGN.md top-app-bar): primary band across the full screen width with the
// menu button (or a back arrow), title, help (?) and profile buttons in on-primary.
// highlight ('menu' or 'profile') draws a gold ring around that button for the quick tour.
// Optional: initials (shown in the profile circle), onBack + backLabel (a back arrow, with optional
// text, in place of the menu). Help is shown only when onHelp is given.
export default function AppBar({
  title,
  onMenu,
  onHelp,
  onProfile,
  highlight = null,
  initials,
  onBack,
  backLabel,
}) {
  return (
    <View style={styles.bar}>
      {/* Back arrow, or menu */}
      {onBack ? (
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel={backLabel || 'Back'}
          style={[styles.back, !backLabel && styles.backIconOnly]}
        >
          <MaterialIcons name="arrow-back" size={sizes.icon} color={colors.onPrimary} />
          {backLabel ? <Text style={styles.backLabel}>{backLabel}</Text> : null}
        </Pressable>
      ) : (
        <IconButton
          icon="menu"
          label="Menu"
          onPress={onMenu}
          highlighted={highlight === 'menu'}
        />
      )}

      {/* Title */}
      <Text style={styles.title} accessibilityRole="header" numberOfLines={1}>
        {title}
      </Text>

      {/* Help (?) and profile */}
      {onHelp ? <IconButton icon="help-outline" label="Help" onPress={onHelp} /> : null}
      <IconButton
        icon="person-outline"
        label="Profile"
        onPress={onProfile}
        highlighted={highlight === 'profile'}
        initials={initials}
        filled
      />
    </View>
  );
}

// One 48 × 48 icon button of the bar (shows initials instead of the icon when given)
function IconButton({ icon, label, onPress, highlighted, filled, initials }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={initials ? `${label}, ${initials}` : label}
      style={[styles.iconButton, highlighted && styles.highlighted]}
    >
      <View style={[styles.iconInner, filled && styles.iconFilled]}>
        {initials ? (
          <Text style={styles.initials}>{initials}</Text>
        ) : (
          <MaterialIcons
            name={icon}
            size={sizes.icon}
            color={filled ? colors.onPrimaryContainer : colors.onPrimary}
          />
        )}
      </View>
    </Pressable>
  );
}

// Layout of the bar and its buttons. The negative margins stretch the band to the screen edges,
// and the same padding keeps the buttons where they were.
const styles = StyleSheet.create({
  bar: {
    height: sizes.appBarHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginHorizontal: -spacing.marginMobile,
    paddingHorizontal: spacing.marginMobile,
    backgroundColor: colors.primary,
  },
  title: {
    ...typography.titleLg,
    color: colors.onPrimary,
    flex: 1,
    marginLeft: spacing.xs,
  },
  back: {
    height: sizes.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.full,
  },
  backIconOnly: {
    width: sizes.touchTarget,
    justifyContent: 'center',
    paddingHorizontal: 0,
  },
  backLabel: {
    ...typography.labelLg,
    color: colors.onPrimary,
  },
  iconButton: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: sizes.focusBorderWidth,
    borderColor: colors.primary,
  },
  highlighted: {
    borderColor: colors.tertiaryContainer,
    backgroundColor: colors.primary,
  },
  iconInner: {
    width: sizes.icon + spacing.md,
    height: sizes.icon + spacing.md,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconFilled: {
    backgroundColor: colors.primaryContainer,
  },
  initials: {
    ...typography.labelMd,
    color: colors.onPrimaryContainer,
  },
});
