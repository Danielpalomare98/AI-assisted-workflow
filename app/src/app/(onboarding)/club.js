// S5, E7, E9, E10, E11, E12, E13
// Step 3 of 3: Your club. Saves the three steps; on success goes to the dashboard (S6).
import { useRef, useState } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useOnboarding } from '../../state/onboarding';
import { saveOnboarding } from '../../services/api';
import {
  checkLogo,
  isEmpty,
  isValidEmail,
  isValidPostalCode,
  messages,
} from '../../utils/validation';
import ScreenContainer from '../../components/ScreenContainer';
import StepHeader from '../../components/StepHeader';
import TextField from '../../components/TextField';
import LogoPicker from '../../components/LogoPicker';
import Banner from '../../components/Banner';
import Button from '../../components/Button';
import { spacing } from '../../theme';

const SAVE_ERROR = 'We could not save your club. Please try again.';
const FIELDS = ['name', 'city', 'address', 'postalCode', 'email', 'logo'];

export default function YourClubPage() {
  const { password, profile, club: form, update, finish } = useOnboarding();
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const scrollRef = useRef(null);
  const refs = {
    name: useRef(null),
    city: useRef(null),
    address: useRef(null),
    postalCode: useRef(null),
    email: useRef(null),
    logo: useRef(null),
  };

  // Change one field and clear its error
  const setField = (field, value) => {
    update('club', { [field]: value });
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  };

  // Choose a logo: images and videos are allowed, so that E12 can be tested on an iPhone
  const onChooseLogo = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      quality: 1,
    });
    if (result.canceled) return;
    const { uri, fileSize, mimeType } = result.assets[0];
    update('club', { logo: { uri, fileSize, mimeType } });
    setErrors((prev) => ({ ...prev, logo: checkLogo({ fileSize, mimeType }) }));
  };

  // Remove the logo and its error
  const onRemoveLogo = () => setField('logo', null);

  // Finish setup: validate, focus the first error, then save
  const onFinish = async () => {
    const next = {};
    if (isEmpty(form.name)) next.name = messages.required;
    if (isEmpty(form.city)) next.city = messages.required;
    if (isEmpty(form.address)) next.address = messages.required;
    if (isEmpty(form.postalCode)) next.postalCode = messages.required;
    else if (!isValidPostalCode(form.postalCode)) next.postalCode = messages.postalCode;
    if (isEmpty(form.email)) next.email = messages.required;
    else if (!isValidEmail(form.email)) next.email = messages.email;
    if (form.logo) next.logo = checkLogo(form.logo);

    setErrors(next);
    const first = FIELDS.find((field) => next[field]);
    if (first) {
      refs[first].current?.focus();
      return;
    }

    // Save (E13 when settings.saveFails is true); the data stays in the form on failure
    setSaving(true);
    setSaveError(false);
    try {
      const result = await saveOnboarding({ password, profile, club: form });
      finish(result.club);
      router.replace('/dashboard');
    } catch {
      setSaving(false);
      setSaveError(true);
      scrollRef.current?.scrollTo({ y: 0, animated: true });
      AccessibilityInfo.announceForAccessibility(SAVE_ERROR);
    }
  };

  return (
    <ScreenContainer
      ref={scrollRef}
      footer={<Button label="Finish setup" onPress={onFinish} loading={saving} />}
    >
      {/* Back to S4: just navigates, the typed data stays in the context */}
      <View style={styles.back}>
        <Button label="Back" variant="outlined" icon="chevron-left" onPress={() => router.back()} />
      </View>

      {/* E13: error banner at the top */}
      {saveError ? <Banner variant="error" message={SAVE_ERROR} /> : null}

      <StepHeader step={3} total={3} title="Your club" />

      {/* Club fields */}
      <View style={styles.group}>
        <TextField
          ref={refs.name}
          label="Club name"
          value={form.name}
          onChangeText={(value) => setField('name', value)}
          error={errors.name}
          autoCapitalize="words"
          textContentType="organizationName"
        />
        <TextField
          ref={refs.city}
          label="City"
          value={form.city}
          onChangeText={(value) => setField('city', value)}
          error={errors.city}
          autoCapitalize="words"
          textContentType="addressCity"
        />
        <TextField
          ref={refs.address}
          label="Address"
          value={form.address}
          onChangeText={(value) => setField('address', value)}
          error={errors.address}
          autoCapitalize="words"
          textContentType="streetAddressLine1"
        />
        <TextField
          ref={refs.postalCode}
          label="Postal code"
          value={form.postalCode}
          onChangeText={(value) => setField('postalCode', value)}
          error={errors.postalCode}
          keyboardType="number-pad"
          textContentType="postalCode"
        />
        <TextField
          ref={refs.email}
          label="Club contact email"
          value={form.email}
          onChangeText={(value) => setField('email', value)}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
        />
        <LogoPicker
          ref={refs.logo}
          label="Logo (optional)"
          uri={form.logo?.uri}
          onChoose={onChooseLogo}
          onRemove={onRemoveLogo}
          error={errors.logo}
          helperText="PNG or JPG, 2 MB max"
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
