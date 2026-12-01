# Vibe Society — Chuka University Student Social Club

**CHUKA YETU, CLUB YETU, VIBE YETU.**

A complete, responsive student-club website for Vibe Society at Chuka University. The project is built with plain HTML5, CSS3 and vanilla JavaScript, with no React, Angular, Vue, Bootstrap, Tailwind, jQuery or other CSS/JavaScript frameworks.

> **Open the project:** open `index.html` with VS Code Live Server. The five additional `.html` files are direct entry points for the remaining screens.

---

## 1. Project overview

Vibe Society is a student-led social club at Chuka University, Kenya. The site communicates belonging, friendship, inclusivity, recreation, teamwork and community engagement through a youthful dark-navy and electric-blue visual identity.

The implementation contains **six website screens** with direct presentation entry files:

| Page | Direct entry file | Shared route |
| --- | --- | --- |
| Home | `index.html` | `index.html#home` |
| Activities | `activities.html` | `index.html#activities` |
| Members | `members.html` | `index.html#members` |
| About Us | `about.html` | `index.html#about` |
| Join / Login | `join.html` | `index.html#join` |
| Reviews & Contact | `reviews-contact.html` | `index.html#reviews-contact` |

Each screen is accessed through the shared top navigation. Active navigation is marked with `aria-current="page"`. A Menu button is positioned on the far left and works at every viewport width. The Home page intentionally has no footer, as requested.

### Presentation architecture

This package keeps the six website views and all markup in a compact `index.html`. The five additional HTML files are presentation entry points that open the corresponding screen in the same application.

All styling and behaviour are external:

- `css/style.css` contains the complete site stylesheet, responsive rules and high-visibility button treatments.
- `js/script.js` contains the editable configuration, navigation, registration, login, member directory, testimonials, approvals and contact logic.

No framework, build process or server is required. Keep `index.html`, `css/`, `js/` and `images/` together when opening or zipping the project.

---

## 2. Technologies used

- **HTML5:** semantic elements, metadata, forms, accessible labels, image alt text.
- **CSS3:** custom properties (CSS variables), responsive grid and flexbox, media queries, focus states, print-safe defaults and reduced-motion support.
- **Vanilla JavaScript (ES6):** DOM rendering, routing, validation, form handling, `localStorage` persistence, member directory rendering and testimonial approvals.
- **Google Fonts:** Space Grotesk and Manrope (fonts only — not a CSS framework).
- **Photography:** Pexels image URLs are used as live previews while the local club photo slots are empty. Testimonial identity photos use local `.jpg` slots first, a photographic preview second, then bundled local portrait fallbacks so the card never collapses. See section 5.

No build tools, package managers, databases or backends are required.

---

## 3. Folder structure

```
vibe-society/
├── css/
│   └── style.css               Shared presentation styles and coloured controls
├── js/
│   └── script.js               Shared configuration and presentation enhancements
├── index.html                  Compact markup for all six Vibe Society views
├── activities.html             Direct Activities entry point
├── members.html                Direct Members entry point
├── about.html                  Direct About Us entry point
├── join.html                   Direct Join / Login entry point
├── reviews-contact.html        Direct Reviews & Contact entry point
├── README.md
└── images/
    ├── home/
    │   └── hero.jpg
    ├── activities/
    │   ├── hiking.jpg
    │   ├── swimming.jpg
    │   ├── charity.jpg
    │   ├── team-building.jpg
    │   ├── social-events.jpg
    │   └── networking.jpg
    ├── about/
    │   └── club-group.jpg
    ├── gallery/
    │   ├── activity-01.jpg
    │   ├── activity-02.jpg
    │   ├── activity-03.jpg
    │   ├── activity-04.jpg
    │   └── activity-05.jpg
    └── testimonials/
        ├── portrait-01.jpg
        ├── portrait-02.jpg
        ├── portrait-03.jpg
        ├── portrait-04.jpg
        ├── portrait-01.svg
        ├── portrait-02.svg
        ├── portrait-03.svg
        └── portrait-04.svg
```

The required local image folder names and exact filenames are already referenced by `index.html`. Each image folder includes a `PLACE-IMAGES-HERE.txt` note listing its required filenames. The five `gallery` files are wired to a reserved “Club moments” gallery on the About view; they can be replaced or removed if you prefer not to display them initially.

