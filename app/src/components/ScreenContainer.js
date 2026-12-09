import { forwardRef } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, sizes, spacing } from '../theme';

// Page frame: safe area, surface background, 16 px side margins, content up to 480 px wide,
// and an optional footer pinned to the bottom (the main action, within thumb reach).
// The ref points to the ScrollView, so a page can scroll back to the top (for example to show a banner).
const ScreenContainer = forwardRef(function ScreenContainer(
  { children, footer, scroll = true, centered = false },
  ref
) {
  const content = (
    <View style={[styles.content, !scroll && styles.fill, centered && styles.centered]}>
      {children}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Body: scrolling or fixed */}
        {scroll ? (
          <ScrollView
            ref={ref}
            style={styles.flex}
            contentContainerStyle={[styles.scrollContent, centered && styles.grow]}
            keyboardShouldPersistTaps="handled"
          >
            {content}
          </ScrollView>
        ) : (
          <View style={[styles.flex, styles.fixedContent]}>{content}</View>
        )}

        {/* Footer pinned to the bottom */}
        {footer ? (
          <View style={styles.footer}>
            <View style={styles.footerInner}>{footer}</View>
          </View>
        ) : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
});

export default ScreenContainer;

// Layout of the frame
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.surfaceContainer,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.marginMobile,
    paddingVertical: spacing.md,
  },
  fixedContent: {
    paddingHorizontal: spacing.marginMobile,
  },
  grow: {
    flexGrow: 1,
  },
  content: {
    width: '100%',
    maxWidth: sizes.formMaxWidth,
    alignSelf: 'center',
    gap: spacing.lg,
  },
  fill: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
  },
  footer: {
    paddingHorizontal: spacing.marginMobile,
    paddingVertical: spacing.md,
    backgroundColor: colors.surfaceContainer,
  },
  footerInner: {
    width: '100%',
    maxWidth: sizes.formMaxWidth,
    alignSelf: 'center',
  },
});
