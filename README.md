# NYM Technologies website

The site for NYM Technologies Limited, a software company in Kano, Nigeria.

React, TypeScript and Vite. The hero is a three.js scene, loaded separately so it doesn't hold up the page.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`. `npm run lint` checks the code.

## Where things are

| To change | Edit |
| --- | --- |
| Phone, email, address, app links, clients, services | `src/content.ts` |
| Home page sections | `src/sections/` |
| About, Contact and 404 pages | `src/pages/` |
| The 3D devices | `src/scene/devices.ts` |
| Colours, type and layout | `src/index.css` |

App screens in `src/assets/screens` come from NYM's App Store and Google Play listings and the MyGradeCard sign-in page. Replace a file with a newer screenshot of the same shape to update it. `hero.webp` is shown when a browser can't draw 3D.

The contact form opens the visitor's email app with the message filled in. It does not send anything itself.
