# Mutya Opon

A responsive storefront for local, small-batch finds. Built with semantic HTML, custom CSS and vanilla JavaScript.

## Run locally

Open `index.html` in a browser or serve this folder with any static web server. No build step or dependencies are required.

## Included interactions

- Product collection filters and quick add-to-bag
- Cart quantity controls and subtotal
- Local browser sign-in profile
- Delivery and billing checkout preview (no real payments)
- Stockroom management: press **Alt + Shift + M** to open the demo staff panel; add products or adjust stock
- Newsletter form and responsive mobile navigation
- Separate maker's table and media page with sortable collection table and audio player

The demo saves cart, product and profile data in `localStorage` on the current device. A production store needs a secure backend, real authentication, payment provider, order persistence and staff access controls.

## Deploy to Vercel

Import the repository in Vercel and select the **Other** framework preset. There is no build command; serve the repository root. `vercel.json` configures static clean URLs.

## Git branches

Create `main` as the production branch and `branch1` for member contributions. Merge reviewed feature commits from `branch1` into `main` when ready.

