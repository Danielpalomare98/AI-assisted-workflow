# Step 3, components: final prompt

- Agent and model: Claude Code (Toolchain A), model: Claude Opus 5.5 (Claude Pro plan)
- Platform: mobile (React Native + Expo, Expo Router, tested on an iPhone with Expo Go)

## Final prompt

The single prompt that, sent in a **new session** together with your reviewed `plan.md`, produces the accepted components. Paste it exactly as you sent it, and try it in a new session before you deliver.

```text
Implement Story 02 following the approved plan in
stories/02-club-owner-create-user-with-a-specific-role/3-components/plan.md
exactly.

- Follow AGENTS.md (stack, rules, pages and components, code style) and use
  DESIGN.md for every visual style through app/src/theme.js.
- Story 01 is already built: reuse its components and change existing files
  only as section 1 of the plan says. Story 01 must keep working.
- Build the new components first, then the data (users.json, settings, api),
  then the pages.
- All user-facing text in English, exactly as in 1-story.md.
- Do not add anything that is not in the plan. If something in the plan does
  not work, stop and tell me instead of changing it.

When you finish: check the project builds with no errors
(npx expo export --platform ios), tell me how to start it on the dashboard
(onboardingDone), and list the 25 acceptance criteria of Story 02 with how to
check each one by hand. Also confirm how to check that Story 01 still works.
```

Tested in a new session on: 2026-12-08, in a copy of the project where the Story 02 files were removed (the users pages, the 11 new components and `users.json`) and the Story 01 app was kept. The shared files that Story 02 changes (dashboard, AppBar, Dialog, api, theme...) were already changed in the copy, because there was no simple way to restore them. Result: the same pages, flows, data and branded style (purple top bar, role badges, lavender page, club logo), and the main acceptance criteria work. Some screens and cards differ in size and shape and are less polished than the accepted version, but they look similar. Lesson: `plan.md` and `DESIGN.md` fix the behaviour and the style, but small visual details still change between sessions.

## Iterations

One line per change: what you changed, why, and the feedback that led to it. The full sessions are in `transcripts/`.

| Version | What I changed | Why / feedback (from whom) |
| --- | --- | --- |
| v1 | First prompt: implement the approved `plan.md` on top of the Story 01 app, following `AGENTS.md` and `DESIGN.md` | — |
| v2 | Fixed E9 (fee still pending) and E11 (delete fails) not showing on S2: the focus effect no longer clears the delete error; it is cleared when a new delete starts or when the owner leaves the page | Bug found by me while testing criteria 19 and 21 on the iPhone. I showed it to Antonio Gelabert and we reviewed the code together but could not find the cause, so we asked Claude Code. Antonio found it a silly bug, but said that in a more important part (with a real database) a bug like this could be a disaster. Claude Code questioned my first guess of the cause (the timing did not fit), applied the smallest safe fix and I checked it on the phone: both banners now show |
| v3 | More branded style through `DESIGN.md`: purple top bar, role badges with their own colours (Athlete in gold), avatars with initials, a lavender page-header band, stronger cards, and the club logo on the dashboard (the logo chosen in S5 of Story 01, or a default "FSC" crest). Lint: 0 errors, 0 warnings | My own feedback after testing: the app looked too plain and I wanted the club logo on the home screen. Antonio Gelabert was reluctant at first; I showed him the website of the Balearic Athletics Federation and the style of the video game Saints Row, which inspired the palette, and he no longer found the design tacky |
| v4 | Light lavender page background (`surface-container`) with white cards, fields and dialogs (`surface-container-lowest`), still without shadows. Lint: 0 errors, 0 warnings | My own feedback: the white background still looked flat. Antonio Gelabert agreed after seeing the same references (Balearic Athletics Federation and Saints Row); the cards now stand out on the page |
