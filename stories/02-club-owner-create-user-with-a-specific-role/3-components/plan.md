# Plan: Story 02, Club owner creates a user with a specific role

Status: **approved** (2026-12-08).

Decisions taken in review:
1. New switch `onboardingDone` (default `false`). When it is on, the app starts with onboarding done and `/` goes straight to the dashboard.
2. AGENTS.md rule 7 wins over the wireframe: the S1 search field has a small visible label "Search" above it, and the placeholder "Search by name or email" stays.
3. No test panel. Each error switch (`loadUsersFails`, `saveUserFails`, `deleteUserFails`) makes only the **first** try fail, and the next try works. Errors and their way out can be tested without editing the file. Criterion 22 in `1-story.md` was updated to match.
4. DESIGN.md wins over the wireframe: **+ Add user** is a filled button pinned at the bottom of S1 (the `ScreenContainer` footer), not at the top right.

No new libraries. The role and discipline selects and the S9 help sheet use a small `BottomSheet` built with React Native `Modal`.

---

## 1. Changes to existing files

| File | Change | How Story 01 keeps working |
| --- | --- | --- |
| `app/dashboard.js` (S6 → also S0 of Story 02) | **Add your first users** → `router.push('/users/new')`. The ☰ opens the new `SideMenu` (Dashboard selected, Users → `/users`). Passes `initials="MS"` to `AppBar`. Reads the owner with `api.getOwner()`. Comment becomes `// S6, S7 · Story 02: S0` | Tour dialog, tips and highlights are untouched. `AppBar` still highlights menu and profile |
| `components/AppBar.js` | New optional props: `initials` (text in the profile circle instead of the person icon), `onBack` + `backLabel` (an arrow, with optional "Back" text, in place of ☰). Help (?) is shown only when `onHelp` is given | All new props are optional. Without them the bar looks the same as today. The dashboard already passes `onHelp` |
| `components/Dialog.js` | New optional `message` prop (second line, "This cannot be undone.") and an optional `icon` per action (the trash icon on **Delete**) | Without them it renders exactly as the S6 tour dialog does now |
| `mocks/owner.json` | Add `lastName: "Sánchez"`, `role: "Admin"`, `userId: "u01"` (her id in `users.json`) | `email`, `firstName` and `clubName` are kept, so S1, S3 and S5 of Story 01 still work |
| `mocks/settings.json` | Add `loadUsersFails`, `saveUserFails`, `deleteUserFails` (all `false`, each fails only the first try) and `onboardingDone` (decision 1) | `saveFails` (E13 of Story 01) stays as it is and does not affect Story 02 |
| `services/api.js` | Keeps an in-memory copy of `users.json`. Adds the functions in section 4 and a small helper `failsOnce(name)` for the Story 02 switches | The existing four functions do not change |
| `utils/validation.js` | Add `userMessages` (Story 02 texts) and `validateUser(values)`. Reuses `isEmpty`, `isValidPhone`, `isValidPostalCode`, `isValidEmail` | `messages` is not touched: Story 01's email text ("club@example.com") is not the same as Story 02's ("name@example.com") |
| `state/onboarding.js` | When `settings.onboardingDone` is true, the initial state is `status: 'done'`, `tourOffered: true`, `club.name` from `owner.json` | With the switch off (the default), nothing changes |
| `app/_layout.js` (guard) | Status `none`: the `/users/*` pages also go to `/`, like the dashboard does. Status `in-progress`: already covered, because any route outside the steps goes to the reached step. When `onboardingDone` is on (decision 1): status `done` and path `/` goes to `/dashboard` | Criterion 19 of Story 01 (onboarding cannot be skipped) now also covers the users pages |
| `theme.js` | New sizes only (section 6) | Only additions |

---

## 2. Routes and pages

All of them are in `app/src/app/users/`. They are pushed on the root `Stack`, and no new layout is needed.

