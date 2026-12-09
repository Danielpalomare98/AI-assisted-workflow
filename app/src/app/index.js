// S1
// Welcome email, simulated inside the app. It also lists one test link per case
// (valid, expired, used, not valid) so every case can be opened by hand.
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { getWelcomeEmail } from '../services/api';
import ScreenContainer from '../components/ScreenContainer';
import Button from '../components/Button';
import { colors, sizes, spacing, typography } from '../theme';

export default function WelcomeEmailPage() {
  const [data, setData] = useState(null);

  // Load the owner, the club and the test links
  useEffect(() => {
    getWelcomeEmail().then(setData);
  }, []);

  // Opening a link goes to S2 with its token
  const openLink = (token) => router.push(`/link/${token}`);

  // Loading state
  if (!data) {
    return (
      <ScreenContainer centered>
        <ActivityIndicator color={colors.primary} />
      </ScreenContainer>
    );
  }

  const { owner, links } = data;
  const validLink = links.find((link) => link.status === 'valid' && link.label === 'Valid link');

  return (
    <ScreenContainer>
      {/* Email header */}
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">
          Welcome to Club Manager
        </Text>
        <Text style={styles.meta}>From: Club Manager &lt;hello@example.com&gt;</Text>
        <Text style={styles.meta}>{`To: ${owner.email}`}</Text>
      </View>

      <View style={styles.divider} />

      {/* Greeting, explanation and the login button */}
      <View style={styles.body}>
        <Text style={styles.text}>{`Hi ${owner.firstName},`}</Text>
        <Text style={styles.text}>
          {'Your club '}
          <Text style={styles.strong}>{owner.clubName}</Text>
          {' is registered. Log in for the first time to create your password and set up your club.'}
        </Text>
        <Text style={styles.small}>This link is valid for 24 hours and can be used only once.</Text>
      </View>

      <Button label="Log in to Club Manager" onPress={() => openLink(validLink.token)} />

      <View style={styles.divider} />

      {/* Test links: one per case of the story */}
      <View style={styles.testLinks}>
        <Text style={styles.small}>Test links</Text>
        {links.map((link) => (
          <Button
            key={link.token}
            label={link.label}
            variant="outlined"
            onPress={() => openLink(link.token)}
          />
        ))}
      </View>
    </ScreenContainer>
  );
}

// Page layout
const styles = StyleSheet.create({
  header: {
    gap: spacing.xs,
  },
  title: {
    ...typography.headlineSm,
    color: colors.onSurface,
  },
  meta: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  divider: {
    height: sizes.borderWidth,
    backgroundColor: colors.outlineVariant,
  },
  body: {
    gap: spacing.md,
  },
  text: {
    ...typography.bodyMd,
    color: colors.onSurface,
  },
  strong: {
    fontFamily: typography.labelLg.fontFamily,
  },
  small: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  testLinks: {
    gap: spacing.sm,
  },
});
