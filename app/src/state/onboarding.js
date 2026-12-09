// Shared onboarding state (React context). It keeps the form data of the three steps,
// so going Back never loses what the owner typed. Kept in memory only.
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import settings from '../mocks/settings.json';
import owner from '../mocks/owner.json';

// Order of the onboarding steps (route names inside the (onboarding) group)
export const STEPS = ['password', 'profile', 'club'];

// Empty state before a link is checked
const initialState = {
  status: 'none', // 'none' | 'in-progress' | 'done'
  reachedStep: 'password', // furthest step the owner may open; it only moves forward
  email: '',
  password: { password: '', repeat: '', acceptTerms: false, acceptNews: false },
  profile: { firstName: '', lastName: '', phone: '' },
  club: { name: '', city: '', address: '', postalCode: '', email: '', logo: null },
  tourOffered: false,
};

// Story 02 test switch (settings.onboardingDone): start with onboarding already done
const doneState = {
  ...initialState,
  status: 'done',
  reachedStep: 'club',
  email: owner.email,
  club: { ...initialState.club, name: owner.clubName },
  tourOffered: true,
};

const OnboardingContext = createContext(null);

// Provider mounted once in the root layout
export function OnboardingProvider({ children }) {
  const [state, setState] = useState(settings.onboardingDone ? doneState : initialState);

  // A valid link starts onboarding at step 1; the club contact email is prefilled
  const start = useCallback((owner) => {
    setState({
      ...initialState,
      status: 'in-progress',
      reachedStep: 'password',
      email: owner.email,
      club: { ...initialState.club, email: owner.email },
    });
  }, []);

  // Updates some fields of one section ('password', 'profile' or 'club')
  const update = useCallback((section, values) => {
    setState((prev) => ({ ...prev, [section]: { ...prev[section], ...values } }));
  }, []);

  // Continue unlocks a step: keeps the furthest of the reached step and the new one (never moves back)
  const reachStep = useCallback((step) => {
    setState((prev) =>
      STEPS.indexOf(step) > STEPS.indexOf(prev.reachedStep) ? { ...prev, reachedStep: step } : prev
    );
  }, []);

  // Finish setup worked: onboarding is done, keep the saved club name
  const finish = useCallback((club) => {
    setState((prev) => ({ ...prev, status: 'done', club: { ...prev.club, name: club.name } }));
  }, []);

  // The S6 tour dialog was shown once
  const markTourOffered = useCallback(() => {
    setState((prev) => ({ ...prev, tourOffered: true }));
  }, []);

  const value = useMemo(
    () => ({ ...state, start, update, reachStep, finish, markTourOffered }),
    [state, start, update, reachStep, finish, markTourOffered]
  );

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

// Hook used by the pages and layouts
export function useOnboarding() {
  return useContext(OnboardingContext);
}
