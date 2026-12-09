import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, elevation, radius, sizes, spacing, typography } from '../theme';

// Bottom sheet over the page: a handle, a title, scrolling content (children) and an optional footer.
// Tapping the scrim closes it. The page under it stays mounted, so its data is kept.
export default function BottomSheet({ visible, title, onClose, children, footer }) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        {/* Scrim: closes the sheet */}
        <Pressable
          style={styles.scrim}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close"
        />

        {/* Sheet */}
        <SafeAreaView style={styles.sheet} edges={['bottom']} accessibilityViewIsModal>
          <View style={styles.handle} />
          {title ? (
            <Text style={styles.title} accessibilityRole="header">
              {title}
            </Text>
          ) : null}
          <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
            {children}
          </ScrollView>
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </SafeAreaView>
      </View>
    </Modal>
  );
}

// Layout of the sheet
const styles = StyleSheet.create({
  // The sheet never covers the top bar area, and its content scrolls when it is long
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingTop: sizes.appBarHeight,
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.onSurface,
    opacity: sizes.scrimOpacity,
  },
  sheet: {
    ...elevation.floating,
    flexShrink: 1,
    backgroundColor: colors.surfaceContainerLowest,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  handle: {
    alignSelf: 'center',
    width: sizes.sheetHandleWidth,
    height: sizes.sheetHandleHeight,
    borderRadius: radius.full,
    backgroundColor: colors.outlineVariant,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.titleLg,
    color: colors.onSurface,
    marginBottom: spacing.md,
  },
  body: {
    flexGrow: 0,
    flexShrink: 1,
  },
  bodyContent: {
    paddingBottom: spacing.md,
  },
  footer: {
    paddingVertical: spacing.md,
  },
});
