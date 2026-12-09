# Plan: Story 01, Club owner's first login

Status: **approved** (2026-12-07).

Decisions taken in review:
1. The onboarding provider and the guard go in the root `_layout.js`. `(onboarding)/_layout.js` keeps the step order inside the group. AGENTS.md was updated to match.
2. Criterion 19 can be tested two ways: a deep link, and a "Test: open dashboard" button. `showDevShortcut` is `false` by default.
3. The logo picker allows images and videos, so that E12 can be tested on an iPhone.

---

## 1. Project setup

- Create the project in `app/` with `npx create-expo-app@latest app --template blank` (JavaScript). Then add Expo Router and move the routes to `app/src/app/`. Expo Router finds `src/app/` on its own.
- `app/package.json`: `"main": "expo-router/entry"`. `app.json`: `scheme: "clubmanager"` so deep links work (needed to test criterion 19).
- Install with `npx expo install` so the versions match the Expo Go SDK.

| Package | Why |
| --- | --- |
| `expo-router` (+ `react-native-screens`, `react-native-safe-area-context`, `expo-linking`, `expo-constants`, `expo-status-bar`) | Routing the stack requires |
| `expo-image-picker` | Choosing the logo on S5. AGENTS.md allows it |
| `expo-font` + `@expo-google-fonts/roboto` (400 and 500 only) | DESIGN.md uses Roboto, and iOS does not include it |
| `@expo/vector-icons` (comes with Expo) | Icons: rule ticks and crosses, menu, help (?), avatar, envelope, clock and link icons |

No other libraries. The shared state uses React context, and validation is plain JavaScript.

**Folder layout**

```
app/src/
  app/          routes (pages)
  components/   reusable UI, one file each
  state/        onboarding.js (context provider + hook)
  services/     api.js (simulated server)
  mocks/        links.json, owner.json, settings.json
  utils/        validation.js (pure functions: rules, formats, maskEmail)
  theme.js      DESIGN.md tokens
```

---

## 2. Routes and pages

| Route file (`app/src/app/`) | Page | Screen IDs | State it holds | Data it loads |
| --- | --- | --- | --- | --- |
| `_layout.js` | Root layout | (guard for every route) | none (mounts `OnboardingProvider`, loads fonts, runs the onboarding guard) | none |
| `index.js` | `WelcomeEmailPage` | S1 | none | `api.getWelcomeEmail()`: owner, club and the test links |
| `link/[token].js` | `CheckLinkPage` | S2, E1, E2, E3, plus "new link sent" | `status`: `checking` / `expired` / `used` / `invalid` / `sent`; `sending` | `api.checkLink(token)`, `api.sendNewLink(token)` |
| `(onboarding)/_layout.js` | Onboarding layout | (step order) | none (reads the context, redirects, renders a `Stack` with no header) | none |
| `(onboarding)/password.js` | `CreatePasswordPage` | S3, E4, E5, E6, E7 | `errors`, `submitted` (form values live in the context) | email from the context |
| `(onboarding)/profile.js` | `YourProfilePage` | S4, E7, E8 | `errors` | context |
| `(onboarding)/club.js` | `YourClubPage` | S5, E7, E9, E10, E11, E12, E13 | `errors`, `saving`, `saveError` (E13) | `api.saveOnboarding(data)` |
| `dashboard.js` | `DashboardPage` | S6, S7 (overlay) | `dialogOpen`, `bannerVisible`, `tourStep` (null or 1 to 3) | club name and logo from the context (the logo was added with the branding update, see section 6) |
| `legal/[doc].js` | `LegalPlaceholderPage` | (out of scope: placeholder for Terms and Privacy) | none | none |

Notes:
- S2 shows the loader, then goes to `/password` with `router.replace` (so Back does not return to S2), or shows E1, E2 or E3 on the same page. **Send me a new link** shows "We have sent a new link to m\*\*\*\*@example.com" on the same page.
- **Contact support** opens `mailto:support@example.com` with `Linking`, called by the page.
- **Back** on S4 and S5 calls `router.back()`.

---

## 3. Components

All are in `app/src/components/`. They only get props: they never import JSON, the API module or the router.

