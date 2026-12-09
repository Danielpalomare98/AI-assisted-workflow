import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, radius, sizes, typography } from '../theme';

// Club logo in a circle (DESIGN.md club-logo). With no uri, the default crest:
// the initials in tertiary-container on a primary circle.
export default function ClubLogo({ uri, initials }) {
  return (
    <View style={styles.circle} accessible accessibilityRole="image" accessibilityLabel="Club logo">
      {uri ? (
        <Image source={{ uri }} style={styles.image} accessibilityIgnoresInvertColors />
      ) : (
        <Text style={styles.initials}>{initials}</Text>
      )}
    </View>
  );
}

// Layout of the circle, the image and the crest
const styles = StyleSheet.create({
  circle: {
    width: sizes.avatarLg,
    height: sizes.avatarLg,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  initials: {
    ...typography.titleLg,
    color: colors.tertiaryContainer,
  },
});
