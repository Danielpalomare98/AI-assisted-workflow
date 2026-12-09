# Step 2, wireframes: final prompt

- Agent and model: Claude Code + Claude Design (Toolchain A), model: Claude Opus 5.5 (Claude Pro plan)
- Platform: mobile (React Native + Expo)
- Canvas link or design file: Claude Design project (no public link available). The accepted storyboard and one image per screen are in `final/`

## Final prompt

The single prompt that, sent in a **new session**, produces the accepted result. Paste it exactly as you sent it, and try it in a new session before you deliver.

```text
Read stories/02-club-owner-create-user-with-a-specific-role/1-story.md.
It is the source of truth.

Using Claude Design, draw a low-fidelity wireframe storyboard for a MOBILE app
(smartphone screens) of this story. Do NOT use DESIGN.md.

- Greyscale only, no brand colours or real photos (avatar placeholders).
  Polished within low fidelity: clear type hierarchy, simple line icons,
  shades of grey to separate page, cards, inputs, chips, badges, dialog,
  sheet and scrim, consistent spacing and the same button shapes everywhere.
- One frame per screen labelled with its ID and name. Happy path from left to
  right: S0 Dashboard, S1 Users, S2 User details, S3 Add user, S4 User created,
  S5 Edit user, S6 Changes saved, S7 Delete user (dialog), S8 User deleted.
  Below S0, a frame "S0 Menu open" with the side menu (Dashboard, Users).
  S9 Form help (bottom sheet) below S3.
- Arrows: "Add your first users" -> S3, menu icon -> menu open, "Users" -> S1,
  help icon (?) on S3 and S5 -> S9, "Got it" -> back to the form.
- Error and edge-case frames (E1 to E13) below the screen where they happen:
  one validation frame per form (S3 with E1-E5 and E13, S5 with E1-E5 and E13),
  E6 for S3 and S5, E8 as a dialog, E7 and E12 below S1, E9, E10 and E11 below S2.
- Arrows start from the tapped control. Black for normal flow, RED for errors,
  each with a short annotation. Arrows never cross labels or frames. Add a legend.
- Show who is signed in: initials "MS" in the top bar on every screen,
  "Marta Sánchez" and "Admin" in the side menu, and "Signed in as Marta Sánchez
  (Admin)" under the title of S1.
- Forms S3 and S5 include address, city and postal code; S2 shows the address.
  S3 shows the discipline field with the role Athlete and a note that it is
  hidden for Admin and Staff.
- Exact English texts, labels and buttons from the story. Invented users of
  Flato Sport Club with emails at example.com.
- Export the full storyboard, one image per row and one image per screen
  (named by screen ID) into
  stories/02-club-owner-create-user-with-a-specific-role/2-wireframes/iterations/test-new-session/
```

Tested in a new session on: 2026-12-07. Result: the same screens (S0–S9, E1–E13), IDs, texts, signed-in user, help sheet and legend as the accepted v3 (`final/`). The layout is more different than in Story 01: first and last name, city and postal code, and role and discipline are side by side; the main buttons are at the bottom of each screen; S0 shows two small counters; and some arrows are longer and cross more of the board. Images in `iterations/test-new-session/`. Lesson: the prompt fixes the content well, but not the exact layout.

## Iterations

One line per change: what you changed, why, and the feedback that led to it. The full sessions are in `transcripts/`.

| Version | What I changed | Why / feedback (from whom) |
| --- | --- | --- |
| v1 | First prompt: low-fidelity storyboard, S1–S8 with E1–E12 below, black and red arrows, polished greyscale finish | Based on the first CRUD model that Antonio Gelabert made with OpenCode and other tools. Feedback from Antonio: quite good; he helped me with the key error cases and proposed other ways to handle errors. After a long discussion we kept my approach, and he would point out screens that looked plain or could lead to errors |
| v2 | Added S0 (dashboard with **Add your first users** and the side menu with **Users**) as the entry to the story, and address, city and postal code to the user form and details (new error E13). Also changed in `1-story.md` | Feedback from Antonio Gelabert and me: the story had no way to reach the users list, and a club needs the address of its members |
| v3 | Showed who is signed in (initials MS in the top bar, name and role in the side menu, "Signed in as Marta Sánchez (Admin)" on S1) and added S9, a help sheet (?) for the user form with one tip per field. Also changed in `1-story.md` | My own review of v2. Feedback from Antonio Gelabert: he fully agreed with showing who is signed in (Marta); he had doubts about the help button and saw another way to implement it, but I kept the bottom sheet. He went on experimenting with OpenCode + FigCraft |