`images/testimonials/` contains four `.jpg` identity-photo slots and four local `.svg` fallback portraits. Replace each `.jpg` with an authorised passport-style photograph using the same filename. The browser tries the local photograph first, then a photographic preview (online), then the bundled local portrait, then the member's initials. Keep the whole folder in the ZIP.

---

## 4. How to open and run in VS Code

1. Unzip or place the whole submission folder on your computer.
2. Keep `index.html`, the five page entry files, the `images` folder and the documentation together.
3. The `css`, `js` and `images` folders already exist. Keep them together with the HTML files; there is no build step or asset compilation.
4. In VS Code, choose **File → Open Folder** and select `vibe-society`.
5. Open `index.html` in a browser by:
   - double-clicking the file in your file explorer; or
   - right-clicking `index.html` in VS Code and choosing **Reveal in File Explorer**; or
   - using the VS Code **Live Server** extension and selecting **Open with Live Server**.
6. No installation, build command or server is required. `file://` opening works, including routing and `localStorage`; a local server is simply a more reliable way to preview images.

### Recommended VS Code extensions

- **Live Server** — easy local preview.
- **Prettier** — consistent formatting (do not let it change the intentional design markup).

---

## 5. Image placement instructions (13 slots)

The `<img>` tags reference the required local files **first**. Add correctly named club photographs to those paths and they will be used automatically. You do not need to edit any HTML.

The current previews focus on young people in modern settings: a wide outdoor pool, a community food-distribution queue, an elegant group portrait, a mountain hike, a park tug-of-war, a big-screen social night and university students networking. Replace them with authorised Vibe Society photography using the exact filenames below.

| # | Exact local file | Used on | Recommended content |
| --- | --- | --- | --- |
| 1 | `images/home/hero.jpg` | Home hero | Portrait orientation, students together on campus; 900 × 1050 px recommended. |
| 2 | `images/activities/hiking.jpg` | Home + Activities | A real hike with young people on a scenic mountain trail. |
| 3 | `images/activities/swimming.jpg` | Home + Activities | A wide view of the whole outdoor pool and its background, with several young people swimming. |
| 4 | `images/activities/charity.jpg` | Home + Activities | A queue of vulnerable families receiving food and essential supplies from young volunteers. |
| 5 | `images/activities/team-building.jpg` | Home + Activities | Young people in a fun tug-of-war with a lively park background. |
| 6 | `images/activities/social-events.jpg` | Home + Activities | Young people socialising in a modern venue with a large screen and entertainment. |
| 7 | `images/activities/networking.jpg` | Home + Activities | University students talking and networking together, ideally with mentors or company representatives alongside. |
| 8 | `images/about/club-group.jpg` | About Us | Elegant, vibrant and classy group photograph of young people, with men and women together; landscape, 1000 × 850 px recommended. |
| 9 | `images/gallery/activity-01.jpg` | About gallery | Reserved club photography. |
| 10 | `images/gallery/activity-02.jpg` | About gallery | Reserved club photography. |
| 11 | `images/gallery/activity-03.jpg` | About gallery | Reserved club photography. |
| 12 | `images/gallery/activity-04.jpg` | About gallery | Reserved club photography. |
| 13 | `images/gallery/activity-05.jpg` | About gallery | Reserved club photography. The outreach gallery tile currently mirrors the Home charity image (`images/activities/charity.jpg`) instead. |

### How to save and rename an image

1. Export or copy the club photograph as a JPEG.
2. Rename it to the **exact lowercase filename** in the table, including the `.jpg` extension. Do not use uppercase `.JPG` if your local server is case-sensitive.
3. Put the file in the exact matching folder:
   - home photograph → `images/home/`
   - activity photographs → `images/activities/`
   - group photograph → `images/about/`
   - gallery photographs → `images/gallery/`
4. Reload the browser. The local photograph now replaces the fallback **without any code change**.
5. To change photo content later, export the replacement with the same filename and place it in the same folder. Refresh the page.

### If a file is missing or broken