| Component | Props | Used in | DESIGN.md tokens |
| --- | --- | --- | --- |
| `ScreenContainer` | `children`, `footer` (pinned bottom action), `scroll` (default true), `centered` | every page | `page`, `spacing.margin-mobile` |
| `Button` | `label`, `onPress`, `variant` (`filled` / `tonal` / `outlined` / `text` / `danger`), `loading`, `disabled`, `icon`, `accessibilityHint` | every page | `button-filled`, `button-tonal`, `button-outlined`, `button-text`, `button-danger` |
| `TextField` (forwardRef, so `ref.focus()` works) | `label`, `value`, `onChangeText`, `helperText`, `error`, `readOnly`, `secureTextEntry`, `keyboardType`, `autoComplete`, `textContentType` | S3, S4, S5 | `text-field`, `text-field-label`, `text-field-border`, `text-field-error`, `helper-text` |
| `Checkbox` (forwardRef) | `checked`, `onChange`, `label` (array of parts: plain text or `{ text, onPress }` for links), `error` | S3 (consent and news) | `text-field-error`, `body-md`, `primary` |
| `PasswordRules` | `rules` (`[{ label, met }]`), `showErrors` (E4: rules not met in `error` colour with a cross) | S3 | `body-sm`, `on-surface-variant`, `error`, `primary` |
| `Banner` | `variant` (`error` / `info`), `message`, `icon` | S5 (E13), S6 ("You can start the tour…") | `banner-error`, `banner-info` |
| `StepHeader` | `step`, `total` (shows "Step 1 of 3" and a 3-segment progress bar), `title` | S3, S4, S5 | `body-sm`, `headline-sm` (`page-title`), `primary`, `outline-variant` |
| `Dialog` | `visible`, `title`, `actions` (`[{ label, variant, onPress }]`) | S6 (tour dialog) | `dialog`, `title-lg` |
| `LogoPicker` (forwardRef) | `uri`, `onChoose`, `onRemove`, `error`, `helperText` ("PNG or JPG, 2 MB max") | S5 | `button-outlined`, `text-field-label`, `text-field-error`, `helper-text`, `rounded.sm` |
| **New:** `StatusMessage` | `icon`, `title`, `text`, `children` (actions) | S2 (E1, E2, E3, new link sent) | `headline-sm`, `body-md`, `surface-container` (icon circle), `rounded.full` |
| **New:** `AppBar` | `title`, `onMenu`, `onHelp`, `onProfile`, `highlight` (`menu` / `profile` / null) | S6, S7 | `top-app-bar` (primary band, on-primary icons), `tertiary-container` (highlight ring, since the branding update) |
| **New:** `TourTip` | `step`, `total`, `title`, `text`, `onNext`, `onSkip`, `isLast` (shows **Done** instead of **Next**) | S7 | `dialog`, `button-filled`, `button-text`, `label-md` |

Why the three new components:
- `StatusMessage`: S2 shows four almost identical states (icon, message, actions). One component keeps the page short.
- `AppBar`: S7 tips must highlight the menu and the profile. Later stories will reuse the top bar too.
- `TourTip`: the tip card has its own layout (counter, text, Skip tour, Next/Done), and keeping it out of the page keeps `DashboardPage` easy to read.

**Accessibility in components.** `TextField` puts the label above the input (`accessibilityLabel = label`). When there is an error, the error text is shown below the field and is also set as the input's `accessibilityHint`, so VoiceOver reads it with the field. `Checkbox` uses `accessibilityRole="checkbox"` with `accessibilityState.checked`, and each link inside the label is its own `accessibilityRole="link"`. All touch targets are at least 48 × 48.

---

## 4. Data

### `app/src/mocks/links.json`: the test links that S1 shows

Fields: `label`, `token`, `status` (`valid` / `used`), `expiresAt` (ISO date).

```json
[
  { "label": "Valid link",       "token": "valid-7f3a9c", "status": "valid", "expiresAt": "2099-01-01T00:00:00Z" },
  { "label": "Expired link",     "token": "old-2b81d4",   "status": "valid", "expiresAt": "2026-01-01T00:00:00Z" },
  { "label": "Used link",        "token": "used-91c0ee",  "status": "used",  "expiresAt": "2099-01-01T00:00:00Z" },
  { "label": "Link not valid",   "token": "abc",          "status": null,    "expiresAt": null }
]
```

The "not valid" entry is shown on S1 only. Its token is unknown to `checkLink`, so it gives E3.

### `app/src/mocks/owner.json`: account created at registration

```json
{ "email": "marta@example.com", "firstName": "Marta", "clubName": "Flato Sport Club" }
```

