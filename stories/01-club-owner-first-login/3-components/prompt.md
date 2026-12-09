# Step 3, components: final prompt

- Agent and model: Claude Code (Toolchain A), model: Claude Opus 5.5 (Claude Pro plan, Claude Code v2.1.337)
- Platform: mobile (React Native + Expo, Expo Router, tested on an iPhone with Expo Go)

## Final prompt

The single prompt that, sent in a **new session** together with your reviewed `plan.md`, produces the accepted components. Paste it exactly as you sent it, and try it in a new session before you deliver.

```text
Implement Story 01 following the approved plan in
stories/01-club-owner-first-login/3-components/plan.md exactly.

- Follow AGENTS.md (stack, rules, pages and components, code style) and use
  DESIGN.md for every visual style through app/src/theme.js.
- Create the Expo project in app/ as the plan says, with versions that work in
  the current Expo Go app on an iPhone.
- Build the reusable components first, then the pages, then the mocks and the
  api module.
- All user-facing text in English, exactly as in 1-story.md.
- Do not add anything that is not in the plan. If something in the plan does not
  work, stop and tell me instead of changing it.

When you finish: check the project builds with no errors
(npx expo export --platform ios), tell me how to start it and open it in
Expo Go, and list the 19 acceptance criteria with how to check each one by hand.
```

Tested in a new session on: 2026-12-07, in a copy of the project with an empty `app/`. Result: the same pages, components, data files and behaviour as the accepted version; all the acceptance criteria checked work the same, including going from S3 to S4. Small differences in how some files are written and in minor visual details.

## Iterations

One line per change: what you changed, why, and the feedback that led to it. The full sessions are in `transcripts/`.

| Version | What I changed | Why / feedback (from whom) |
| --- | --- | --- |
| v1 | First prompt: implement the approved `plan.md` following `AGENTS.md` and `DESIGN.md` | Feedback from Antonio Gelabert: he liked the first version and the many scenarios. With OpenCode + FigCraft he did not get this level of detail, especially the test links for every error of the welcome email link |
| v2 | Fixed the loop when going from S3 to S4: `currentStep` was used for two things (where the owner is and how far they can go), so the onboarding layout sent them back to S3. Now `reachedStep` only marks the furthest step allowed, and Back just navigates | Bug found by me while testing acceptance criterion 1 on the iPhone; Antonio Gelabert noticed it too when he tested the app |