| Route file | Page | Screen IDs | State it holds | Data it loads |
| --- | --- | --- | --- | --- |
| `users/index.js` | `UsersPage` | Story 02: S1, S4, S8, E7, E12 | `users`, `loading`, `loadError` (E12), `search`, `roleFilter` (`All` or a role), `notice` (S4/S8 banner), `menuOpen` | `api.getUsers()` each time the page gets focus (`useFocusEffect`). `api.getOwner()` |
| `users/new.js` | `AddUserPage` | Story 02: S3, S9, E1–E6, E8, E13 | `saving`, `saveError` (E6), `dirty`, `discardOpen` (E8), `helpOpen` (S9) | `api.createUser(values)`, `api.getOwner()` |
| `users/[id]/index.js` | `UserDetailsPage` | Story 02: S2, S6, S7, E9, E10, E11 | `user`, `notice` (S6), `deleteError` (E9 / E11), `confirmOpen` (S7), `deleting` | `api.getUser(id)` on focus, `api.deleteUser(id)`, `api.getOwner()` (for E10) |
| `users/[id]/edit.js` | `EditUserPage` | Story 02: S5, S9, E1–E6, E8, E13 | same as `AddUserPage`, plus `user` (initial values) | `api.getUser(id)`, `api.updateUser(id, values)` |

- S1 has **+ Add user** as a filled button in the `ScreenContainer` footer, at the bottom of the screen (decision 4). Both this button and **Add your first users** on S0 open `users/new.js`.
- On S3 and S5 the iOS swipe back gesture is turned off (`<Stack.Screen options={{ gestureEnabled: false }} />`). This way, leaving the page always goes through the **Back** arrow or **Cancel**, which show E8 when the form has changed.
- **Back** with no changes, and **Discard**, call `router.back()`.

---

## 3. Components

### Reused (no change unless noted)

| Component | Used in | New optional props |
| --- | --- | --- |
| `ScreenContainer` | all four pages (ref is used to scroll to the top when a banner appears) | none |
| `AppBar` | S0, S1, S2, S3, S5 | `initials`, `onBack`, `backLabel` (see section 1) |
| `Banner` | S1 (S4, S8 info and E12 error), S2 (S6 info, and E9 and E11 error), S3/S5 (E6 error) | none |
| `Button` | everywhere (`icon` for "+ Add user" and the trash icon) | none |
| `Dialog` | S7 (Cancel outlined, Delete danger) and E8 (Keep editing outlined, Discard filled) | `message`, `action.icon` |
| `TextField` | `UserForm` (the text fields) | none |
| `StatusMessage` | E7 ("No users found" with the search icon, **Clear filters** outlined) | none |

Not used: `Checkbox`, `LogoPicker`, `PasswordRules`, `StepHeader`, `TourTip`.

### New

