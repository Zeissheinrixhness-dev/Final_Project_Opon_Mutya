# DodzWORKZ Cloud Storage Solutions

A responsive, multi-page website based on the supplied Figma project. It brings the DodzWORKZ cloud storage landing page, pricing, account forms, user dashboard, file library and media player, billing preview, support, and admin workspace into one cohesive site.

## Pages

- `index.html` — homepage, services, pricing, updates
- `about.html` — company information, services, contact form
- `signup.html`, `login.html` — local demo account flows
- `dashboard.html` — storage dashboard, smart tips, order history
- `media.html` — uploads, previews, search, sort, favorites, Trash, media player
- `billing.html` — plans, cart, order and invoice preview
- `admin.html` — demo clients, stock, orders, support inbox, preferences, CSV exports

## Demo access

Select **Continue as demo admin** from the login page. The public demo account is `admin@dodzworx.demo` / `CloudDemo!2026`.

## Browser-only storage

This is a free static-site prototype. Accounts (passwords are locally hashed), uploaded file contents (IndexedDB), orders, contact messages, inventory, and preferences are saved in the current browser. It includes an installable offline app shell, file preview/download and soft-delete/restore, local media playback, CSV reports, and invoice downloads. The public demo administrator credentials are visible by design.

This build has no shared database or server-side authentication, email verification, cloud file sync, or payment processing. Do not enter real customer, password, or payment information. Data does not follow you to another device or browser. Real multi-user administration, storage, and payments need connected backend and provider credentials.

## Run and deploy

Open `index.html` directly or serve the repository root with any static server. The project uses semantic HTML, custom CSS and vanilla JavaScript and has no build step. It can be deployed to Vercel with the **Other** framework preset and repository root as the output. `vercel.json` configures clean URLs.

## Git branches

`main` is the production branch and `branch1` is the member contribution branch. Contributors should commit with their own GitHub identities.

