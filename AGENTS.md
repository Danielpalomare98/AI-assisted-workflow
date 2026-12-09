# Instructions for the coding agent

## Project

Front end of an app for an athletics club, built story by story. There is **no backend**.

## Folders

- `stories/NN-name/1-story.md`: the user story. **It is the source of truth.** Screen IDs (S1, S2…, E1, E2…) come from it.
- `stories/NN-name/2-wireframes/final/`: the accepted wireframes for that story.
- `stories/NN-name/3-components/`: where you write `plan.md` when asked.
- `app/`: the application code. All code goes here.
- `DESIGN.md`: the design system. Follow it for every visual style in `app/`. The wireframes stay low-fidelity and do not use it.

Do not change anything in `stories/` except `plan.md`, unless you are asked to.

## Stack

- Platform: mobile with React Native (tested on an iPhone with Expo Go)
- Language: JavaScript
- Styles: React Native `StyleSheet`, with the `DESIGN.md` tokens in one theme file, `app/src/theme.js`
- Project tooling: Expo (the Expo project is the `app/` folder)
- Routing or navigation: Expo Router, with the routes in `app/src/app/`

## Rules

1. **Plan first.** When asked to implement a story, first write `stories/NN-name/3-components/plan.md` and stop. The plan lists: the pages (one per screen or route, with its screen IDs), the components (name, props, where they are used), what data each page needs and from which JSON file, and which styles are global and which belong to a component. Write code only after the plan is approved.
2. **Pages and components.** By defrault, a page is what one route or screen shows (it holds the state and gets the data), and a component is reusable, receives everything through props and knows nothing about routes or data files. If something appears in more than one page, it most likely is a component. The "Pages and components" section may override this default criteria.
3. **Styles.** Global values (colours, font sizes, spacing, radius) come from the tokens of `DESIGN.md` and live in one global place (a global CSS file, the Tailwind theme or a `theme` file for React Native). Components use those values and never hard-code colours.
4. **Mock data.** Data comes from JSON files in `app/src/mocks/`, imported directly. Server calls are simulated in one module, `app/src/services/api`, with a short delay. Errors (such as "saving fails") can be switched on from a settings JSON file, so that every error in the story can be tested by hand.
5. **Traceability.** Name pages after their screens and write the screen IDs in a comment at the top of each page file (for example `// S3, E4, E5`).
6. **Text.** The default behaviour is to write all user-facing text in English, exactly as written in the story, and to use invented data only (emails at example.com).
7. **Accessibility.** Every field has a visible label, and errors are linked to their field. On a failed submit, the focus moves to the first field with an error.
8. **Before saying you are done:** the project builds with no errors, and you list which acceptance criteria of the story the change covers and how to check each one by hand.

## Pages and components

### General rules (every story)

**Pages (routes)**

- Every route file in `app/src/app/` is a page. It holds the state, gets the data through `app/src/services/api` and passes everything down through props.
- One page per happy-path screen. Errors and edge cases are **states of a page, not new pages**: validation errors are shown under their fields, server errors in a `Banner`, confirmations in a `Dialog`, and success messages as an info `Banner` on the page the owner lands on.
- Name each page after its screen and put the screen IDs of the story in a comment at the top (rule 5). When a page belongs to a story other than 01, write the story too (for example `// Story 02: S5, E1-E6, E13`).

**Components**

- Components live in `app/src/components/`, one file each. They receive everything through props and never import JSON files, the API module or the router.
- **Reuse before creating.** These components already exist and must be used whenever they fit: `AppBar`, `Banner` (error, info), `Button` (filled, tonal, outlined, text, danger), `Checkbox`, `Dialog`, `LogoPicker`, `PasswordRules`, `ScreenContainer`, `StatusMessage`, `StepHeader`, `TextField`, `TourTip`. Extend one with a new optional prop rather than making a copy, and do not break how earlier stories use it.
- If a story needs a new component, add it to that story's `plan.md` and explain why.

**Data**

- The API module keeps an in-memory copy of the JSON mocks, so changes made in one page (create, edit, delete) are seen in the others until the app is reloaded.
- Every simulated server error has its own switch in `app/src/mocks/settings.json`, named after what fails (for example `saveUserFails`), so that one story's errors never switch on another story's.

**Code style**

- Keep the code short and simple: no extra libraries unless the plan says why (for the logo, `expo-image-picker` is fine).
- Add a short comment above each part of a file explaining what it does.
- Styles go in a `StyleSheet` at the bottom of each file and only use values from `app/src/theme.js`.

### Story 01: club owner's first login

- S1 (`index.js`) simulates the welcome email inside the app. It shows one test link per case in `app/src/mocks/links.json` (valid, expired, used, not valid), so every case can be opened by hand.
- S2 (`link/[token].js`) checks the link and shows E1, E2 or E3 on the same page when it fails.
- E4 to E12 are error states inside the form pages. E13 is an error banner inside S5.
- S7 (the quick tour) is an overlay on the S6 page, not a new route.
- The onboarding pages S3, S4 and S5 live in the route group `(onboarding)`.
- The root `app/src/app/_layout.js`:
  - mounts the shared onboarding state (a React context, `app/src/state/onboarding.js`). It keeps the form data of the three steps, so **Back** never loses what the owner typed;
  - runs the onboarding guard: before **Finish setup**, opening any other page of the app (for example the dashboard) sends the owner back to the furthest step reached (onboarding cannot be skipped). A group layout cannot do this, because it only runs for routes inside its group.
- The `(onboarding)/_layout.js` keeps the step order inside the group: the owner cannot jump ahead to a later step, but can go **Back** to an earlier one.

### Story 02: club owner creates a user with a specific role

- S0 is the existing dashboard (`dashboard.js`, S6 of Story 01). Do not make a new page: wire **Add your first users** to S3 and add the side menu (**Dashboard**, **Users**) to it.
- The user pages live in `app/src/app/users/`: the list S1 (with S4 and S8 as banner states), the details S2 (with S6 as a banner state, and S7 as a `Dialog`), the add form S3 and the edit form S5.
- S3 and S5 share **one form component** (fields, validation and the discipline field shown only for Athlete and Coach). Each page only decides the title, the initial values and what the main button does.
- S9 (form help) is a bottom sheet over S3 and S5, not a new route. It must not clear the form.
- E8 (Discard changes?) is a `Dialog` on S3 and S5. It only appears when the form has changed.
- The signed-in owner (Marta Sánchez, Admin) comes from `app/src/mocks/owner.json`. Her initials **MS** go in the `AppBar` on every screen, and her name and role in the side menu.