S1 uses it for the greeting and the club name. S3 shows the email read-only, and S5 prefills **Club contact email** with it.

### `app/src/mocks/settings.json`: switches for manual testing

```json
{ "delayMs": 800, "saveFails": false, "showDevShortcut": false }
```

- `delayMs`: the simulated server delay, so S2's "Checking your link…" can be seen.
- `saveFails`: `true` turns on E13.
- `showDevShortcut`: `true` shows a small text button "Test: open dashboard" in the onboarding layout. It is for testing criterion 19 on an iPhone, where there is no URL bar. It is a second way to test it, next to the deep link (see criterion 19), and it is off by default.

Expo reloads the app when a JSON file is saved.

### `app/src/services/api.js`

Every function waits `settings.delayMs` and then returns a Promise.

| Function | Returns | Error it can simulate |
| --- | --- | --- |
| `getWelcomeEmail()` | `{ owner, links }` | none |
| `checkLink(token)` | `{ ok: true, owner }` or `{ ok: false, reason: 'expired' \| 'used' \| 'invalid' }` | E1 (`expiresAt` in the past), E2 (`status: used`), E3 (unknown or empty token) |
| `sendNewLink(token)` | `{ maskedEmail: 'm****@example.com' }` | none |
| `saveOnboarding({ password, profile, club })` | `{ ok: true, club: { name } }`; rejects with `Error('save-failed')` when `settings.saveFails` | E13 |

Validation (E4 to E12) is not a server call. It lives in `utils/validation.js` as pure functions: `passwordRules(pw)`, `isValidPhone`, `isValidPostalCode` (5 digits), `isValidEmail`, `checkLogo({ fileSize, mimeType })` (more than 2 MB gives E11, anything that is not `image/png` or `image/jpeg` gives E12), and `maskEmail`. Phone format: Spanish mobile, 9 digits starting with 6 or 7, spaces allowed ("612 345 678").

---

## 5. Shared onboarding state and the guard

**Context (`app/src/state/onboarding.js`)**: `OnboardingProvider` + `useOnboarding()`. It holds:

```js
{
  status: 'none' | 'in-progress' | 'done',
  reachedStep: 'password' | 'profile' | 'club', // furthest step the owner may open; only moves forward
  email,                                   // from checkLink
  password: { password, repeat, acceptTerms: false, acceptNews: false },
  profile:  { firstName, lastName, phone },
  club:     { name, city, address, postalCode, email /* prefilled */, logo /* {uri,fileSize,mimeType} | null */ },
  tourOffered: false,                      // S6 dialog only on first visit
}
```

Actions: `start(owner)`, `update(section, values)`, `reachStep(step)`, `finish(club)`, `markTourOffered()`.

- **`reachedStep`** is the furthest step the owner is allowed to open. `reachStep(step)` keeps the furthest of the two steps, so it never moves backwards. Going **Back** (button or swipe) only navigates and does not change it. (It replaces an earlier `currentStep` / `goToStep`, which moved backwards on Back: during **Continue** the layout saw the new step while the old screen was still open, treated it as Back, and bounced S4 back to S3.)
- **Back keeps the data.** The form inputs are controlled straight from the context (`value={club.city}`, `onChangeText={v => update('club', { city: v })}`), so when a page unmounts nothing is lost. **Continue** validates, then calls `reachStep(next)` and `router.push`.
- The data is kept in memory only. Reloading the app starts again from S1, which is fine for a prototype with no backend.

**Guard (onboarding cannot be skipped).**
- A group layout only runs for routes inside the group, so it cannot catch `/dashboard` or `/`. The check is therefore split in two (AGENTS.md says the same):
  - The **provider** and a `useOnboardingGuard()` hook go in the **root `_layout.js`**. While `status === 'in-progress'`, any route outside the onboarding steps (except `legal/*`, which S3 links to) is replaced with `reachedStep`. Before a link is checked (`status === 'none'`), `/dashboard` and the onboarding routes send the owner to S1.
  - The **`(onboarding)/_layout.js`** only blocks steps after `reachedStep`: opening `/club` when `reachedStep` is `profile` goes to `/profile`. Earlier steps are always allowed, so **Back** and swipe back just navigate.
- Redirects use `<Redirect href=…/>` / `router.replace`, so they do not add history entries.

---

## 6. Styles

