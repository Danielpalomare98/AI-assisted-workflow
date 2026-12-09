# Story 02: Club owner creates a user with a specific role

## Story

As a **club owner**, I want to **create, view, edit and delete the users of my club, giving each one a role**, so that **admins, coaches, staff and athletes can use the app with the right role**.

## Prerequisites

- The owner (Marta Sánchez, marta@example.com, role **Admin**) has finished onboarding (Story 01) and is logged in to **Flato Sport Club**.
- The owner starts on the dashboard (S0), the screen they reach at the end of Story 01.
- The club already has 10 users in `users.json` (invented data, emails at example.com), with all four roles. The owner is one of them, with the role **Admin**.
- Roles: **Admin**, **Coach**, **Staff**, **Athlete**. Athletes and coaches have a discipline: **100 m**, **400 m**, **1500 m**, **Marathon**, **Long jump**, **High jump**, **Shot put**.
- Some athletes have a membership fee still pending (`pendingFee: true` in the JSON).
- On every screen the owner can see who is signed in: the profile icon in the top bar shows her initials **MS**, the side menu shows "Marta Sánchez" and "Admin", and S1 shows "Signed in as Marta Sánchez (Admin)" under the title.

## Screens (happy path)

Each screen or state has an ID: **S** for the screens of the happy path, **E** for the errors and edge cases. Use the same IDs in your wireframes, your prompts and your code.

| ID | Screen | Content and actions |
| --- | --- | --- |
| S0 | Dashboard | The dashboard of Story 01: top bar with the menu (☰), help (?) and profile icons, "Your club is ready", Flato Sport Club and the main button **Add your first users**, which opens S3. The menu (☰) opens a side menu with **Dashboard** and **Users**; **Users** opens S1 |
| S1 | Users | Title "Users" and the number of users. Search field "Search by name or email". Filter chips **All**, **Admin**, **Coach**, **Staff**, **Athlete**. One card per user: full name, email and a role badge (and the discipline for athletes and coaches). Tapping a card opens S2. Main button **Add user** |
| S2 | User details | Full name, role badge, email, mobile phone, address (street, postal code and city), discipline. Buttons **Back**, **Edit user** and **Delete user** |
| S3 | Add user | First name, last name, email, mobile phone (optional), address, city, postal code, role (select), discipline (select, shown only when the role is Athlete or Coach). Buttons **Cancel** and **Create user** |
| S4 | User created | S1 with the info banner "User created. We have sent an invitation to {email}." The new user is the first card of the list |
| S5 | Edit user | The same form as S3, filled in with the user's data. Buttons **Cancel** and **Save changes** |
| S6 | Changes saved | S2 with the new data and the info banner "Changes saved." |
| S7 | Delete user | Dialog over S2: "Delete {full name}?" and "This cannot be undone." Buttons **Cancel** and **Delete** (danger) |
| S8 | User deleted | S1 with the info banner "{full name} has been deleted." The user is no longer in the list |
| S9 | Form help | A help icon (?) in the top bar of S3 and S5 opens a bottom sheet "How to fill in this form" with one short tip per field: required fields; the email receives the invitation and must be unique in the club; mobile phone is optional (Spanish mobile, 9 digits); postal code has 5 digits; what each role means (Admin: manages the club and its users; Coach: plans training; Staff: helps run the club; Athlete: trains and competes); discipline only for athletes and coaches. Button **Got it** closes it and the form keeps its data |

## Errors and edge cases

| ID | When | What the owner sees | Way out |
| --- | --- | --- | --- |
| E1 | A required field is empty (S3, S5) | Under each empty field: "This field is required" | Fill in the fields |
| E2 | The email has a wrong format (S3, S5) | "Enter a valid email, for example name@example.com" | Fix the field |
| E3 | The mobile phone has a wrong format (S3, S5) | "Enter a valid mobile phone, for example 612 345 678" | Fix or empty the field (it is optional) |
| E4 | The role is Athlete or Coach and there is no discipline (S3, S5) | Under the discipline field: "Choose a discipline for athletes and coaches" | Choose a discipline |
| E5 | The email is already used by another user of the club (S3, S5) | Under the email field: "This email is already used by another user" | Change the email |
| E6 | Saving fails when the owner taps **Create user** or **Save changes** | Error banner at the top of the form: "We could not save the user. Please try again." The data stays in the form | Tap the button again |
| E7 | The search or the role filter finds no users (S1) | "No users found" and a button **Clear filters** | **Clear filters** shows all the users again |
| E8 | The owner taps **Cancel** (or Back) on S3 or S5 after changing something | Dialog "Discard changes?" with buttons **Keep editing** and **Discard** | **Keep editing** closes the dialog with the data kept; **Discard** goes back without saving |
| E9 | The owner confirms **Delete** for an athlete whose membership fee is still pending | The dialog closes and S2 shows the error banner "{full name} could not be deleted because their membership fee is still pending." | **Back** to the list; the user is not deleted |
| E10 | The owner opens their own details (S2) | There is no **Delete user** button, and the helper text "You cannot delete your own account." is shown instead | **Edit user** or **Back** |
| E11 | Deleting fails for a server error | The dialog closes and S2 shows the error banner "We could not delete the user. Please try again." | **Delete user** again |
| E12 | The list of users cannot be loaded (S1) | Error banner "We could not load the users." and a button **Try again** | **Try again** loads the list again |
| E13 | The postal code is not 5 digits (S3, S5) | "The postal code must have 5 digits" | Fix the field |

