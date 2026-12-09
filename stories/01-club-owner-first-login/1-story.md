# Story 01: Club owner's first login

## Story

As a **club owner**, I want to **log in for the first time using a one-time link sent to my email inbox**, so that I can set up my club and start using the app.

## Prerequisites

- The club owner registered the club through the sign-up form on our website.
- The platform created the owner's account (with no password yet) and sent a welcome email with a one-time login link.
- The link is valid for 24 hours and can be used only once.
- The owner has opened the email and clicks the link.
- Example data: the owner is Marta (marta@example.com) and the club is **Flato Sport Club**.

## Screens (happy path)

Each screen or state has an ID: **S** for the screens of the happy path, **E** for the errors and edge cases. Use the same IDs in your wireframes, your prompts and your code.

| ID | Screen | Content and actions |
| --- | --- | --- |
| S1 | Welcome email | Greeting, short explanation, button **Log in to Club Manager** |
| S2 | Checking your link | Loading indicator and the text "Checking your link…" |
| S3 | Step 1 of 3: Create your password | Email (read-only), password, repeat password, password rules; legal consent block (see below); button **Continue** |
| S4 | Step 2 of 3: Your profile | First name, last name, mobile phone (optional); buttons **Back**, **Continue** |
| S5 | Step 3 of 3: Your club | Club name, city, address, postal code, club contact email (prefilled, editable), logo (optional); buttons **Back**, **Finish setup** |
| S6 | Dashboard, first visit | "Your club is ready" and one main action: **Add your first users**. On the first visit only, a dialog asks "Do you want a quick tour of the app?" with buttons **Start tour** and **Not now**. **Not now** closes the dialog and shows the info banner "You can start the tour any time from Help (?)" |
| S7 | Quick tour | Step-by-step tips over the dashboard ("Tip 1 of 3"): the menu, the profile and the **Add your first users** button. Buttons **Skip tour**, **Next** and, on the last tip, **Done**. Closing the tour returns to S6 without the dialog |

Onboarding cannot be skipped: until S5 is finished, any page of the app takes the owner back to the current step.

### S3 details

**Password rules** (always visible under the password field, each one is ticked when it is met):

- At least 8 characters
- At least one capital letter
- At least one number

**Legal consent block** (above the **Continue** button):

1. Checkbox, **required**, unchecked by default: "I have read and accept the [Terms and Conditions] and the [Privacy Policy]." Both texts are links.
2. Checkbox, **optional**, unchecked by default: "I want to receive news and offers from Club Manager by email. You can unsubscribe at any time."
3. Basic data protection information (first layer), always visible in small text:
   - **Data controller:** Club Manager S.L.
   - **Purpose:** to create and manage your account and your club in the app.
   - **Legal basis:** performance of the contract you accept with the Terms and Conditions; your consent for news and offers.
   - **Recipients:** your data is not shared with third parties unless required by law.
   - **Rights:** access, rectification, erasure, objection, restriction and portability, by writing to privacy@example.com.
   - **More information:** [Privacy Policy].

## Errors and edge cases

| ID | When | What the owner sees | Way out |
| --- | --- | --- | --- |
| E1 | The link is older than 24 hours | "This link has expired" | **Send me a new link** → "We have sent a new link to m\*\*\*\*@example.com" |
| E2 | The link was already used | "This link has already been used" | **Send me a new link** → "We have sent a new link to m\*\*\*\*@example.com"; under it, link **Contact support** (support@example.com) |
| E3 | The link is not valid (incomplete or unknown) | "This link is not valid. Open it again from your welcome email." | Link **Contact support** (support@example.com) |
| E4 | The password does not meet the rules (S3) | The rules not met are marked in `error` colour, and under the field: "Your password does not meet all the rules" | Fix the password |
| E5 | The passwords do not match (S3) | Under the repeat password field: "Passwords do not match" | Fix the field |
| E6 | The Terms and Conditions box is not ticked (S3) | Under the checkbox: "You must accept the Terms and Conditions and the Privacy Policy to continue" | Tick the box |
| E7 | A required field is empty (S3, S4, S5) | Under each empty field: "This field is required" | Fill in the fields |
| E8 | The mobile phone has a wrong format (S4) | "Enter a valid mobile phone, for example 612 345 678" | Fix or empty the field (it is optional) |
| E9 | The postal code is not 5 digits (S5) | "The postal code must have 5 digits" | Fix the field |
| E10 | The club contact email has a wrong format (S5) | "Enter a valid email, for example club@example.com" | Fix the field |
| E11 | The logo is bigger than 2 MB (S5) | "The logo must be 2 MB or smaller" | Choose another file or remove the logo |
| E12 | The logo is not an image (S5) | "The logo must be a PNG or JPG image" | Choose another file or remove the logo |
| E13 | Saving fails when the owner clicks **Finish setup** | Error banner at the top of S5: "We could not save your club. Please try again." The data stays in the form | **Finish setup** again |