| Component | Props | Used in | Tokens | Why |
| --- | --- | --- | --- | --- |
| `Avatar` | `initials` (optional; otherwise a person icon), `size` (`sm` / `lg`) | `SideMenu`, `UserCard`, S2 | `surface-container`, `on-surface-variant`, `title-md`, `rounded.full` | The same circle appears in four places |
| `Badge` | `label` | `UserCard`, S2, `SideMenu` (role) | `badge` (tertiary / on-tertiary, `label-md`, `rounded.full`) | Role badge in three places |
| `SideMenu` | `visible`, `onClose`, `name`, `role`, `initials`, `items` (`[{ label, icon, selected, onPress }]`) | S0, S1 | `surface`, `secondary-container` (selected item), `list-item`, `title-md`, `elevation.floating`, scrim | The S0 menu (wireframe "Menu open"). The ☰ on S1 opens it too |
| `SearchField` | `label` (visible, "Search"), `value`, `onChangeText`, `placeholder` ("Search by name or email") | S1 | `text-field-label` (label), `text-field`, `rounded.full`, `on-surface-variant` | It has a search icon and a rounded look that `TextField` does not have. Its visible label is above it, as AGENTS rule 7 asks (decision 2), and the label is also its `accessibilityLabel` |
| `FilterChip` | `label`, `selected`, `onPress` | S1 (All, Admin, Coach, Staff, Athlete) | `chip` (secondary-container); selected uses `primary` / `on-primary` (DESIGN.md: primary is for selected states) | The DESIGN.md filter chip |
| `UserCard` | `name`, `email`, `role`, `discipline`, `onPress` | S1 | `card`, `card-title`, `body-sm`, `on-surface-variant` | One card per user |
| `BottomSheet` | `visible`, `title`, `onClose`, `children`, `footer` | `SelectField`, `FormHelpSheet` | `surface-container`, `rounded.xl` (top corners), `outline-variant` (handle), scrim, `elevation.floating` | React Native has no select or sheet. One sheet serves both uses |
| `SelectField` (forwardRef, `focus()`) | `label`, `value`, `options` (`[{ label, value }]`), `placeholder`, `onChange`, `error` | `UserForm` (Role, Discipline) | the `text-field` tokens, like `TextField` | The Role and Discipline selects with the chevron. Tapping opens a `BottomSheet` with one option per row. The error is linked like in `TextField` (shown under the field and set as `accessibilityHint`) |
| `UserForm` | `initialValues`, `submitLabel`, `onSubmit(values)` → Promise of `null` or `{ email: message }`, `onCancel`, `onDirtyChange(bool)`, `saving` | S3, S5 | uses the components above. Layout: `spacing.md` between fields, City and Postal code side by side | AGENTS.md asks for one form for S3 and S5. It holds the values and errors, runs `validateUser`, shows discipline only for Athlete or Coach (and clears it when the role changes to Admin or Staff), focuses the first field with an error (also for E5 returned by `onSubmit`), and renders **Create user** / **Save changes** and **Cancel** |
| `FormHelpSheet` | `visible`, `onClose` | S3, S5 | `BottomSheet`, `title-md`, `body-md` | S9: the fixed tips (required fields, email, mobile phone, postal code, roles, discipline) and **Got it**. It is a modal over the form, so the form stays mounted and keeps its data |

The S2 detail rows (Email, Mobile phone, Address, Discipline, with "—" when empty) appear only on S2, so they stay in that page.

---

## 4. Data

### `app/src/mocks/users.json`

Fields: `id`, `firstName`, `lastName`, `email`, `phone` (`""` when there is none), `address`, `postalCode`, `city`, `role`, `discipline` (`null` for Admin and Staff), `pendingFee`.

| id | Name | Email | Role | Discipline | Phone | Address | pendingFee |
| --- | --- | --- | --- | --- | --- | --- | --- |
| u02 | Laura Gómez | laura.gomez@example.com | Coach | 400 m | 699 210 554 | Calle Colón 24, 46004 Valencia | false |
| u03 | Javier Ruiz | javier.ruiz@example.com | Athlete | 1500 m | 634 908 112 | Calle Sueca 15, 46006 Valencia | **true** |
| u01 | Marta Sánchez | marta@example.com | Admin | — | 600 111 222 | Calle Mayor 1, 46001 Valencia | false |
| u04 | Ana Torres | ana.torres@example.com | Athlete | 100 m | 611 223 344 | Calle Cádiz 7, 46006 Valencia | false |
| u05 | Carlos Méndez | carlos.mendez@example.com | Staff | — | 622 334 455 | Avenida del Puerto 30, 46023 Valencia | false |
| u06 | Elena Vidal | elena.vidal@example.com | Coach | Marathon | 633 445 566 | Calle Russafa 12, 46004 Valencia | false |
| u07 | Pablo Herrera | pablo.herrera@example.com | Athlete | Long jump | 644 556 677 | Calle Xàtiva 3, 46002 Valencia | false |
| u08 | Irene Castro | irene.castro@example.com | Athlete | High jump | 655 667 788 | Calle Sagunto 40, 46009 Valencia | **true** |
| u09 | Raúl Ortega | raul.ortega@example.com | Athlete | Shot put | *(empty)* | Calle Alboraya 9, 46010 Valencia | false |
| u10 | Lucía Romero | lucia.romero@example.com | Staff | — | 677 889 900 | Calle Guillem de Castro 5, 46001 Valencia | false |

The order is the list order (it matches the wireframes). New users go first. All four roles appear, two athletes have a pending fee, and one user has no phone.

### `app/src/mocks/settings.json`

```json
{ "delayMs": 800, "saveFails": false, "showDevShortcut": false,
  "onboardingDone": false, "loadUsersFails": false, "saveUserFails": false, "deleteUserFails": false }
```

