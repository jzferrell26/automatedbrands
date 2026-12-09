# CONFIRM items (open)

Do not merge to `main` while this file lists open items. Rendered pages must not show `[CONFIRM` tags. The Playwright suite fails a main release if the Open section is not empty. See `scripts/confirm-gate.mjs`.

## Open

### Track names

- **Question:** Confirm service track names and descriptions (Brand Audit, Content Engine, Site Build and Site Care, Brand Build, Brand Club), including whether Brand Club shows publicly now.
- **Pages:** `/` Brand Audit row heading; `/contact` service picker options (Content, Website, Both, Brand audit, Not sure yet). The old hint slot is not rendered.
- **Rendered text:** Brand Audit

### Calendar URL

- **Question:** The calendar step after the brief form: the calendar URL and its link label. No URL exists.
- **Pages:** `/contact` after-submit actions
- **Rendered text:** Book a call (links to `/contact#project-form`; no calendar URL was invented)

### Work card details and link

- **Question:** Whether jonathanferrell.com counts as agency work, who built what, the live link, and whether the three bullets are right.
- **Pages:** `/`, `/web-design`, `/work`
- **Rendered text:** Visit the live site (href remains https://jonathanferrell.com)

### Contact email

- **Question:** Public contact email.
- **Pages:** Footer on every page; `/contact` email line; `/disclosure` corrections
- **Rendered text:** Send a project brief (footer, links to `/contact`); Prefer email? Use the project brief form. (`/contact`); See a missing label or a claim that does not hold up? Send a project brief and we will fix it. (`/disclosure`). No email address was invented.

### Legal entity

- **Question:** Legal entity name for the copyright line.
- **Pages:** Footer on every page
- **Rendered text:** © 2026 AutomatedBrands.

### Privacy page

- **Question:** Privacy page and link.
- **Pages:** `/contact` form privacy line; `/disclosure` Form information
- **Rendered text:** We use your details only to reply about your project. We do not sell them.

### Date at publish

- **Question:** Last updated date at publish.
- **Pages:** `/disclosure`
- **Rendered text:** (omitted; no date was invented)

### Counsel review, own-product line

- **Question:** Counsel review of `/disclosure` and the wording of the own-product line.
- **Pages:** `/disclosure` AI creators body
- **Rendered text:** The creators in our showcase, AI creators Nora, Tessa, Maren and Leila, are fictional, AI-generated characters. None is a real person. Each is labeled as AI on its card and in any video it appears in. An AI creator never says she used a product and never claims a result. Maren is on hold and not active. When an AI creator points to a course sold by the team behind AutomatedBrands, the video says: AutomatedBrands is made by the team that sells this course.

### Statuses

- **Question:** AI creator statuses shown publicly. Nora and Tessa as Pilot creator, planned (pilot approval is still open).
- **Pages:** `/ugc-content` Nora card
- **Rendered text:** Pilot creator, planned

### Maren wording

- **Question:** Maren's hold wording, and whether the platform she explains may be named. The copy does not name it.
- **Pages:** `/ugc-content` Maren card
- **Rendered text:** Waits for the platform she explains to confirm in writing. No posts and no links until then.

### Process promises

- **Question:** The process promises match what will actually run: approval before anything goes live, one approval round per batch, a monthly review, optional Site Care (hosting, updates, a check-in).
- **Pages:** `/ugc-content` line under What we make; `/web-design` Site Care line
- **Rendered text:** Delivered as a monthly batch. Each batch gets an approval round, and a monthly review keeps it on track. / Optional Site Care: monthly hosting, updates and a check-in.

### Cuantico work on /work

- **Question:** Can `/work` show Cuantico work?
- **Pages:** Not rendered. Hidden content-module entries only.
- **Rendered text:** (hidden; `/work` still shows only jonathanferrell.com)

## Closed on this branch

- Form destination Version A is not shown. Contact uses Version B email-draft confirmation only.
- Secondary CTA is Get a brand audit. The banned price word is not used.
- Zara Hair Studio and Ferrell Home Loans are not in the content module.
