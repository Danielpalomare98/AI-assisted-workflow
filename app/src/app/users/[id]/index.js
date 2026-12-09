// Story 02: S2, S6, S7, E9, E10, E11
// User details. S6 (changes saved) is an info banner set by the "notice" route param,
// S7 is a Dialog, E9 and E11 are error banners, E10 is the owner's own details (no Delete user).
import { useCallback, useRef, useState } from 'react';
import { AccessibilityInfo, ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { deleteUser, getOwner, getUser } from '../../../services/api';
import ScreenContainer from '../../../components/ScreenContainer';
import AppBar from '../../../components/AppBar';
import Avatar from '../../../components/Avatar';
import Badge from '../../../components/Badge';
import Banner from '../../../components/Banner';
import Button from '../../../components/Button';
import Dialog from '../../../components/Dialog';
import { colors, radius, sizes, spacing, typography } from '../../../theme';

const DELETE_ERROR = 'We could not delete the user. Please try again.';

export default function UserDetailsPage() {
  const params = useLocalSearchParams();
  const { id } = params;
  const owner = getOwner();
  const [user, setUser] = useState(null);
  const [notice, setNotice] = useState(null);
  const [deleteError, setDeleteError] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const scrollRef = useRef(null);

  // Latest route params, read when the page gets focus
  const paramsRef = useRef(params);
  paramsRef.current = params;

  // Each time the page gets focus: reload the user, show S6 once, then clear the param.
  // When the owner leaves the page, the E9 / E11 banner is cleared
  useFocusEffect(
    useCallback(() => {
      getUser(id).then(setUser);
      const saved = paramsRef.current.notice === 'saved';
      setNotice(saved ? 'Changes saved.' : null);
      if (saved) {
        router.setParams({ notice: undefined });
        scrollRef.current?.scrollTo({ y: 0, animated: true });
      }
      return () => setDeleteError(null);
    }, [id])
  );

  // Shows an error banner (E9 or E11) at the top
  const showDeleteError = (message) => {
    setDeleting(false);
    setNotice(null);
    setDeleteError(message);
    scrollRef.current?.scrollTo({ y: 0, animated: true });
    AccessibilityInfo.announceForAccessibility(message);
  };

  // S7 Delete: close the dialog, then delete (S8, or E9 / E11)
  const confirmDelete = async () => {
    setConfirmOpen(false);
    setDeleteError(null);
    setDeleting(true);
    const fullName = `${user.firstName} ${user.lastName}`;
    try {
      const result = await deleteUser(id);
      if (result.ok) {
        router.dismissTo({ pathname: '/users', params: { notice: 'deleted', name: fullName } });
      } else if (result.reason === 'pendingFee') {
        showDeleteError(
          `${fullName} could not be deleted because their membership fee is still pending.`
        );
      } else {
        showDeleteError(DELETE_ERROR);
      }
    } catch {
      showDeleteError(DELETE_ERROR);
    }
  };

  const isOwn = id === owner.userId;
  const appBar = (
    <AppBar
      title="User details"
      onBack={() => router.back()}
      backLabel="Back"
      onProfile={() => {}}
      initials={owner.initials}
    />
  );

  // Loading
  if (!user) {
    return (
      <ScreenContainer>
        {appBar}
        <ActivityIndicator color={colors.primary} />
      </ScreenContainer>
    );
  }

  const fullName = `${user.firstName} ${user.lastName}`;
  const rows = [
    { label: 'Email', value: user.email },
    { label: 'Mobile phone', value: user.phone },
    { label: 'Address', value: `${user.address}, ${user.postalCode} ${user.city}` },
    { label: 'Discipline', value: user.discipline },
  ];

  return (
    <ScreenContainer
      ref={scrollRef}
      footer={
        <View style={styles.actions}>
          <Button
            label="Edit user"
            onPress={() => router.push(`/users/${id}/edit`)}
            disabled={deleting}
          />
          {/* E10: no Delete user for the owner's own account */}
          {isOwn ? (
            <View style={styles.helperRow}>
              <MaterialIcons name="info-outline" size={sizes.iconSm} color={colors.onSurfaceVariant} />
              <Text style={styles.helper}>You cannot delete your own account.</Text>
            </View>
          ) : (
            <Button
              label="Delete user"
              variant="outlined"
              icon="delete-outline"
              onPress={() => setConfirmOpen(true)}
              loading={deleting}
            />
          )}
        </View>
      }
    >
      {appBar}

      {/* S6 info banner, or E9 / E11 error banner */}
      {notice ? <Banner variant="info" message={notice} /> : null}
      {deleteError ? <Banner variant="error" message={deleteError} /> : null}

      {/* Page header band: avatar, name and role */}
      <View style={styles.header}>
        <View style={styles.avatarRing}>
          <Avatar size="lg" initials={`${user.firstName.charAt(0)}${user.lastName.charAt(0)}`} />
        </View>
        <Text style={styles.name} accessibilityRole="header">
          {fullName}
        </Text>
        <Badge label={user.role} variant={user.role.toLowerCase()} />
      </View>

      {/* Detail rows ("—" when empty) */}
      <View style={styles.card}>
        {rows.map((row, index) => (
          <View key={row.label} style={[styles.row, index > 0 && styles.rowDivider]}>
            <Text style={styles.rowLabel}>{row.label}</Text>
            <Text style={styles.rowValue}>{row.value || '—'}</Text>
          </View>
        ))}
      </View>

      {/* S7: delete confirmation */}
      <Dialog
        visible={confirmOpen}
        title={`Delete ${fullName}?`}
        message="This cannot be undone."
        actions={[
          { label: 'Cancel', variant: 'outlined', onPress: () => setConfirmOpen(false) },
          { label: 'Delete', variant: 'danger', icon: 'delete-outline', onPress: confirmDelete },
        ]}
      />
    </ScreenContainer>
  );
}

// Page layout: header band (DESIGN.md page-header, across the full width), detail card and the button stack
const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    gap: spacing.sm,
    marginHorizontal: -spacing.marginMobile,
    padding: spacing.lg,
    backgroundColor: colors.primaryContainer,
  },
  avatarRing: {
    padding: spacing.xs,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceContainerLowest,
  },
  name: {
    ...typography.headlineSm,
    color: colors.onPrimaryContainer,
    textAlign: 'center',
  },
  card: {
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: sizes.borderWidth,
    borderColor: colors.outlineVariant,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  row: {
    paddingVertical: spacing.md - spacing.xs,
    gap: spacing.xs / 2,
  },
  rowDivider: {
    borderTopWidth: sizes.borderWidth,
    borderTopColor: colors.outlineVariant,
  },
  rowLabel: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
  rowValue: {
    ...typography.bodyLg,
    color: colors.onSurface,
  },
  actions: {
    gap: spacing.sm,
  },
  helperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    minHeight: sizes.buttonHeight,
  },
  helper: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
  },
});