The image area has a dark blue CSS fallback background and reserves its space, so cards and the page layout do not collapse. Descriptive `alt` text is supplied on every image. If you want the project to be strictly local-only, connect the real club photos and then remove the `data-fallback` and `onerror` attributes from each `<img>` tag.

### Photograph guidance

Use authorised Vibe Society photographs for final publication. Add them to the documented local folders using the exact filenames.

---

## 6. Registration and login

### Registration

The Join / Login page contains two tabs on the same page:

1. **New member registration**
2. **Existing member login**

Registration collects full name, registration number, phone number, course, year of study, password and password confirmation. Validation checks:

- all fields are required;
- full name is at least 3 characters;
- registration number follows a university-style format such as `EB1/74393/24`;
- duplicate registration numbers are rejected;
- phone number matches a Kenyan mobile format (`07…` or `+2547…`);
- course and year of study are supplied;
- password is at least 8 characters and includes a letter and a number;
- password and confirmation match.

On successful registration, the member record is saved to browser `localStorage` and immediately appears in the ordinary-members directory on the Members view. The login tab is then opened with the registration number filled in. The login password must be entered again. There are **no pre-existing accounts or admin credentials**.

### Login, session and logout

Login checks the registration number and password against member accounts created in the same browser. On success, a session is saved in `localStorage`, the header displays the logged-in member, and member-only testimonial submission is unlocked. The session persists across the site's pages and on reload. The header and the Join page both provide a working Logout control.

### Resetting local data

In Chrome/Edge DevTools:

1. Open **Application → Local Storage**.
2. Select the page's origin.
3. Delete the keys:
   - `vibeSociety.members.v1`
   - `vibeSociety.session.v1`
   - `vibeSociety.testimonials.v1`
4. Reload. Seeded testimonials are restored on first load when the testimonial key does not exist.

---

## 7. Testimonials and approvals

- Public approved testimonials are stored under `vibeSociety.testimonials.v1`.
- Three starter testimonials are approved, and one is awaiting approval.
- Seeded reviews use passport-style identity photos from `images/testimonials/`. The `.jpg` files are replaceable photo slots, a real photographic preview is used while the local slot is empty, and a bundled illustrated portrait remains visible offline. Reviews submitted through the site have no photo upload and therefore use initials.
- The Menu control is positioned at the far left of the header and opens the navigation dropdown at desktop and mobile widths.
- Logged-in members can submit a star rating (1–5) and 20–600 character review. The member name is taken from the logged-in account and cannot be typed manually.
- New reviews are saved with `status: "pending"` and are **never rendered in public listings** until approval.
- The **Testimonial approvals** panel on Reviews & Contact is expandable. It lists pending reviews and provides Approve and Reject controls. Approved reviews appear publicly; rejected reviews stay hidden.
- The approvals panel lets the club review submissions before they appear publicly.

The seeded reviewer names and reviews are starter content supplied with the project build.

---

## 8. How to change the club statistics

1. Open `index.html` in VS Code.
2. Search for `EDITABLE CONFIGURATION` or `DEMO_STATS`.
3. Edit the four values:

```js
const DEMO_STATS = Object.freeze({
  registeredMembers: 128,
  activitiesOrganised: 24,
  charityInitiatives: 6,
  successfulEvents: 18
});
```

4. Save and reload. The Home statistics update automatically when the configuration values are changed.

The Members page separately counts:
- the four supplied official leadership records;
- registered member accounts created in the browser;
- the combined records shown.

---

## 9. How to update member information

### Official leadership

Search `Official supplied records` or a name such as `Wilson Chege` in the Members view. Update the initials, full name, position badge and registration code together. The current supplied records are:

| Name | Position | Registration number |
| --- | --- | --- |
| Wilson Chege | Chairperson | EB1/74393/24 |
| Sharon Njeri | Vice-Chairperson | EB1/74309/24 |
| Florence Murage | Secretary | EB1/74348/24 |
| Patrick Mwaura | Treasurer | EB1/74392/24 |

The Treasurer's registration number is recorded as **EB1/74392/24**. No photographs are used for officials; initials-only CSS avatars are intentional.

The ordinary-member directory includes **Evans Kiprono**, registration number **EB1/74389/24**, as a permanent member record. This registration number is also reserved against duplicate sign-up.

### Committee

