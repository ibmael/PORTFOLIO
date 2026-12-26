# Ibrahim Mahmoud, frontend developer

My portfolio: the projects I have built in Angular, React, React Native and Flutter, and how to reach me.

**[ibrahimmahmoud.vercel.app](https://ibrahimmahmoud.vercel.app/)** · [LinkedIn](https://www.linkedin.com/in/ibrahimelghandour) · [CV (PDF)](https://ibrahimmahmoud.vercel.app/IbrahimElghandourCV.pdf)

[![Portfolio preview](public/og-image.png)](https://ibrahimmahmoud.vercel.app/)

## Projects to look at first

| | Project | Built with |
|---|---|---|
| <img src="public/assets/teachmate.webp" width="220" alt="Teacher Assistant dashboard"> | **Teacher Assistant**<br>Students, schedule, payments and reports for a working private tutor.<br>[Live](https://teachmate-six.vercel.app) · [Code](https://github.com/ibmael/teachmate) | Angular, Signals, Tailwind CSS, Vitest |
| <img src="public/assets/am-medical.webp" width="220" alt="AM Medical catalog"> | **AM Medical**<br>A medical equipment catalog in Arabic and English.<br>[Live](https://am-medical.vercel.app/) · [Code](https://github.com/ibmael/AM-Medical) | Angular, Signals, Tailwind CSS |
| <img src="public/assets/react-iti-ecommerce.webp" width="220" alt="Nexus Store home page"> | **Nexus Store**<br>A storefront with a hand-written design system.<br>[Live](https://e-commerce-iti-react.vercel.app/) · [Code](https://github.com/ibmael/e-commerce-iti-react) | React, Redux Toolkit, Vite |
| <img src="public/assets/feloos.webp" width="220" alt="Feloos budget app"> | **Feloos**<br>An Android budget app that drafts expenses from bank notifications.<br>[Code](https://github.com/ibmael/feloos) | React Native, Expo, Kotlin |

The site lists 16 projects in total, including course, team and side work.

## How the site is built

- **Angular 22** with standalone components, signals and `OnPush`
- **Tailwind CSS 4** on top of semantic colour tokens, so dark mode, light mode and the accent picker share one source
- **Typed content**: projects, skills and experience live in data files, separate from the components
- **Keyboard friendly**: a command palette on <kbd>Ctrl</kbd> <kbd>K</kbd> and visible focus states
- **GSAP ScrollTrigger** moves the featured projects sideways as you scroll; it loads after the page, and `prefers-reduced-motion` turns it off

## Run it locally

```bash
git clone https://github.com/ibmael/PORTFOLIO.git
cd PORTFOLIO
npm install
npm start
```

Then open `http://localhost:4200`. Use `npm run build` for a production build and `npm test` for the Vitest suite.

## Where things are

```text
src/app
├── core/        theme, scroll position and command palette services
├── layout/      navbar and footer
├── shared/      reusable components and directives
└── features/
    └── portfolio/
        ├── components/   one folder per page section
        ├── data/         projects, skills, experience, contact links
        └── models/       types for that data
```

To add a project, add an entry to `src/app/features/portfolio/data/projects.data.ts` and its cover image to `public/assets`.

## Contact

I live in Riyadh, I am authorized to work in Saudi Arabia, and I am looking for my first frontend role.
Write to me at [ibrahimmahmoudelghandour@gmail.com](mailto:ibrahimmahmoudelghandour@gmail.com).
