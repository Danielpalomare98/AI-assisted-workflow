// S4, E7, E8
// Step 2 of 3: Your profile. Form values live in the onboarding context, so Back keeps them.
import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { useOnboarding } from '../../state/onboarding';
import { isEmpty, isValidPhone, messages } from '../../utils/validation';
import ScreenContainer from '../../components/ScreenContainer';
import StepHeader from '../../components/StepHeader';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import { spacing } from '../../theme';

export default function YourProfilePage() {
  const { profile: form, update, reachStep } = useOnboarding();
  const [errors, setErrors] = useState({});
  const refs = { firstName: useRef(null), lastName: useRef(null), phone: useRef(null) };

  // Change one field and clear its error
  const setField = (field, value) => {
    update('profile', { [field]: value });
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  };

  // Continue: validate, focus the first error, or go to S5
  const onContinue = () => {
    const next = {};
    if (isEmpty(form.firstName)) next.firstName = messages.required;
    if (isEmpty(form.lastName)) next.lastName = messages.required;
    if (!isEmpty(form.phone) && !isValidPhone(form.phone)) next.phone = messages.phone;

    setErrors(next);
    const first = ['firstName', 'lastName', 'phone'].find((field) => next[field]);
    if (first) {
      refs[first].current?.focus();
      return;
    }
    reachStep('club');
    router.push('/club');
  };

  return (
    <ScreenContainer footer={<Button label="Continue" onPress={onContinue} />}>
      {/* Back to S3: just navigates, the typed data stays in the context */}
      <View style={styles.back}>
        <Button label="Back" variant="outlined" icon="chevron-left" onPress={() => router.back()} />
      </View>

      <StepHeader step={2} total={3} title="Your profile" />

      {/* Profile fields */}
      <View style={styles.group}>
        <TextField
          ref={refs.firstName}
          label="First name"
          value={form.firstName}
          onChangeText={(value) => setField('firstName', value)}
          error={errors.firstName}
          autoComplete="given-name"
          textContentType="givenName"
          autoCapitalize="words"
        />
        <TextField
          ref={refs.lastName}
          label="Last name"
          value={form.lastName}
          onChangeText={(value) => setField('lastName', value)}
          error={errors.lastName}
          autoComplete="family-name"
          textContentType="familyName"
          autoCapitalize="words"
        />
        <TextField
          ref={refs.phone}
          label="Mobile phone (optional)"
          value={form.phone}
          onChangeText={(value) => setField('phone', value)}
          error={errors.phone}
          keyboardType="numbers-and-punctuation"
          autoComplete="tel"
          textContentType="telephoneNumber"
        />
      </View>
    </ScreenContainer>
  );
}

// Page layout
const styles = StyleSheet.create({
  back: {
    alignItems: 'flex-start',
  },
  group: {
    gap: spacing.md,
  },
});
