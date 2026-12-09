// S2, E1, E2, E3
// Checks the one-time link. A valid link goes to S3; otherwise the error is shown on this same page.
import { useEffect, useState } from 'react';
import { ActivityIndicator, Linking, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { checkLink, sendNewLink } from '../../services/api';
import { useOnboarding } from '../../state/onboarding';
import ScreenContainer from '../../components/ScreenContainer';
import StatusMessage from '../../components/StatusMessage';
import Button from '../../components/Button';
import { colors, spacing, typography } from '../../theme';

const SUPPORT_EMAIL = 'support@example.com';

export default function CheckLinkPage() {
  const { token } = useLocalSearchParams();
  const { start } = useOnboarding();
  const [status, setStatus] = useState('checking'); // checking | expired | used | invalid | sent
  const [sending, setSending] = useState(false);
  const [maskedEmail, setMaskedEmail] = useState('');

  // Check the link once when the page opens
  useEffect(() => {
    let active = true;
    checkLink(token).then((result) => {
      if (!active) return;
      if (result.ok) {
        start(result.owner);
        router.replace('/password'); // replace, so Back does not return to S2
      } else {
        setStatus(result.reason);
      }
    });
    return () => {
      active = false;
    };
  }, [token, start]);

  // E1/E2 way out: ask for a new link
  const onSendNewLink = async () => {
    setSending(true);
    const result = await sendNewLink(token);
    setMaskedEmail(result.maskedEmail);
    setSending(false);
    setStatus('sent');
  };

  // Opens the mail app to write to support
  const onContactSupport = () => {
    Linking.openURL(`mailto:${SUPPORT_EMAIL}`).catch(() => {});
  };

  // "Send me a new link" button (filled: the main action of E1 and E2)
  const sendButton = (
    <Button label="Send me a new link" onPress={onSendNewLink} loading={sending} />
  );

  // "Contact support" link with the address under it
  const supportLink = (
    <View style={styles.support}>
      <Button label="Contact support" variant="text" onPress={onContactSupport} />
      <Text style={styles.supportEmail}>{SUPPORT_EMAIL}</Text>
    </View>
  );

  return (
    <ScreenContainer centered>
      {/* S2: checking */}
      {status === 'checking' ? (
        <View style={styles.checking} accessibilityLiveRegion="polite">
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.checkingText}>Checking your link…</Text>
        </View>
      ) : null}

      {/* E1: expired */}
      {status === 'expired' ? (
        <StatusMessage icon="schedule" title="This link has expired">
          {sendButton}
        </StatusMessage>
      ) : null}

      {/* E2: already used */}
      {status === 'used' ? (
        <StatusMessage icon="link" title="This link has already been used">
          {sendButton}
          {supportLink}
        </StatusMessage>
      ) : null}

      {/* E3: not valid */}
      {status === 'invalid' ? (
        <StatusMessage
          icon="link-off"
          title="This link is not valid. Open it again from your welcome email."
        >
          {supportLink}
        </StatusMessage>
      ) : null}

      {/* E1/E2: new link sent */}
      {status === 'sent' ? (
        <StatusMessage
          icon="mail-outline"
          title={`We have sent a new link to ${maskedEmail}`}
          text="Check your inbox and open the new link."
        />
      ) : null}
    </ScreenContainer>
  );
}

// Page layout
const styles = StyleSheet.create({
  checking: {
    alignItems: 'center',
    gap: spacing.lg,
  },
  checkingText: {
    ...typography.bodyLg,
    color: colors.onSurface,
  },
  support: {
    alignItems: 'center',
  },
  supportEmail: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
});