### New `api` functions (each waits `delayMs`, except `getOwner`)

| Function | Returns | Error it simulates |
| --- | --- | --- |
| `getOwner()` | `{ firstName, lastName, fullName, initials: 'MS', role, userId, email }`. It is synchronous: it is the signed-in session, not a server call, so the `AppBar` never shows empty initials | none |
| `getUsers()` | a copy of the in-memory list | E12: throws `Error('load-failed')` on the first try when `loadUsersFails` is on |
| `getUser(id)` | the user, or `null` | none |
| `createUser(values)` | `{ ok: true, user }` (new id, `pendingFee: false`, added first) or `{ ok: false, field: 'email' }` | E5: the email is already used (the check ignores upper and lower case). E6: throws on the first try when `saveUserFails` is on (checked after E5) |
| `updateUser(id, values)` | `{ ok: true, user }` or `{ ok: false, field: 'email' }` | E5 (against the other users only). E6 on the first try (`saveUserFails`, which `createUser` and `updateUser` share) |
| `deleteUser(id)` | `{ ok: true, user }` or `{ ok: false, reason: 'pendingFee' }` | E11: throws on the first try when `deleteUserFails` is on (checked first: if the server is down, nothing else can be checked). E9: `pendingFee: true`, on every try. It also refuses the owner's own id (defensive; the UI already hides the button) |

**First-try-only errors (decision 3).** `api.js` keeps a set of the switches that have already failed once. `failsOnce(name)` returns `true` only when `settings[name]` is on and that switch has not failed yet, and then marks it as failed. The next call works, so each switch fails exactly once per app run. Reloading the app (shake → Reload in Expo Go) clears the set, so the error can be seen again. `saveFails` of Story 01 keeps its old behaviour (it fails every time).

`validateUser(values)` in `utils/validation.js` returns errors in field order: first name, last name, email, mobile phone, address, city, postal code, role, discipline. Its rules are E1 (required; mobile phone is optional), E2, E3, E13 and E4 (discipline when the role is Athlete or Coach).

---

## 5. Navigation and banners

- **S0 → S1 / S3:** ☰ → `SideMenu` → **Users** calls `router.navigate('/users')`, and **Dashboard** calls `router.navigate('/dashboard')`. **Add your first users** calls `router.push('/users/new')`. On S1, **+ Add user** (bottom of the screen) pushes `/users/new` and a card pushes `/users/[id]`.
- **Banners after navigating:** these use a `notice` route param, with `router.dismissTo`. It goes back to the screen if it is in the stack, or replaces the current screen if it is not, so Back never returns to a form that was already submitted.
  - **S4:** S3 → `dismissTo({ pathname: '/users', params: { notice: 'created', email } })`. From S0 → S3, S1 is not in the stack, so S3 is replaced by S1 and Back goes to S0.
  - **S6:** S5 → `dismissTo({ pathname: '/users/[id]', params: { id, notice: 'saved' } })`.
  - **S8:** S2 → `dismissTo({ pathname: '/users', params: { notice: 'deleted', name } })`.
  - When the page gets focus, it reloads its data, copies the param into its `notice` state, and clears the param (`router.setParams({ notice: undefined })`). The banner then shows once, and does not appear again when the owner comes back from S2. The page scrolls to the top so the banner can be seen.
- **Delete errors (E9, E11) stay visible:** `deleteError` is cleared only when a new delete starts (in `confirmDelete`) or when the owner leaves S2 (the cleanup of the focus effect). The focus effect never clears it when the page gets focus. (Fix from testing: before, E9 and E11 did not show on the iPhone.)
- **Same-page states:** E6 and E9/E11 are banners at the top of their own page. E7 and E12 replace the list. S7 and E8 are `Dialog`s. S9 is the `FormHelpSheet`.
- **Banner positions (as in the wireframes):** on S1, S4/S8 and E12 sit under the chips. On S2, S6/E9/E11 sit above the avatar. On S3/S5, E6 sits above the first field.

---

## 6. Styles

