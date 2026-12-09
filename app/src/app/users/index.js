// Story 02: S1, S4, S8, E7, E12
// Users: the list of the club users, with search and role filter chips.
// S4 (user created) and S8 (user deleted) are info banners, set by the "notice" route param.
import { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { getOwner, getUsers } from '../../services/api';
import { useOnboarding } from '../../state/onboarding';
import ScreenContainer from '../../components/ScreenContainer';
import AppBar from '../../components/AppBar';
import Banner from '../../components/Banner';
import Button from '../../components/Button';
import SearchField from '../../components/SearchField';
import FilterChip from '../../components/FilterChip';
import UserCard from '../../components/UserCard';
import StatusMessage from '../../components/StatusMessage';
import SideMenu from '../../components/SideMenu';
import { colors, spacing, typography } from '../../theme';

const FILTERS = ['All', 'Admin', 'Coach', 'Staff', 'Athlete'];

// Text of the S4 and S8 banners
function noticeMessage(params) {
  if (params.notice === 'created') {
    return `User created. We have sent an invitation to ${params.email}.`;
  }
  if (params.notice === 'deleted') return `${params.name} has been deleted.`;
  return null;
}

export default function UsersPage() {
  const params = useLocalSearchParams();
  const { club } = useOnboarding();
  const owner = getOwner();
  const [users, setUsers] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [notice, setNotice] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollRef = useRef(null);

  // Latest route params, read when the page gets focus
  const paramsRef = useRef(params);
  paramsRef.current = params;

  // Loads the list (E12 when it fails)
  const load = useCallback(async () => {
    setLoadError(false);
    try {
      setUsers(await getUsers());
    } catch {
      setUsers(null);
      setLoadError(true);
    }
  }, []);

  // Each time the page gets focus: reload, show the notice once, then clear the param
  useFocusEffect(
    useCallback(() => {
      load();
      const message = noticeMessage(paramsRef.current);
      setNotice(message);
      if (message) {
        router.setParams({ notice: undefined, email: undefined, name: undefined });
        scrollRef.current?.scrollTo({ y: 0, animated: true });
      }
    }, [load])
  );

  // E12 way out
  const tryAgain = () => {
    setUsers(null);
    setLoadError(false);
    load();
  };

  // E7 way out
  const clearFilters = () => {
    setSearch('');
    setRoleFilter('All');
  };

  // Search by name or email, and filter by role
  const query = search.trim().toLowerCase();
  const shown = (users || []).filter((user) => {
    const name = `${user.firstName} ${user.lastName}`.toLowerCase();
    const matchesSearch = !query || name.includes(query) || user.email.toLowerCase().includes(query);
    const matchesRole = roleFilter === 'All' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  // Side menu items (Users is this page)
  const menuItems = [
    {
      label: 'Dashboard',
      icon: 'home',
      selected: false,
      onPress: () => {
        setMenuOpen(false);
        router.navigate('/dashboard');
      },
    },
    { label: 'Users', icon: 'people-outline', selected: true, onPress: () => setMenuOpen(false) },
  ];

  return (
    <ScreenContainer
      ref={scrollRef}
      footer={
        <Button label="Add user" icon="add" onPress={() => router.push('/users/new')} />
      }
    >
      <AppBar
        title={club.name}
        onMenu={() => setMenuOpen(true)}
        onProfile={() => {}}
        initials={owner.initials}
      />

      {/* Title, who is signed in and the number of users */}
      <View style={styles.heading}>
        <Text style={styles.title} accessibilityRole="header">
          Users
        </Text>
        <Text style={styles.meta}>{`Signed in as ${owner.fullName} (${owner.role})`}</Text>
        {users ? (
          <Text style={styles.meta}>{`${users.length} ${users.length === 1 ? 'user' : 'users'}`}</Text>
        ) : null}
      </View>

      {/* Search and role filter */}
      <View style={styles.filters}>
        <SearchField
          label="Search"
          value={search}
          onChangeText={setSearch}
          placeholder="Search by name or email"
        />
        <View style={styles.chips}>
          {FILTERS.map((filter) => (
            <FilterChip
              key={filter}
              label={filter}
              selected={roleFilter === filter}
              onPress={() => setRoleFilter(filter)}
            />
          ))}
        </View>
      </View>

      {/* S4 / S8: info banner */}
      {notice ? <Banner variant="info" message={notice} /> : null}

      {/* E12: the list could not be loaded */}
      {loadError ? (
        <View style={styles.list}>
          <Banner variant="error" message="We could not load the users." />
          <Button label="Try again" variant="outlined" onPress={tryAgain} />
        </View>
      ) : null}

      {/* Loading */}
      {!users && !loadError ? <ActivityIndicator color={colors.primary} /> : null}

      {/* E7: no users found */}
      {users && shown.length === 0 ? (
        <StatusMessage icon="search" title="No users found">
          <Button label="Clear filters" variant="outlined" onPress={clearFilters} />
        </StatusMessage>
      ) : null}

      {/* One card per user */}
      {users && shown.length > 0 ? (
        <View style={styles.list}>
          {shown.map((user) => (
            <UserCard
              key={user.id}
              name={`${user.firstName} ${user.lastName}`}
              email={user.email}
              role={user.role}
              discipline={user.discipline}
              onPress={() => router.push(`/users/${user.id}`)}
            />
          ))}
        </View>
      ) : null}

      {/* Side menu */}
      <SideMenu
        visible={menuOpen}
        onClose={() => setMenuOpen(false)}
        name={owner.fullName}
        role={owner.role}
        initials={owner.initials}
        items={menuItems}
      />
    </ScreenContainer>
  );
}

// Page layout
const styles = StyleSheet.create({
  heading: {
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
  filters: {
    gap: spacing.md,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  list: {
    gap: spacing.sm,
  },
});
