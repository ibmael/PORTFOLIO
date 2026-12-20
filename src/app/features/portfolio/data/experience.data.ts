import { ExperienceEntry } from '../models/experience.model';

export const experienceEntries: ExperienceEntry[] = [
  {
    role: 'Angular Frontend Developer Trainee',
    company: 'Elevate Tech',
    period: 'July 2026 — Present',
    responsibilities: [
      'Built CoreX, an exam platform in Angular 22 with Signals, OnPush, SSR and a reusable auth library (guards, interceptors, JWT, OTP).',
      'Built features in Rose App, a team e-commerce app in an Nx monorepo with NgRx, Arabic and English (RTL/LTR) and light and dark modes.',
      'Advanced Angular: NgRx Store and Signal Store, dynamic components, Angular libraries, micro frontends with Module Federation.',
      'Unit testing with Vitest, web performance and frontend security; team work with Git feature branches in Scrum.',
    ],
  },
  {
    role: 'Frontend & Cross-Platform Mobile App Development Trainee',
    company: 'Information Technology Institute (ITI)',
    period: 'March 2025 — August 2025',
    responsibilities: [
      'Built responsive web apps in React and Next.js, and mobile apps in React Native and Flutter.',
      'Built a full-stack task manager in Next.js with API routes, NextAuth and MongoDB.',
      'Connected apps to REST APIs with login flows and reusable UI components.',
      'Delivered team projects in Scrum sprints.',
    ],
  },
];
