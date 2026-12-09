// Out of scope: placeholder for the Terms and Conditions and the Privacy Policy (linked from S3).
import { StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import ScreenContainer from '../../components/ScreenContainer';
import Button from '../../components/Button';
import { colors, typography } from '../../theme';

// Title of each legal document
const TITLES = {
  terms: 'Terms and Conditions',
  privacy: 'Privacy Policy',
};

export default function LegalPlaceholderPage() {
  const { doc } = useLocalSearchParams();

  return (
    <ScreenContainer>
      {/* Back to the step that opened it */}
      <View style={styles.back}>
        <Button label="Back" variant="outlined" icon="chevron-left" onPress={() => router.back()} />
      </View>

      {/* Document title only: the full text is out of scope */}
      <Text style={styles.title} accessibilityRole="header">
        {TITLES[doc] || TITLES.terms}
      </Text>
    </ScreenContainer>
  );
}

// Page layout
const styles = StyleSheet.create({
  back: {
    alignItems: 'flex-start',
  },
  title: {
    ...typography.headlineSm,
    color: colors.onSurface,
  },
});