- **Global (`theme.js`)**: all colours, the type scale, spacing and radius stay as they are. New entries in `sizes` (raw values may only live in this file): `avatarSm: 40`, `avatarLg: 72`, `chipHeight: 32`, `sideMenuWidth: 300`, `sheetHandleWidth: 32`, `sheetHandleHeight: 4`.
- **In each component's `StyleSheet`**: its layout (rows, gaps, padding from `spacing`), which token pairs it uses (for example `Badge`: tertiary/on-tertiary; selected `FilterChip`: primary/on-primary), and scrims (the existing `sizes.scrimOpacity` over `onSurface`).
- **In pages**: only page layout (S1 heading, the S2 detail rows, button stacks). No colour is hard-coded anywhere.

**Branding update (2026-12-08).** DESIGN.md was changed first (it lints with 0 errors and 0 warnings), then the code:
- **New colour tokens** in DESIGN.md and `theme.js`: `tertiary-container` #FFDF9E (light gold) with `on-tertiary-container` #5B4300 (7.2:1), and `surface-container-high` #ECE6F0 (on-surface 13.9:1). All new pairs are at WCAG AA or above.
- **`AppBar`** (`top-app-bar`): primary band with on-primary title, icons and back label. It spans the full screen width (negative `spacing.marginMobile` margins, the same padding inside, so the buttons do not move). The profile circle uses primary-container / on-primary-container, and the tour highlight ring is tertiary-container (a primary ring would not show on the primary bar).
- **`Badge`**: new `variant` prop, one per role: `admin` (primary / on-primary), `coach` (primary-container / on-primary-container), `staff` (surface-container-high / on-surface), `athlete` (tertiary-container / on-tertiary-container). The default stays tertiary / on-tertiary. `UserCard`, S2 and `SideMenu` pass `role.toLowerCase()`.
- **`Avatar`** (`avatar`): primary-container circle with the initials in on-primary-container, `title-md`. `UserCard` derives the initials from the name, and S2 from the first and last name. The person icon is only a fallback.
- **Cards** (`card`, `card-border`): `UserCard` and the S2 detail rows use surface-container-high with a 1 px outline-variant border, and still no shadow.
- **S2 header** (`page-header`): a primary-container band across the full width behind the avatar, name and role badge. The name is on-primary-container. The avatar sits in a small surface ring so it stands out from the band, which is the same colour.
- **S0 dashboard header**: see the Story 01 plan (page header band and the new `ClubLogo`).

**Lavender page update (2026-12-08).** Layouts, texts and behaviour do not change.
- **New token** in DESIGN.md and `theme.js`: `surface-container-lowest` #FFFFFF (`surfaceContainerLowest`). DESIGN.md lints with 0 errors and 0 warnings.
- **Page background** (`page`): `surfaceContainer` (light lavender) in `ScreenContainer` (safe area and footer) and in the `contentStyle` of the root and `(onboarding)` stacks.
- **Content on the page is `surfaceContainerLowest` (white):** text fields (`TextField`, `SearchField`, `SelectField`, the `LogoPicker` preview), cards, `Dialog`, `TourTip`, `BottomSheet`, the `SideMenu` panel and its items (list items), and the `StatusMessage` icon circle (which would otherwise disappear into the page).
- **Borders:** cards keep the 1 px `outlineVariant` border. Text fields keep their 1 px `outline` border: `outlineVariant` on white is only 1.7:1, under the 3:1 WCAG asks for the edge of a form field, while `outline` is 4.6:1.
- **Contrast checked:** on the lavender page, on-surface is 14.9:1, on-surface-variant 8.1:1, primary 8.2:1 and error 5.7:1. On white, every text is higher (error 6.5:1 is the lowest). All are WCAG AA or above.
- Unchanged: outlined buttons keep `surface` (DESIGN.md `button-outlined`), and a read-only `TextField` keeps `surfaceContainer`, so it looks different from an editable (white) field.
- In Story 02: `UserCard` and the S2 detail card are white (they were surface-container-high), and the ring around the S2 avatar is white.

---

## 7. Acceptance criteria

Start: finish Story 01, or turn on `onboardingDone`. Switches are in `app/src/mocks/settings.json`. An error switch fails only the first try, so to see the error again, reload the app.

