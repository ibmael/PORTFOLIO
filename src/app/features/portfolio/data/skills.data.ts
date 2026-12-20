import { SkillGroup } from '../models/skill.model';

export const skillGroups: SkillGroup[] = [
  {
    category: 'Angular',
    items: ['Angular 22', 'Signals', 'RxJS', 'NgRx & Signal Store', 'Standalone components', 'Guards & interceptors', 'Reactive Forms', 'SSR', 'Nx monorepo', 'PrimeNG'],
  },
  {
    category: 'React',
    items: ['React 19', 'Next.js', 'Redux Toolkit', 'React Router', 'React Hook Form'],
  },
  {
    category: 'Mobile',
    items: ['React Native', 'Expo', 'Flutter', 'Bloc'],
  },
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
  },
  {
    category: 'UI',
    items: ['Tailwind CSS', 'Responsive design', 'RTL & LTR layouts', 'Accessibility'],
  },
  {
    category: 'Testing & tools',
    items: ['Vitest', 'Git & GitHub', 'GitHub Actions', 'Figma', 'Postman'],
  },
];
