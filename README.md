# Shree Ji Engineering & Construction

A responsive, single-page React website for Shree Ji Engineering & Construction. Built with React, Vite, JavaScript, CSS, and Lucide icons.

## Getting started

Requirements: Node.js and npm.

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Open the local URL printed by Vite. The `.env` file contains business contact settings and is intentionally excluded from Git. Edit it locally if the phone number, Gmail address, or office address changes. Set `VITE_CONTACT_GMAIL` to the Gmail address shown in the contact section; the Gmail icon links to the enquiry form.

## Production build

```powershell
npm run build
npm run preview
```

## Project structure

- `src/components/` contains the website sections and reusable components.
- `src/data/siteData.js` contains navigation, services, FAQs, and project information.
- `public/images/` contains the website's locally stored image assets.

The page uses in-page anchor links rather than separate routes. Gallery photos are reference images, not photographs of completed Shree Ji projects.