The committee section contains three role cards. Add names only when the club provides the official records.

### Ordinary members

The directory renders registered member accounts from `localStorage`. It deliberately never displays phone numbers or passwords. No member data is sent anywhere.

Use a secure backend and a privacy policy before collecting real membership records.

---

## 10. Contact information

The club's supplied official email is **vibeclub@gmail.com**. It is displayed in the Reviews & Contact view and linked with `mailto:`. The About Us page and the contact block both display clean, labelled **Facebook**, **X** and **Instagram** icons without pending-link text.

The social-media icons are intentionally display-only because no official profile URLs or account handles were supplied. Do not attach an invented or unrelated account.

The contact form validates entries and records the message in the browser. It does not send email, so the page also directs real enquiries to **vibeclub@gmail.com**.

When the club supplies the social profile URLs:

1. Find the Official social media block in the Reviews & Contact view.
2. Convert the relevant icon labels into links using the confirmed official URLs only.
3. Add `target="_blank"` and `rel="noopener noreferrer"` if the links should open in a new tab.
4. Do not activate the contact form for real messages without a secure backend.

---

## 11. Activity content

Activities are presented as **categories**. Hiking, swimming, charity/outreach, team-building, social events and networking are described with benefits.

---

## 12. Accessibility and responsiveness

- Semantic landmarks, skip link, labelled navigation, active-page state.
- Keyboard-accessible navigation, menu button, tabs, star picker, links, buttons and forms.
- Visible `:focus-visible` outlines and touch-friendly controls.
- Form labels, hints, inline field errors and `aria-live` status/toast regions.
- Responsive breakpoints for desktop, laptop, tablet and mobile (starting at 1060 px, 940 px, 820 px, 680 px and 440 px).
- No horizontal overflow at 320 px; cards and form fields stack.
- Meaningful alt text and CSS image fallbacks.
- Reduced-motion media query.

---

## 13. Known limitations

1. **Front-end only:** there is no backend, database, real email delivery, file uploads or secure server authentication.
2. **`localStorage` is insecure** and browser-specific. Accounts do not sync between browsers or devices, and clearing site data deletes them.
3. **Approvals:** the Testimonial approvals panel is part of the front-end project.
4. **Accounts:** members register before logging in; no pre-existing credentials are included.
5. **Photography:** add authorised club photographs to the local image folders for final publication.
6. **Supplied records are preserved.** The club's email is displayed. Committee names and social profile URLs can be added when confirmed.
7. **Shared entry files:** the six HTML files open the matching screens in the complete `index.html` application.
8. **Contact messages:** the form records messages in the browser and directs real enquiries to the official email.

---

## 14. Suggested test checklist

- [ ] Open each of the six navigation destinations; confirm the active link and page title.
- [ ] Check the logo returns to Home.
- [ ] Resize to tablet and mobile widths; open/close the menu and navigate.
- [ ] Verify the slogan, all six activity cards and all 13 image areas display without breaking.
- [ ] Edit the statistics in `js/script.js`; reload and confirm the Home figures update.
- [ ] Register a new account with invalid fields; confirm specific error messages.
- [ ] Register with a valid registration number and confirm success, then log in.
- [ ] Check the new account automatically appears on Members.
- [ ] Try registering the same registration number again; confirm rejection.
- [ ] Reload and confirm the login persists; log out and confirm it clears.
- [ ] On Reviews & Contact, confirm logged-out users cannot submit testimonials.
- [ ] Submit a member review; confirm it is absent from public lists until approved.
- [ ] Open Testimonial approvals, approve the review, and confirm it becomes public.
- [ ] Confirm homepage reviews only show approved testimonials.
- [ ] Submit the contact form; confirm the message is recorded and the official email is shown.

---

## 15. Credits and content status

- Club identity, slogan and supplied officials: **Vibe Society, Chuka University**.
- Official email: **vibeclub@gmail.com** (supplied).
- Official social profile URLs: add when confirmed.
- Founding date: **October 2024**, as supplied by the club.
- Statistics: configured in JavaScript.
- Photographs: add authorised Vibe Society images to the local folders.

**CHUKA YETU, CLUB YETU, VIBE YETU.**

A community built on friendship, connection, teamwork, exploration and unforgettable university experiences.
