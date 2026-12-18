# Bonnie’s Pizza Parlor

A retro-inspired, responsive pizza ordering demo built with **React, TypeScript, Tailwind CSS and Vite**. Choose one of four classic pizzas or build your own, then see your total update instantly.

**Created by Mai C.** · Original project: April 2020 · React redesign: 2026

[Live demo on GitHub Pages](https://lonleybuzzybee.github.io/pizza--parlor/) · [Report an issue](https://github.com/LonleyBuzzyBee/pizza--parlor/issues)

## Features

- Mobile-first, vintage pizza-parlor styling with a custom five-color palette.
- Classic pizzas with their original prices: Pepperoni ($11), Hawaiian ($12), Four Cheese ($13), and Buffalo Chicken ($14).
- Custom pizza builder with size, vegetables, meat and plant-based toppings, sauce, cheese, and dipping sauce.
- Immediate itemized pricing, clear selection states, keyboard-accessible controls, and a reset option.
- All original ingredient prices preserved. Fixed the original bug that omitted meat from the total.
- Frontend-only demonstration: no payment processing, actual orders, or backend.

## Stack

React · TypeScript · Tailwind CSS · Vite · Node.js built-in test runner

## Run locally

Use Node.js 22.18+ or 24 LTS.

```bash
git clone --branch redesign/react-typescript-tailwind https://github.com/LonleyBuzzyBee/pizza--parlor.git
cd pizza--parlor
npm ci
npm run dev
```

Open the URL printed by Vite.

## Tests and production build

```bash
npm test
npm run build
npm run preview
```

Vite emits static assets into `dist/` with relative paths compatible with GitHub Pages. GitHub Actions builds, tests and deploys the site to GitHub Pages on pushes to the redesign or master branch.

## Project structure

```text
src/
  components/            Header, ClassicMenu, PizzaBuilder, icons
  lib/menu.ts            Typed menu data and pure pricing calculations
  lib/menu.test.ts       Pricing and selection tests
  App.tsx                Page composition
  main.tsx               React entry point
  styles.css             Tailwind theme and retro component styling
public/
  fonts/                 Self-hosted Anton display font + OFL license
  images/                Optimized pizza hero image
```

## Visual design

The redesign follows the approved warm retro direction, with cream paper, butter yellow, peach, tomato red and charcoal. See [DESIGN.md](DESIGN.md) for the palette and interaction system.

The pizza hero is AI-generated illustrative photography for this fictional restaurant. The Anton font is distributed under the SIL Open Font License; see [public/fonts/Anton-OFL.txt](public/fonts/Anton-OFL.txt).

## License

[MIT](https://choosealicense.com/licenses/mit/) — Copyright (c) 2020 Mai C.