In every validation error (E4–E12) the focus moves to the first field with an error when the owner clicks **Continue** or **Finish setup**.

## Out of scope

- The registration form on the website and the sending of real emails.
- Logging in with email and password (another story).
- Password recovery (another story).
- Creating users (Story 02 of the previous assignment).
- The full texts of the Terms and Conditions and the Privacy Policy (the links open a placeholder page).
- Managing the news and offers subscription after onboarding.
- Starting the tour again from Help (?) (only the banner that mentions it is in scope).
- Any backend: data comes from JSON files and server calls are simulated.

## Acceptance criteria

Written as *Given / When / Then*. Each one must be checkable by hand in the running app.

1. **Given** a valid, unused link, **when** the owner opens it, **then** they see S2 and then S3, with their email shown read-only.
2. **Given** a link older than 24 hours, **when** the owner opens it, **then** they see E1, and clicking **Send me a new link** shows the confirmation with the masked email.
3. **Given** a link that was already used, **when** the owner opens it, **then** they see E2 with the **Contact support** link under the **Send me a new link** button, and clicking **Send me a new link** shows the confirmation with the masked email.
4. **Given** a link that is not valid, **when** the owner opens it, **then** they see E3 with the **Contact support** link.
5. **Given** S3, **when** the owner types a password, **then** each rule is ticked as soon as it is met; and **when** they click **Continue** with a password that does not meet every rule, **then** they see E4 and stay on S3.
6. **Given** S3 with two different passwords, **when** the owner clicks **Continue**, **then** they see "Passwords do not match" under the repeat password field.
7. **Given** S3 with valid passwords and the Terms and Conditions box not ticked, **when** the owner clicks **Continue**, **then** they see E6 and stay on S3.
8. **Given** S3, **when** the screen opens, **then** both checkboxes are unchecked, the basic data protection information is visible, and the owner can continue without ticking the news and offers box.
9. **Given** S3, S4 or S5 with a required field empty, **when** the owner clicks **Continue** or **Finish setup**, **then** they see "This field is required" under that field and the focus moves to the first field with an error.
10. **Given** S4 with a mobile phone such as "12ab", **when** the owner clicks **Continue**, **then** they see E8; and **given** the phone field empty, **then** they can continue.
11. **Given** S5 with a postal code that is not 5 digits, **when** the owner clicks **Finish setup**, **then** they see E9.
12. **Given** S5 with a club contact email such as "club@", **when** the owner clicks **Finish setup**, **then** they see E10.
13. **Given** S5, **when** the owner chooses a logo bigger than 2 MB, **then** they see E11; **when** they choose a file that is not a PNG or JPG image, **then** they see E12.
14. **Given** S5 with valid data and saving errors switched on in the settings JSON file, **when** the owner clicks **Finish setup**, **then** they see the E13 banner, all the data stays in the form and they can click **Finish setup** again.
15. **Given** the owner has filled in S4 or S5, **when** they click **Back** and then **Continue**, **then** every field still shows the data they entered.
16. **Given** S5 with valid data, **when** the owner clicks **Finish setup** and saving works, **then** they see S6 with "Your club is ready" and the **Add your first users** button.
17. **Given** the owner is on S6 for the first time, **when** the page opens, **then** the tour dialog appears; **when** they click **Not now**, **then** the dialog closes and the info banner appears.
18. **Given** the tour dialog, **when** the owner clicks **Start tour**, **then** they see S7 with "Tip 1 of 3", can move with **Next**, and **Done** or **Skip tour** returns them to S6 without the dialog.
19. **Given** the owner is on S4, **when** they try to open any other page of the app (for example the dashboard URL), **then** they are taken back to S4.