**`app/src/theme.js`** (global; the only place with raw values): every DESIGN.md token, exported as plain objects.
- `colors`: all 22 colour roles.
- `typography`: the 9 type styles as RN text styles (`fontFamily: 'Roboto_400Regular'` or `'Roboto_500Medium'`, `fontSize`, `lineHeight`, `letterSpacing`).
- `spacing`, `radius` (`rounded`), and `sizes` (`buttonHeight: 40`, `fieldHeight: 56`, `appBarHeight: 64`, `touchTarget: 48`, `formMaxWidth: 480`).

**Each component's `StyleSheet`** (at the bottom of the file): layout only (flex, gaps, borders), built from `theme` values, for example `backgroundColor: colors.primary`, `borderRadius: radius.full`, `...typography.labelLg`. No hex values and no numbers off the 4 px grid. Variant styles (Button variants, Banner variants, the error state of a field) stay inside their own component.

**Branding update (2026-12-08, done with Story 02).** DESIGN.md was changed first, then the code. For Story 01:
- **New tokens** in `theme.js`: `tertiaryContainer`, `onTertiaryContainer` and `surfaceContainerHigh` (see DESIGN.md, Colors).
- **`AppBar`** (`top-app-bar`) is now a primary band with on-primary title and icons, across the full screen width. The S7 tour highlight ring is tertiary-container (gold), because a primary ring would not show on the primary bar. The tour itself does not change.
- **Dashboard (S6)**: the heading is now a `page-header` band (primary-container, across the full width, `spacing.lg` padding), with the title and the club name in on-primary-container. Above "Your club is ready" it shows the new **`ClubLogo`** component (props `uri`, `initials`; DESIGN.md `club-logo`). It shows the logo chosen in S5 (`club.logo.uri` from the onboarding context) in a circle, or, when there is no logo (or the app starts with `onboardingDone`), the default crest: "FSC" in tertiary-container on a primary circle.
- The onboarding pages (S1 to S5) have no top bar and do not change.

**Lavender page update (2026-12-08, done with Story 02).** Layouts, texts and behaviour do not change.
- **New token** in DESIGN.md and `theme.js`: `surface-container-lowest` #FFFFFF (`surfaceContainerLowest`). DESIGN.md lints with 0 errors and 0 warnings.
- **Page background** (`page`): `surfaceContainer` (light lavender) in `ScreenContainer` (safe area and footer) and in the `contentStyle` of the root and `(onboarding)` stacks.
- **Content on the page is `surfaceContainerLowest` (white):** text fields (`TextField`, `SearchField`, `SelectField`, the `LogoPicker` preview), cards, `Dialog`, `TourTip`, `BottomSheet`, the `SideMenu` panel and its items (list items), and the `StatusMessage` icon circle (which would otherwise disappear into the page).
- **Borders:** cards keep the 1 px `outlineVariant` border. Text fields keep their 1 px `outline` border: `outlineVariant` on white is only 1.7:1, under the 3:1 WCAG asks for the edge of a form field, while `outline` is 4.6:1.
- **Contrast checked:** on the lavender page, on-surface is 14.9:1, on-surface-variant 8.1:1, primary 8.2:1 and error 5.7:1. On white, every text is higher (error 6.5:1 is the lowest). All are WCAG AA or above.
- Unchanged: outlined buttons keep `surface` (DESIGN.md `button-outlined`), and a read-only `TextField` keeps `surfaceContainer`, so it looks different from an editable (white) field.
- In Story 01: the S3 data protection box (`dataBox` in `password.js`) is now a white card with the `outlineVariant` border. The "Test: open dashboard" bar (`showDevShortcut`) uses `surfaceContainerHigh`, so it still stands apart from the page.

**Pages**: only a few layout styles (section gaps of `spacing.lg` / `spacing.xl`). One filled button per screen, as DESIGN.md asks: on S2 errors **Send me a new link** is filled; on S6 **Add your first users** is filled and the dialog uses filled **Start tour** + text **Not now**. **Back** is an outlined button.

---

## 7. Acceptance criteria

Start every test from S1 (the root route), which lists the four test links. "Fill S3/S4" means entering valid data and tapping **Continue**.

