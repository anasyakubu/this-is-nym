# NYM Technologies Limited website

React, TypeScript, Vite and Tailwind CSS.

```bash
npm install
npm run dev
```

`npm run build` type-checks and builds to `dist`.

## Where things are

- `src/content.ts`: contact details, products, services, process steps and clients. Most edits happen here.
- `src/lib/scenes.ts`: the pictures the triangle field can assemble, drawn as SVG paths in a 100 x 100 box.
- `src/lib/tileEngine.ts`: the canvas engine that flips triangles from one picture to the next.
- `src/components/Logo.tsx`: the NYM logo as SVG. The original PNG is `public/nym-logo.png`.
- `src/index.css`: colours, type and layout.

The contact form opens the visitor's email app. It has no backend.
