// S3, E4, E5, E6, E7
// Step 1 of 3: Create your password. Form values live in the onboarding context.
import { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useOnboarding } from '../../state/onboarding';
import { isEmpty, messages, passwordRules } from '../../utils/validation';
import ScreenContainer from '../../components/ScreenContainer';
import StepHeader from '../../components/StepHeader';
import TextField from '../../components/TextField';
import PasswordRules from '../../components/PasswordRules';
import Checkbox from '../../components/Checkbox';
import Button from '../../components/Button';
import { colors, radius, sizes, spacing, typography } from '../../theme';

export default function CreatePasswordPage() {
  const { email, password: form, update, reachStep } = useOnboarding();
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const refs = { password: useRef(null), repeat: useRef(null), acceptTerms: useRef(null) };
  const rules = passwordRules(form.password);

  // Change one field and clear its error
  const setField = (field, value) => {
    update('password', { [field]: value });
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  };

  // Legal links open the placeholder page
  const openTerms = () => router.push('/legal/terms');
  const openPrivacy = () => router.push('/legal/privacy');

  // Continue: validate, focus the first error, or go to S4
  const onContinue = () => {
    const next = {};
    if (isEmpty(form.password)) next.password = messages.required;
    else if (!rules.every((rule) => rule.met)) next.password = messages.passwordRules;
    if (isEmpty(form.repeat)) next.repeat = messages.required;
    else if (form.repeat !== form.password) next.repeat = messages.passwordsDoNotMatch;
    if (!form.acceptTerms) next.acceptTerms = messages.acceptTerms;

    setErrors(next);
    setSubmitted(true);
    const first = ['password', 'repeat', 'acceptTerms'].find((field) => next[field]);
    if (first) {
      refs[first].current?.focus();
      return;
    }
    reachStep('profile');
    router.push('/profile');
  };

  return (
    <ScreenContainer footer={<Button label="Continue" onPress={onContinue} />}>
      <StepHeader step={1} total={3} title="Create your password" />

      {/* Account fields */}
      <View style={styles.group}>
        <TextField label="Email" value={email} readOnly />
        <View style={styles.passwordGroup}>
          <TextField
            ref={refs.password}
            label="Password"
            value={form.password}
            onChangeText={(value) => setField('password', value)}
            error={errors.password}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="new-password"
            textContentType="newPassword"
          />
          <PasswordRules rules={rules} showErrors={submitted && Boolean(errors.password)} />
        </View>
        <TextField
          ref={refs.repeat}
          label="Repeat password"
          value={form.repeat}
          onChangeText={(value) => setField('repeat', value)}
          error={errors.repeat}
          secureTextEntry
          autoCapitalize="none"
          autoComplete="new-password"
          textContentType="newPassword"
        />
      </View>

      {/* Legal consent block */}
      <View style={styles.group}>
        <Checkbox
          ref={refs.acceptTerms}
          checked={form.acceptTerms}
          onChange={(value) => setField('acceptTerms', value)}
          error={errors.acceptTerms}
          label={[
            'I have read and accept the ',
            { text: 'Terms and Conditions', onPress: openTerms },
            ' and the ',
            { text: 'Privacy Policy', onPress: openPrivacy },
            '.',
          ]}
        />
        <Checkbox
          checked={form.acceptNews}
          onChange={(value) => setField('acceptNews', value)}
          label={[
            'I want to receive news and offers from Club Manager by email. You can unsubscribe at any time.',
          ]}
        />

        {/* Basic data protection information (first layer), always visible */}
        <View style={styles.dataBox}>
          <Text style={styles.dataTitle}>Basic data protection information</Text>
          <Text style={styles.dataText}>
            <Text style={styles.bold}>Data controller: </Text>Club Manager S.L.
          </Text>
          <Text style={styles.dataText}>
            <Text style={styles.bold}>Purpose: </Text>to create and manage your account and your
            club in the app.
          </Text>
          <Text style={styles.dataText}>
            <Text style={styles.bold}>Legal basis: </Text>performance of the contract you accept
            with the Terms and Conditions; your consent for news and offers.
          </Text>
          <Text style={styles.dataText}>
            <Text style={styles.bold}>Recipients: </Text>your data is not shared with third
            parties unless required by law.
          </Text>
          <Text style={styles.dataText}>
            <Text style={styles.bold}>Rights: </Text>access, rectification, erasure, objection,
            restriction and portability, by writing to privacy@example.com.
          </Text>
          <Text style={styles.dataText}>
            <Text style={styles.bold}>More information: </Text>
            <Text style={styles.link} onPress={openPrivacy} accessibilityRole="link">
              Privacy Policy
            </Text>
            .
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}

// Page layout and the data protection box
const styles = StyleSheet.create({
  group: {
    gap: spacing.md,
  },
  passwordGroup: {
    gap: spacing.sm,
  },
  dataBox: {
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: sizes.borderWidth,
    borderColor: colors.outlineVariant,
    borderRadius: radius.sm,
    padding: spacing.md,
    gap: spacing.xs,
  },
  dataTitle: {
    ...typography.labelMd,
    color: colors.onSurface,
  },
  dataText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  bold: {
    fontFamily: typography.labelMd.fontFamily,
    color: colors.onSurface,
  },
  link: {
    color: colors.primary,
    textDecorationLine: 'underline',
  },
});