| # | Covered by | How to test by hand |
| --- | --- | --- |
| 1 | `CheckLinkPage`, `CreatePasswordPage`, `TextField readOnly` | S1 → **Valid link**. "Checking your link…" shows for about 0.8 s, then S3 with marta@example.com greyed out and not editable |
| 2 | `CheckLinkPage` (E1), `StatusMessage`, `maskEmail` | S1 → **Expired link** → "This link has expired" → **Send me a new link** → "We have sent a new link to m\*\*\*\*@example.com" |
| 3 | `CheckLinkPage` (E2) | S1 → **Used link** → "This link has already been used", with **Contact support** under the button → tap **Send me a new link** → masked confirmation. Tap **Contact support** to open Mail |
| 4 | `CheckLinkPage` (E3) | S1 → **Link not valid** → "This link is not valid. Open it again from your welcome email." with **Contact support** |
| 5 | `PasswordRules`, `CreatePasswordPage` (E4) | On S3 type `abc` → `abcdefgh` → `Abcdefgh` → `Abcdefg1`; each rule is ticked as soon as it is met. With `abc`, tap **Continue**: the unmet rules turn red, "Your password does not meet all the rules" appears and the page stays on S3 |
| 6 | `CreatePasswordPage` (E5) | Password `Abcdefg1`, repeat `Abcdefg2`, tick Terms → **Continue** → "Passwords do not match" under the repeat field |
| 7 | `Checkbox`, `CreatePasswordPage` (E6) | Valid matching passwords, Terms not ticked → **Continue** → "You must accept the Terms and Conditions and the Privacy Policy to continue" under the checkbox, still on S3 |
| 8 | `CreatePasswordPage`, `Checkbox` | When S3 opens, both boxes are empty and the data protection text is visible. Tick only Terms → **Continue** goes to S4. The Terms and Privacy links open the placeholder page |
| 9 | `TextField` error + `ref.focus()` in every form page | S3, S4, S5: leave required fields empty → **Continue** / **Finish setup** → "This field is required" under each one, and the cursor (VoiceOver focus too) is in the first one |
| 10 | `YourProfilePage` (E8) | S4 phone `12ab` → **Continue** → "Enter a valid mobile phone, for example 612 345 678". Clear the phone → **Continue** goes to S5 |
| 11 | `YourClubPage` (E9) | S5 postal code `460` → **Finish setup** → "The postal code must have 5 digits" |
| 12 | `YourClubPage` (E10) | S5 contact email `club@` → **Finish setup** → "Enter a valid email, for example club@example.com" |
| 13 | `LogoPicker`, `checkLogo` (E11, E12) | S5 **Choose logo** → pick a full-size iPhone photo (usually more than 2 MB) → "The logo must be 2 MB or smaller". Pick a video → "The logo must be a PNG or JPG image". Remove it or choose another to clear the error. The picker allows images and videos so that E12 can be reached on an iPhone |
| 14 | `YourClubPage` (E13), `Banner`, `saveOnboarding` | Set `"saveFails": true` in `settings.json`, then fill S5 → **Finish setup** → error banner at the top "We could not save your club. Please try again.", all fields still filled. Set it back to `false` → **Finish setup** → S6 |
| 15 | Onboarding context | Fill S4 → **Continue** → on S5 type a city → **Back** → S4 still filled → **Continue** → S5 still shows the city. Same from S4 back to S3 |
| 16 | `YourClubPage`, `DashboardPage` | Valid S5 → **Finish setup** → S6 shows "Your club is ready", Flato Sport Club, **Add your first users** |
| 17 | `DashboardPage`, `Dialog`, `Banner` | The first time S6 opens, the dialog "Do you want a quick tour of the app?" appears → **Not now** → the dialog closes and "You can start the tour any time from Help (?)" appears |
| 18 | `DashboardPage`, `TourTip`, `AppBar` | In the dialog tap **Start tour** → "Tip 1 of 3" (menu) → **Next** → "Tip 2 of 3" (profile) → **Next** → "Tip 3 of 3" (**Add your first users**) → **Done** → S6, no dialog. Repeat with **Skip tour** on any tip |
| 19 | Root guard + `(onboarding)/_layout.js` | Reach S4. Then either (a) in Safari on the iPhone open `exp://<your-LAN-IP>:8081/--/dashboard` (the address is printed by `npx expo start`), or (b) with `"showDevShortcut": true`, tap "Test: open dashboard". Either way S4 is shown again |

**Before saying the work is done:** `npx expo export --platform ios` runs with no errors, the app opens in Expo Go, and each row above is checked by hand.
