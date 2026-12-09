// S6, S7 · Story 02: S0
// Dashboard, first visit. The tour dialog shows on the first visit only; the quick tour (S7)
// is an overlay on this page, not a new route. Story 02: Add your first users opens S3 and the menu (☰)
// opens the side menu (Dashboard, Users). The page header shows the club logo chosen in S5 of Story 01,
// or the default "FSC" crest when there is none.
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useOnboarding } from '../state/onboarding';
import { getOwner } from '../services/api';
import ScreenContainer from '../components/ScreenContainer';
import AppBar from '../components/AppBar';
import Banner from '../components/Banner';
import Button from '../components/Button';
import Dialog from '../components/Dialog';
import TourTip from '../components/TourTip';
import SideMenu from '../components/SideMenu';
import ClubLogo from '../components/ClubLogo';
import { colors, sizes, spacing, typography } from '../theme';

// The three tips of the quick tour and what each one highlights
const TIPS = [
  { target: 'menu', title: 'Menu', text: 'open it to move around the app.' },
  { target: 'profile', title: 'Profile', text: 'see and edit your details here.' },
  { target: 'addUsers', title: 'Add your first users', text: 'invite the people of your club.' },
];

export default function DashboardPage() {
  const { club, tourOffered, markTourOffered } = useOnboarding();
  const [dialogOpen, setDialogOpen] = useState(!tourOffered);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [tourStep, setTourStep] = useState(null); // null, or 1 to 3
  const [mainY, setMainY] = useState(0);
  const [buttonBottom, setButtonBottom] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const owner = getOwner();

  // Story 02: side menu items (Dashboard is this page)
  const menuItems = [
    { label: 'Dashboard', icon: 'home', selected: true, onPress: () => setMenuOpen(false) },
    {
      label: 'Users',
      icon: 'people-outline',
      selected: false,
      onPress: () => {
        setMenuOpen(false);
        router.navigate('/users');
      },
    },
  ];

  // Remember that the dialog was offered, so it shows on the first visit only
  useEffect(() => {
    if (!tourOffered) markTourOffered();
  }, [tourOffered, markTourOffered]);

  // Dialog actions
  const startTour = () => {
    setDialogOpen(false);
    setTourStep(1);
  };
  const notNow = () => {
    setDialogOpen(false);
    setBannerVisible(true);
  };

  // Tour actions: Next, Done and Skip tour (closing returns to S6 without the dialog)
  const nextTip = () => setTourStep((step) => (step < TIPS.length ? step + 1 : null));
  const skipTour = () => setTourStep(null);

  const tip = tourStep ? TIPS[tourStep - 1] : null;
  const appBarHighlight = tip && tip.target !== 'addUsers' ? tip.target : null;
  const highlightButton = tip?.target === 'addUsers';
  // Tip card goes under the highlighted element
  const tipTop = highlightButton ? mainY + buttonBottom + spacing.sm : sizes.appBarHeight;

  return (
    <ScreenContainer scroll={false}>
      {/* Top app bar (dimmed while the tour highlights the button) */}
      <View>
        <AppBar
          title="Club Manager"
          onMenu={() => setMenuOpen(true)}
          onHelp={() => {}}
          onProfile={() => {}}
          highlight={appBarHighlight}
          initials={owner.initials}
        />
        {highlightButton ? <View style={[styles.scrim, styles.scrimBar]} /> : null}
      </View>

      {/* Main content */}
      <View style={styles.main} onLayout={(event) => setMainY(event.nativeEvent.layout.y)}>
        {bannerVisible ? (
          <Banner variant="info" message="You can start the tour any time from Help (?)" />
        ) : null}

        {/* Page header band: club logo, title and club name */}
        <View style={styles.heading}>
          <ClubLogo uri={club.logo?.uri} initials="FSC" />
          <Text style={styles.title} accessibilityRole="header">
            Your club is ready
          </Text>
          <Text style={styles.clubName}>{club.name}</Text>
        </View>

        <View
          style={highlightButton && styles.lifted}
          onLayout={(event) => {
            const { y, height } = event.nativeEvent.layout;
            setButtonBottom(y + height);
          }}
        >
          <Button label="Add your first users" onPress={() => router.push('/users/new')} />
        </View>

        {/* S7: scrim over the content while the tour is open */}
        {tip ? <View style={[styles.scrim, styles.scrimMain]} /> : null}
      </View>

      {/* S7: the tip card */}
      {tip ? (
        <View style={[styles.tip, { top: tipTop }]}>
          <TourTip
            step={tourStep}
            total={TIPS.length}
            title={tip.title}
            text={tip.text}
            onNext={nextTip}
            onSkip={skipTour}
            isLast={tourStep === TIPS.length}
          />
        </View>
      ) : null}

      {/* S6: tour dialog, first visit only */}
      <Dialog
        visible={dialogOpen}
        title="Do you want a quick tour of the app?"
        actions={[
          { label: 'Not now', variant: 'text', onPress: notNow },
          { label: 'Start tour', variant: 'filled', onPress: startTour },
        ]}
      />

      {/* Story 02: side menu */}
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

// Page layout and the tour overlay
const styles = StyleSheet.create({
  main: {
    flex: 1,
    gap: spacing.lg,
  },
  heading: {
    gap: spacing.xs,
    marginHorizontal: -spacing.marginMobile,
    padding: spacing.lg,
    backgroundColor: colors.primaryContainer,
  },
  title: {
    ...typography.headlineSm,
    color: colors.onPrimaryContainer,
    marginTop: spacing.sm,
  },
  clubName: {
    ...typography.bodyMd,
    color: colors.onPrimaryContainer,
  },
  scrim: {
    position: 'absolute',
    left: -spacing.marginMobile,
    right: -spacing.marginMobile,
    backgroundColor: colors.onSurface,
    opacity: sizes.scrimOpacity,
    zIndex: 1,
  },
  scrimBar: {
    top: 0,
    bottom: 0,
  },
  scrimMain: {
    top: -spacing.lg,
    bottom: 0,
  },
  lifted: {
    zIndex: 2,
  },
  tip: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 3,
  },
});
