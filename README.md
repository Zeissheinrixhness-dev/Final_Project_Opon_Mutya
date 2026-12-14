# DodzWORKZ Cloud Storage Solutions

A responsive website inspired by the supplied Figma project for DodzWORKZ Cloud Storage Solutions LLC. It follows the blue glass-inspired visual direction and carries the project’s landing, plans, sign-up and login, cloud dashboard, file library with table and media player, billing preview, about/contact, and admin stock/settings screens into a cohesive multi-page website.

## Run locally

Open `index.html` in a browser or serve this directory with any static web server. The site uses semantic HTML, custom CSS, and vanilla JavaScript with no build step.

## Pages

- `index.html` — home, services, plan overview, updates
- `about.html` — company information and contact form
- `signup.html`, `login.html` — account form previews
- `dashboard.html` — storage usage, drive health, recent files
- `media.html` — searchable/sortable file table, local upload preview, audio player
- `billing.html` — plan selection and non-processing checkout preview
- `admin.html` — client list, settings, and storage plan stock management

## Demo behavior and limits

Vanilla JavaScript handles responsive navigation, form validation, file filtering/search/sorting, a browser-local upload list, account preview, and admin controls. Demo data is stored in `localStorage` on the current browser. Authentication, cloud file persistence, account security, actual payments, and staff authorization require a secure backend and are not represented as live services here. The sample media player loads a remote audio preview.

## Deployment

The project is a static site and can be deployed to Vercel with the **Other** framework preset and repository root as the output. `vercel.json` enables clean URLs.

## Git branches and contributions

`main` is the production branch; `branch1` is available for member contributions. Merge reviewed member changes into `main`. Each contributor must commit using their own GitHub identity so the contribution record is accurate.
