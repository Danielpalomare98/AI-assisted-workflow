---
version: alpha
name: Flato Sport Club App
description: Bold, confident interface for Flato Sport Club, built on the Material Design 3 baseline with a deep purple and gold palette.
colors:
  primary: "#6A1B9A"
  on-primary: "#FFFFFF"
  primary-container: "#F0DBFF"
  on-primary-container: "#3E0A63"
  secondary: "#625B71"
  on-secondary: "#FFFFFF"
  secondary-container: "#E8DEF8"
  on-secondary-container: "#4A4458"
  tertiary: "#7A5A00"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#FFDF9E"
  on-tertiary-container: "#5B4300"
  error: "#B3261E"
  on-error: "#FFFFFF"
  error-container: "#F9DEDC"
  on-error-container: "#8C1D18"
  surface: "#FEF7FF"
  on-surface: "#1D1B20"
  surface-container-lowest: "#FFFFFF"
  surface-container: "#F3EDF7"
  surface-container-high: "#ECE6F0"
  on-surface-variant: "#49454F"
  outline: "#79747E"
  outline-variant: "#CAC4D0"
typography:
  headline-lg:
    fontFamily: Roboto
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
  headline-sm:
    fontFamily: Roboto
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
  title-lg:
    fontFamily: Roboto
    fontSize: 22px
    fontWeight: 400
    lineHeight: 28px
  title-md:
    fontFamily: Roboto
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0.15px
  body-lg:
    fontFamily: Roboto
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.5px
  body-md:
    fontFamily: Roboto
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.25px
  body-sm:
    fontFamily: Roboto
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.4px
  label-lg:
    fontFamily: Roboto
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: Roboto
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
rounded:
  none: 0px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 28px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  margin-mobile: 16px
  margin-desktop: 24px
  form-max-width: 480px
  content-max-width: 1200px
components:
  page:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  page-title:
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-sm}"
  page-title-large:
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-lg}"
  top-app-bar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.title-lg}"
    height: 64px
  button-filled:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 24px
  button-tonal:
    backgroundColor: "{colors.secondary-container}"
    textColor: "{colors.on-secondary-container}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 24px
  button-outlined:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 24px
  button-text:
    textColor: "{colors.primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 12px
  button-danger:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    height: 40px
    padding: 24px
  text-field:
    backgroundColor: "{colors.surface-container-lowest}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.xs}"
    height: 56px
    padding: 16px
  text-field-label:
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.body-sm}"
  text-field-border:
    backgroundColor: "{colors.outline}"
    width: 1px
  text-field-error:
    textColor: "{colors.error}"
    typography: "{typography.body-sm}"
  divider:
    backgroundColor: "{colors.outline-variant}"
    height: 1px
  card:
    backgroundColor: "{colors.surface-container-lowest}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 16px
  card-border:
    backgroundColor: "{colors.outline-variant}"
    width: 1px
  card-title:
    textColor: "{colors.on-surface}"
    typography: "{typography.title-md}"
  list-item:
    backgroundColor: "{colors.surface-container-lowest}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-lg}"
    height: 56px
    padding: 16px
  chip:
    backgroundColor: "{colors.secondary-container}"
    textColor: "{colors.on-secondary-container}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.sm}"
    height: 32px
    padding: 12px
  badge:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 8px
  badge-admin:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 8px
  badge-coach:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 8px
  badge-staff:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 8px
  badge-athlete:
    backgroundColor: "{colors.tertiary-container}"
    textColor: "{colors.on-tertiary-container}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 8px
  avatar:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
    typography: "{typography.title-md}"
    rounded: "{rounded.full}"
  page-header:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
    typography: "{typography.headline-sm}"
    padding: 24px
  club-logo:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.tertiary-container}"
    typography: "{typography.title-lg}"
    rounded: "{rounded.full}"
  banner-error:
    backgroundColor: "{colors.error-container}"
    textColor: "{colors.on-error-container}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 16px
  banner-info:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 16px
  dialog:
    backgroundColor: "{colors.surface-container-lowest}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xl}"
    padding: 24px
  helper-text:
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.body-sm}"
---

# Flato Sport Club App

## Overview

An app for running an athletics club: owners, admins, coaches, staff and athletes use it to manage members, training sessions and competitions. People use it between training sessions, often on a phone, sometimes in a hurry, therefore the interface should feel clear, calm and trustworthy. Content comes first, decoration is minimal.

This design system is the **Material Design 3 baseline theme** (colours, type scale and shapes), trimmed to what the app needs. It works for both platforms: the web app (desktop browser) and the mobile app (smartphone).

## Colors

The palette is the club colour: a deep, saturated purple as the key colour with gold accents, neutral surfaces and a red error role. Purple carries every main action; gold is kept for small accents so it stays special.

