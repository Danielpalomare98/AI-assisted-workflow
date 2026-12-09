// Simulated server. Every call waits settings.delayMs and returns a Promise.
// Errors are switched on from src/mocks/settings.json.
import links from '../mocks/links.json';
import owner from '../mocks/owner.json';
import settings from '../mocks/settings.json';
import usersData from '../mocks/users.json';
import { maskEmail, needsDiscipline } from '../utils/validation';

// Waits the simulated network delay
function delay() {
  return new Promise((resolve) => setTimeout(resolve, settings.delayMs));
}

// S1: the welcome email data and the test links
export async function getWelcomeEmail() {
  await delay();
  return { owner, links };
}

// S2: checks a one-time link. E1 expired, E2 used, E3 unknown or empty token
export async function checkLink(token) {
  await delay();
  const link = links.find((item) => item.token === token && item.status);
  if (!token || !link) return { ok: false, reason: 'invalid' };
  if (link.status === 'used') return { ok: false, reason: 'used' };
  if (new Date(link.expiresAt) < new Date()) return { ok: false, reason: 'expired' };
  return { ok: true, owner };
}

// E1/E2 way out: sends a new link and returns the masked email
export async function sendNewLink(token) {
  await delay();
  return { maskedEmail: maskEmail(owner.email) };
}

// S5: saves the three onboarding steps. Fails (E13) when settings.saveFails is true
export async function saveOnboarding({ password, profile, club }) {
  await delay();
  if (settings.saveFails) throw new Error('save-failed');
  return { ok: true, club: { name: club.name } };
}

// ---------- Story 02: users ----------

// In-memory copy of users.json: changes are seen by every page until the app is reloaded
let users = usersData.map((user) => ({ ...user }));
let nextId = users.length; // the next new user is u11

// Story 02 error switches fail only the first try: the next call works.
// Reloading the app clears this set, so the error can be seen again.
const failedOnce = new Set();
function failsOnce(name) {
  if (!settings[name] || failedOnce.has(name)) return false;
  failedOnce.add(name);
  return true;
}

// True when another user (not excludeId) already has this email, ignoring upper and lower case
function emailUsed(email, excludeId) {
  const wanted = email.trim().toLowerCase();
  return users.some((user) => user.id !== excludeId && user.email.toLowerCase() === wanted);
}

// Clean form values before saving: trimmed text, and no discipline for Admin and Staff
function cleanValues(values) {
  return {
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    email: values.email.trim(),
    phone: (values.phone || '').trim(),
    address: values.address.trim(),
    postalCode: values.postalCode.trim(),
    city: values.city.trim(),
    role: values.role,
    discipline: needsDiscipline(values.role) ? values.discipline : null,
  };
}

// The signed-in owner (the session, not a server call, so it is synchronous)
export function getOwner() {
  return {
    firstName: owner.firstName,
    lastName: owner.lastName,
    fullName: `${owner.firstName} ${owner.lastName}`,
    initials: `${owner.firstName.charAt(0)}${owner.lastName.charAt(0)}`,
    role: owner.role,
    userId: owner.userId,
    email: owner.email,
  };
}

// S1: the list of users. E12 on the first try when settings.loadUsersFails is true
export async function getUsers() {
  await delay();
  if (failsOnce('loadUsersFails')) throw new Error('load-failed');
  return users.map((user) => ({ ...user }));
}

// S2, S5: one user, or null
export async function getUser(id) {
  await delay();
  const user = users.find((item) => item.id === id);
  return user ? { ...user } : null;
}

// S3: creates a user (first in the list). E5 email already used; E6 on the first try
// when settings.saveUserFails is true (checked after E5)
export async function createUser(values) {
  await delay();
  if (emailUsed(values.email)) return { ok: false, field: 'email' };
  if (failsOnce('saveUserFails')) throw new Error('save-failed');
  const user = { id: `u${String(++nextId).padStart(2, '0')}`, ...cleanValues(values), pendingFee: false };
  users = [user, ...users];
  return { ok: true, user: { ...user } };
}

// S5: saves the changes. E5 against the other users only; E6 on the first try (saveUserFails)
export async function updateUser(id, values) {
  await delay();
  if (emailUsed(values.email, id)) return { ok: false, field: 'email' };
  if (failsOnce('saveUserFails')) throw new Error('save-failed');
  users = users.map((user) => (user.id === id ? { ...user, ...cleanValues(values) } : user));
  const user = users.find((item) => item.id === id);
  return { ok: true, user: { ...user } };
}

// S7: deletes a user. E11 on the first try when settings.deleteUserFails is true (checked first);
// E9 when the membership fee is still pending. The owner's own account is refused too
export async function deleteUser(id) {
  await delay();
  if (failsOnce('deleteUserFails')) throw new Error('delete-failed');
  const user = users.find((item) => item.id === id);
  if (!user || id === owner.userId) return { ok: false, reason: 'notAllowed' };
  if (user.pendingFee) return { ok: false, reason: 'pendingFee' };
  users = users.filter((item) => item.id !== id);
  return { ok: true, user: { ...user } };
}