In every validation error (E1–E5, E13) the focus moves to the first field with an error when the owner taps **Create user** or **Save changes**.

## Out of scope

- What each role is allowed to do in the app (permissions).
- The invited user accepting the invitation and logging in (it works like Story 01).
- Help for other screens than S3 and S5, and contacting support from the help.
- Sending real emails, photos of users, paying or managing membership fees.
- Pagination, sorting and exporting the list.
- The web (desktop) version: this story is for the mobile app.
- Any backend: data comes from JSON files and server calls are simulated.

## Acceptance criteria

Written as *Given / When / Then*. Each one must be checkable by hand in the running app.

1. **Given** the owner is on the dashboard (S0), **when** they open the menu (☰) and tap **Users**, **then** they see S1 with the 10 users of `users.json`, each card showing full name, email and role badge.
2. **Given** the owner is on the dashboard (S0), **when** they tap **Add your first users**, **then** they see S3; after creating the user they see S4.
3. **Given** S1, **when** the owner types part of a name or an email in the search field, **then** only the matching users are shown.
4. **Given** S1, **when** the owner taps the **Coach** chip, **then** only coaches are shown; **when** they tap **All**, **then** every user is shown again.
5. **Given** S1, **when** the owner taps a card, **then** they see S2 with all the data of that user, including the address.
6. **Given** S3, **when** the role is Admin or Staff, **then** the discipline field is hidden; **when** the role is Athlete or Coach, **then** it is shown.
7. **Given** S3 with valid data, **when** the owner taps **Create user**, **then** they see S4 with the banner "User created. We have sent an invitation to {email}." and the new user as the first card.
8. **Given** S3 or S5 with a required field empty, **when** the owner taps **Create user** or **Save changes**, **then** they see "This field is required" under it and the focus moves to the first field with an error.
9. **Given** S3 with the email "ana@", **when** the owner taps **Create user**, **then** they see E2.
10. **Given** S3 with the phone "12ab", **when** the owner taps **Create user**, **then** they see E3; **given** the phone empty, **then** the user can be created.
11. **Given** S3 with the role Athlete and no discipline, **when** the owner taps **Create user**, **then** they see E4.
12. **Given** S3 with the email of an existing user, **when** the owner taps **Create user**, **then** they see E5 and the user is not created.
13. **Given** saving errors are switched on in the settings JSON file, **when** the owner taps **Create user** or **Save changes** with valid data, **then** they see the E6 banner, the data stays in the form and they can try again.
14. **Given** S1, **when** the search or the filter finds no users, **then** they see "No users found"; **when** they tap **Clear filters**, **then** every user is shown again.
15. **Given** S2, **when** the owner taps **Edit user**, **then** they see S5 with the user's data filled in.
16. **Given** S5 with a changed field, **when** the owner taps **Save changes**, **then** they see S6 with the new data and the banner "Changes saved."
17. **Given** S3 or S5 with changed data, **when** the owner taps **Cancel**, **then** they see the "Discard changes?" dialog; **Keep editing** keeps the data and **Discard** goes back without saving. **Given** no changes, **then** **Cancel** goes back with no dialog.
18. **Given** S2 of a user without a pending fee, **when** the owner taps **Delete user** and then **Delete**, **then** they see S8 with the banner "{full name} has been deleted." and the user is no longer in the list; **when** they tap **Cancel** in the dialog, **then** nothing is deleted.
19. **Given** an athlete with a pending membership fee, **when** the owner confirms **Delete**, **then** they see the E9 banner on S2 and the user is still in the list.
20. **Given** the owner opens their own details, **then** there is no **Delete user** button and they see "You cannot delete your own account."
21. **Given** deleting errors are switched on in the settings JSON file, **when** the owner confirms **Delete**, **then** they see the E11 banner and the user is not deleted.
22. **Given** loading errors are switched on in the settings JSON file, **when** the owner opens S1, **then** they see the E12 banner; **when** they tap **Try again**, **then** the list is shown (each error switch makes only the first try fail, so the second try works without changing the file).
23. **Given** S3 or S5 with the postal code "460", **when** the owner taps **Create user** or **Save changes**, **then** they see "The postal code must have 5 digits".
24. **Given** any screen of this story, **when** the owner looks at the top bar, **then** the profile icon shows "MS"; **given** S1, **then** they see "Signed in as Marta Sánchez (Admin)" under the title; **given** the side menu is open, **then** it shows "Marta Sánchez" and "Admin".
25. **Given** S3 or S5 with some data typed, **when** the owner taps the help icon (?), **then** they see S9 with a tip for every field; **when** they tap **Got it**, **then** the sheet closes and the data is still in the form.
