// Story 02: S5, S9, E1-E6, E8, E13
// Edit user. The same UserForm as S3, filled in with the user's data. E6 is an error banner,
// E8 a Dialog and S9 the help sheet. On success it goes back to S2 with the S6 banner.
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, ActivityIndicator } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { getOwner, getUser, updateUser } from '../../../services/api';
import { userMessages } from '../../../utils/validation';
import ScreenContainer from '../../../components/ScreenContainer';
import AppBar from '../../../components/AppBar';
import Banner from '../../../components/Banner';
import Dialog from '../../../components/Dialog';
import UserForm from '../../../components/UserForm';
import FormHelpSheet from '../../../components/FormHelpSheet';
import { colors } from '../../../theme';

const SAVE_ERROR = 'We could not save the user. Please try again.';

// Form values from a user ("" instead of null for the discipline)
function toFormValues(user) {
  return {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone || '',
    address: user.address,
    city: user.city,
    postalCode: user.postalCode,
    role: user.role,
    discipline: user.discipline || '',
  };
}

export default function EditUserPage() {
  const { id } = useLocalSearchParams();
  const owner = getOwner();
  const [initialValues, setInitialValues] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [discardOpen, setDiscardOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const scrollRef = useRef(null);

  // Load the user to fill in the form
  useEffect(() => {
    getUser(id).then((user) => {
      if (user) setInitialValues(toFormValues(user));
    });
  }, [id]);

  // Back or Cancel: E8 only when the form has changed
  const leave = () => (dirty ? setDiscardOpen(true) : router.back());

  // E8 Discard: go back without saving
  const discard = () => {
    setDiscardOpen(false);
    router.back();
  };

  // Save changes: S6 on success, E5 returned to the form, E6 as a banner (the data stays)
  const save = async (values) => {
    setSaving(true);
    setSaveError(false);
    try {
      const result = await updateUser(id, values);
      if (!result.ok) {
        setSaving(false);
        return { email: userMessages.emailUsed };
      }
      router.dismissTo({ pathname: '/users/[id]', params: { id, notice: 'saved' } });
      return null;
    } catch {
      setSaving(false);
      setSaveError(true);
      scrollRef.current?.scrollTo({ y: 0, animated: true });
      AccessibilityInfo.announceForAccessibility(SAVE_ERROR);
      return null;
    }
  };

  return (
    <ScreenContainer ref={scrollRef}>
      {/* No swipe back: leaving always goes through Back or Cancel (E8) */}
      <Stack.Screen options={{ gestureEnabled: false }} />

      <AppBar
        title="Edit user"
        onBack={leave}
        onHelp={() => setHelpOpen(true)}
        onProfile={() => {}}
        initials={owner.initials}
      />

      {/* E6: error banner above the first field */}
      {saveError ? <Banner variant="error" message={SAVE_ERROR} /> : null}

      {/* The form, once the user is loaded */}
      {initialValues ? (
        <UserForm
          initialValues={initialValues}
          submitLabel="Save changes"
          onSubmit={save}
          onCancel={leave}
          onDirtyChange={setDirty}
          saving={saving}
        />
      ) : (
        <ActivityIndicator color={colors.primary} />
      )}

      {/* S9: form help */}
      <FormHelpSheet visible={helpOpen} onClose={() => setHelpOpen(false)} />

      {/* E8: discard changes */}
      <Dialog
        visible={discardOpen}
        title="Discard changes?"
        actions={[
          { label: 'Keep editing', variant: 'outlined', onPress: () => setDiscardOpen(false) },
          { label: 'Discard', variant: 'filled', onPress: discard },
        ]}
      />
    </ScreenContainer>
  );
}