| # | Covered by | How to test by hand |
| --- | --- | --- |
| 1 | `dashboard.js`, `SideMenu`, `UsersPage`, `UserCard` | S0 → ☰ → **Users**: you see 10 cards, each with name, email and role badge |
| 2 | `dashboard.js`, `AddUserPage`, `dismissTo` | S0 → **Add your first users** → fill in valid data → **Create user**: you see S1 with the S4 banner. Back goes to S0 |
| 3 | `UsersPage` (search) | Type "laura", then "ruiz@": only the matching cards stay |
| 4 | `FilterChip` | Tap **Coach**: Laura and Elena. Tap **All**: 10 |
| 5 | `UserDetailsPage` | Tap Laura: email, phone, "Calle Colón 24, 46004 Valencia", 400 m |
| 6 | `UserForm` | On S3 switch Role between Admin/Staff (no Discipline) and Athlete/Coach (Discipline appears) |
| 7 | `AddUserPage`, `UsersPage` | Create Sergio Navarro (sergio.navarro@example.com): banner "User created. We have sent an invitation to sergio.navarro@example.com.", first card, "11 users" |
| 8 | `UserForm`, `validateUser` | Leave First name empty → **Create user** (and on S5 empty Last name → **Save changes**): "This field is required", cursor in that field |
| 9 | `validateUser` | Email "ana@" → E2 |
| 10 | `validateUser` | Phone "12ab" → E3. Empty the phone → the user is created |
| 11 | `validateUser` | Role Athlete, no discipline → E4 under Discipline |
| 12 | `api.createUser` | Email laura.gomez@example.com → E5, focus on Email. The list still has the same count |
| 13 | `saveUserFails`, `AddUserPage`, `EditUserPage` | Set `saveUserFails: true`, reload. S3 with valid data → **Create user**: E6 banner, data kept → tap **Create user** again: S4. Reload, then S5 → **Save changes**: E6, data kept → tap again: S6 |
| 14 | `UsersPage`, `StatusMessage` | Search "pedro" (or Staff + "laura"): "No users found" → **Clear filters**: 10 users, search empty, **All** selected |
| 15 | `EditUserPage` | S2 Laura → **Edit user**: every field filled in, discipline 400 m |
| 16 | `EditUserPage`, `UserDetailsPage` | Change the phone → **Save changes**: S2 with the new phone and "Changes saved." |
| 17 | `UserForm` (`onDirtyChange`), E8 `Dialog` | Type something → **Cancel** (or ←): dialog. **Keep editing** keeps the data. **Discard** goes back with no change. With no changes: back with no dialog. Typing a value and then deleting it again counts as no change |
| 18 | `UserDetailsPage`, S7 `Dialog` | Ana Torres → **Delete user** → **Cancel**: still there. Again → **Delete**: S1 with "Ana Torres has been deleted.", 9 users, no Ana card |
| 19 | `api.deleteUser` (`pendingFee`) | Javier Ruiz → **Delete user** → **Delete**: E9 banner on S2. Back: Javier is still in the list |
| 20 | `UserDetailsPage` (`owner.userId`) | Open Marta Sánchez: no **Delete user**, and "You cannot delete your own account." |
| 21 | `deleteUserFails`, `UserDetailsPage` | Set `deleteUserFails: true`, reload. Pablo Herrera → **Delete user** → **Delete**: E11 banner. Back: he is still in the list. Way out: **Delete user** → **Delete** again: S8 |
| 22 | `loadUsersFails`, `UsersPage` | Set `loadUsersFails: true`, reload. Open S1: "We could not load the users." + **Try again** → tap it: the 10 users are shown, with no change to the file |
| 23 | `validateUser` | Postal code "460" on S3 and on S5 → "The postal code must have 5 digits" |
| 24 | `AppBar` (`initials`), `UsersPage`, `SideMenu` | "MS" on S0, S1, S2, S3, S5. "Signed in as Marta Sánchez (Admin)" under the title on S1. The menu shows "Marta Sánchez" + Admin badge |
| 25 | `FormHelpSheet`, `BottomSheet` | Type in some fields on S3 (and S5) → (?): sheet with a tip for every field → **Got it**: the data is still there |

