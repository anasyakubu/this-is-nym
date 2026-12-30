# NYM Technologies website

The site for NYM Technologies Limited, a software company in Kano, Nigeria.

React, TypeScript and Vite. Styles are in `src/index.css`.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`. `npm run lint` checks the code.

## Where things are

| To change | Edit |
| --- | --- |
| Contact details, products, services, clients, FAQ | `src/content.ts` |
| Home page sections | `src/sections/` |
| About, Contact and 404 pages | `src/pages/` |
| Product phone screens (sample data) | `src/components/PhoneScreen.tsx` |
| Hero grid layout for each screen size | the `wide`, `medium` and `small` layouts in `src/sections/Hero.tsx` |
| Colours and spacing | the variables at the top of `src/index.css` |

The contact form opens the visitor's email app with the message filled in. It does not send anything itself.

Photos in `src/assets/photos` are from Unsplash.
