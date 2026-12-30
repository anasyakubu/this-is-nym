# NYM Technologies website

The site for NYM Technologies Limited, a software company in Kano, Nigeria. Built with React, TypeScript and Vite.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`. `npm run lint` checks the code.

## Where things are

| To change | Edit |
| --- | --- |
| Phone, email, address, products, services, clients | `src/content.ts` |
| Home page sections | `src/sections/` |
| About, Contact and 404 pages | `src/pages/` |
| Colours, type and layout | `src/index.css` |

App screens in `src/assets/screens` come from NYM's App Store and Google Play listings and the MyGradeCard sign-in page. Photos in `src/assets/photos` are from Unsplash, except `corridor.webp`, which was drawn for this site.

The contact form opens the visitor's email app with the message filled in. It does not send anything itself. The email field and the calendar on the home page carry what was entered to that form.
