// Story 02: S3, S9, E1-E6, E8, E13
// Add user. The form (E1-E5, E13) is UserForm; E6 is an error banner, E8 a Dialog and
// S9 the help sheet. On success it goes to S1 with the S4 banner.
import { useRef, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { Stack, router } from 'expo-router';
import { createUser, getOwner } from '../../services/api';
import { userMessages } from '../../utils/validation';
import ScreenContainer from '../../components/ScreenContainer';
import AppBar from '../../components/AppBar';
import Banner from '../../components/Banner';
import Dialog from '../../components/Dialog';
import UserForm from '../../components/UserForm';
import FormHelpSheet from '../../components/FormHelpSheet';

const SAVE_ERROR = 'We could not save the user. Please try again.';

// An empty form
const EMPTY = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  role: '',
  discipline: '',
};

export default function AddUserPage() {
  const owner = getOwner();
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [discardOpen, setDiscardOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const scrollRef = useRef(null);

  // Back or Cancel: E8 only when the form has changed
  const leave = () => (dirty ? setDiscardOpen(true) : router.back());

  // E8 Discard: go back without saving
  const discard = () => {
    setDiscardOpen(false);
    router.back();
  };

  // Create user: S4 on success, E5 returned to the form, E6 as a banner (the data stays)
  const create = async (values) => {
    setSaving(true);
    setSaveError(false);
    try {
      const result = await createUser(values);
      if (!result.ok) {
        setSaving(false);
        return { email: userMessages.emailUsed };
      }
      router.dismissTo({
        pathname: '/users',
        params: { notice: 'created', email: result.user.email },
      });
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
        title="Add user"
        onBack={leave}
        onHelp={() => setHelpOpen(true)}
        onProfile={() => {}}
        initials={owner.initials}
      />

      {/* E6: error banner above the first field */}
      {saveError ? <Banner variant="error" message={SAVE_ERROR} /> : null}

      <UserForm
        initialValues={EMPTY}
        submitLabel="Create user"
        onSubmit={create}
        onCancel={leave}
        onDirtyChange={setDirty}
        saving={saving}
      />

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
