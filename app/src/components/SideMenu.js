import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Avatar from './Avatar';
import Badge from './Badge';
import { colors, elevation, radius, sizes, spacing, typography } from '../theme';

// Side menu over the page: who is signed in, then one row per item
// (items: [{ label, icon, selected, onPress }]). Tapping the scrim closes it.
export default function SideMenu({ visible, onClose, name, role, initials, items }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        {/* Scrim: closes the menu */}
        <Pressable
          style={styles.scrim}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close menu"
        />

        {/* Panel */}
        <SafeAreaView style={styles.panel} edges={['top', 'bottom', 'left']} accessibilityViewIsModal>
          {/* Signed-in owner */}
          <View style={styles.header}>
            <Avatar initials={initials} />
            <View style={styles.headerText}>
              <Text style={styles.name}>{name}</Text>
              <Badge label={role} variant={role.toLowerCase()} />
            </View>
          </View>

          {/* Menu items */}
          {items.map((item) => (
            <Pressable
              key={item.label}
              onPress={item.onPress}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              accessibilityState={{ selected: item.selected }}
              style={[styles.item, item.selected && styles.itemSelected]}
            >
              <MaterialIcons
                name={item.icon}
                size={sizes.icon}
                color={item.selected ? colors.onSecondaryContainer : colors.onSurfaceVariant}
              />
              <Text style={[styles.itemLabel, item.selected && styles.itemLabelSelected]}>
                {item.label}
              </Text>
            </Pressable>
          ))}
        </SafeAreaView>
      </View>
    </Modal>
  );
}

// Layout of the panel, header and items
const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    flexDirection: 'row',
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.onSurface,
    opacity: sizes.scrimOpacity,
  },
  panel: {
    ...elevation.floating,
    width: sizes.sideMenuWidth,
    backgroundColor: colors.surfaceContainerLowest,
    paddingHorizontal: spacing.sm,
    gap: spacing.xs,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  headerText: {
    flex: 1,
    gap: spacing.xs,
  },
  name: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  item: {
    height: sizes.fieldHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md - spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceContainerLowest,
  },
  itemSelected: {
    backgroundColor: colors.secondaryContainer,
  },
  itemLabel: {
    ...typography.bodyLg,
    color: colors.onSurface,
  },
  itemLabelSelected: {
    ...typography.labelLg,
    color: colors.onSecondaryContainer,
  },
});