- **Primary (#6A1B9A):** the single most important action on each screen (filled buttons), selected states, key highlights and the **top app bar**, so every screen opens with the club colour. Text and icons on it use **on-primary**.
- **Primary container (#F0DBFF):** soft highlights and informational banners.
- **Secondary (#625B71) and its container (#E8DEF8):** less prominent actions (tonal buttons), chips and filters.
- **Tertiary (#7A5A00):** small accents that must stand apart from primary, such as status badges.
- **Tertiary container (#FFDF9E) and on-tertiary-container (#5B4300):** the light gold of the club. It is used for the Athlete role badge and for the "FSC" initials of the default club crest, written on primary. Contrast: on-tertiary-container on tertiary-container is 7.2:1, and tertiary-container on primary is 7.3:1.
- **Error (#B3261E) and its container (#F9DEDC):** validation messages, error banners and destructive actions.
- **Surface container (#F3EDF7):** the page background, a light lavender, so even the empty parts of a screen carry the club colour. On it, on-surface is 14.9:1, on-surface-variant 8.1:1, primary 8.2:1 and error 5.7:1.
- **Surface container lowest (#FFFFFF):** the content on the page: cards, list items, text fields, dialogs, bottom sheets and the side menu. White on lavender makes the content stand out without shadows. Every text colour keeps at least WCAG AA on it (on-surface 17.1:1, error 6.5:1).
- **Surface (#FEF7FF) and on-surface (#1D1B20):** surface stays the background of outlined buttons; on-surface is the body text.
- **Surface container high (#ECE6F0):** one tone darker than surface container. It is the background of the Staff role badge. Contrast: on-surface on it is 13.9:1, and on-surface-variant is 7.6:1.
- **Outline (#79747E) and outline variant (#CAC4D0):** outline is the border of text fields (4.6:1 on white, above the 3:1 that WCAG asks for the edge of a form field); outline variant is the 1 px border of cards and dividers.

Every text colour is always used on its matching background (`on-primary` on `primary`, `on-surface` on `surface`, and so on), which keeps contrast at WCAG AA level or above.

## Typography

One family, **Roboto**, with the Material 3 type scale:

- **Headlines** (`headline-lg`, `headline-sm`): page titles. One per screen.
- **Titles** (`title-lg`, `title-md`): top app bar, card and section titles.
- **Body** (`body-lg`, `body-md`, `body-sm`): `body-lg` for form inputs and list items, `body-md` for running text, `body-sm` for helper and error text under fields.
- **Labels** (`label-lg`, `label-md`): buttons, chips and badges.

Use at most two font weights on a screen (400 and 500).

## Layout

Spacing follows a **4 px grid**: use the `spacing` tokens, never arbitrary values.

- **Mobile:** single column, 16 px side margins, primary action at the bottom of the screen within thumb reach.
- **Web:** content centred, at most 1200 px wide, 24 px side margins. Forms are a single column, at most 480 px wide.
- Group related fields and actions; separate groups with 24 px or 32 px.

## Elevation & Depth

Hierarchy comes from **tonal surfaces**, not shadows. The page is `surface-container` (light lavender). The content on it (cards, list items, text fields, dialogs) is `surface-container-lowest` (white), one clear step lighter. Cards add a 1 px `outline-variant` border and text fields a 1 px `outline` border, so their edges are clear without a shadow. Use a shadow only for elements that float over content (menus, dialogs).

## Shapes

Rounded, friendly shapes: **fully rounded buttons and chips**, 4 px text fields, 12 px cards and 28 px dialogs.

## Components

- **Buttons:** filled (primary action, one per screen), tonal (secondary actions), outlined or text (tertiary actions, "Back", "Cancel"), danger (destructive actions, always confirmed). Minimum touch target 48 × 48 px on mobile.
- **Text fields:** outlined (surface-container-lowest with a 1 px outline border), with a visible label, optional helper text and an error state that replaces the helper text with the error message in `error` colour.
- **Banners:** error banner at the top of a form for errors that are not about one field (such as a server error); info banner for confirmations.
- **Cards and list items:** for collections such as members, sessions and events.
- **Chips and badges:** filters (chips) and statuses (badges).
- **Top app bar:** primary background with on-primary title and icons. It makes the club colour the first thing on every screen.
- **Cards and list items:** surface-container-lowest (white) on the lavender page. Cards have a 1 px outline-variant border (`card-border`), still with no shadow.
- **Role badges:** each role has its own colour pair, so the role can be told at a glance in a list: `badge-admin` (primary / on-primary), `badge-coach` (primary-container / on-primary-container), `badge-staff` (surface-container-high / on-surface) and `badge-athlete` (tertiary-container / on-tertiary-container). The plain `badge` (tertiary) stays for other statuses.
- **Avatar:** a circle in primary-container with the person's initials in on-primary-container, `title-md`.
- **Page header:** a primary-container band behind the avatar (or the club logo) and the name at the top of a page, such as the user details and the dashboard. Text on it uses on-primary-container.
- **Club logo:** the club logo in a circle (`rounded.full`). When the club has no logo, a default crest is shown: a primary circle with the initials "FSC" in tertiary-container, `title-lg`.

## Do's and Don'ts

- Do use the primary colour for one main action per screen only.
- Do show validation errors next to the field they belong to, and move the focus to the first one.
- Do keep every text and background pair from the tokens; do not invent colours.
- Don't use shadows for decoration.
- Don't mix rounded and square buttons.
- Don't put more than one filled button on the same screen.
