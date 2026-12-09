# Step 2, wireframes: final prompt

- Agent and model: Claude Code + Claude Design (Toolchain A), model: Claude Opus 5.5 (Claude Pro plan, Claude Code v2.1.337). v1 and v2 were made from the Claude desktop app, v3 and the final test from the terminal
- Platform: mobile (React Native + Expo)
- Canvas link or design file: Claude Design project (no public link available). The accepted storyboard and one image per screen are in `final/`

## Final prompt

The single prompt that, sent in a **new session**, produces the accepted result. Paste it exactly as you sent it, and try it in a new session before you deliver.

```text
Read stories/01-club-owner-first-login/1-story.md. It is the source of truth.

Using Claude Design, draw a low-fidelity wireframe storyboard for a MOBILE app
(smartphone screens) of this story. Do NOT use DESIGN.md.

- Greyscale only, no brand colours or real images. Make it look polished within
  low fidelity: clear type hierarchy (titles, labels, helper text), simple line
  icons (back arrow, menu, help ?, profile, info and error icons, spinner, rule
  check marks), shades of grey to separate page, cards, inputs, dialog and
  scrim, consistent spacing and the same button shapes everywhere.
- One frame per screen labelled with its ID and name. Happy path S1 to S7 from
  left to right. Error and edge-case frames (E1 to E13) below the screen where
  they happen; validation errors grouped in one frame per form screen
  (S3 with E4-E7, S4 with E7-E8, S5 with E7, E9-E12) and E13 as its own frame.
- Arrows start from the tapped control. Black for normal flow, RED for errors,
  each with a short annotation. Arrows never cross labels or frames. Add a legend.
- Exact English texts, labels and buttons from the story, including the
  password rules, the legal consent block of S3 and the Contact support link in E2.
- S6 shows the dashboard with the tour dialog, plus "After Not now" (info
  banner) and "After the tour" (no dialog) frames. S7 shows the 3 tour tips.
- E1/E2 "New link sent" says "Check your inbox and open the new link" with an
  arrow back to S1.
- Criterion 19: a small frame "Any other page of the app" (dashboard URL) with
  a red arrow to S4: "Opens another page before Finish setup, back to current step".
- Export the full storyboard, one image per row and one image per screen
  (named by screen ID) into
  stories/01-club-owner-first-login/2-wireframes/iterations/test-new-session/
```

Tested in a new session on: 2026-12-07. Result: same screens (S1–S7, E1–E13), IDs, texts, arrows and legend as the accepted v3 (`final/`), including **Contact support** in E2 and the criterion 19 frame. Minor layout differences: S4 and S5 have **Back** next to **Continue**/**Finish setup** at the bottom instead of **Back** at the top, the legend is more complete and some error frames are placed differently. Images in `iterations/test-new-session/`.

## Iterations

One line per change: what you changed, why, and the feedback that led to it. The full sessions are in `transcripts/`.

| Version | What I changed | Why / feedback (from whom) |
| --- | --- | --- |
| v1 | First prompt: low-fidelity storyboard, S1–S7 with E1–E13 below, black and red arrows and the texts of the story | Feedback from Antonio Gelabert: quite good, but it could improve. He works with Toolchain B (OpenCode + FigCraft) and showed me another way of generating the storyboard, which led to v2 and v3 |
| v2 | Drew criterion 19 (dashboard URL → S4), moved the S6 arrow so it does not cover the label, added the "Check your inbox" way out to E1/E2, and exported one image per screen and per row | Feedback from Antonio Gelabert |
| v3 | E2 now has **Contact support** as well as **Send me a new link** (also changed in `1-story.md` and criterion 3), and a more polished greyscale finish that stays low-fidelity | Feedback from Antonio Gelabert (E2 and finish) |
