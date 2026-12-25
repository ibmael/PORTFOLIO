export interface PortfolioProject {
  title: string;
  description: string;
  features: string[];
  tech: string[];
  why: string;
  /** Empty when the project has no public deployment. */
  liveUrl: string;
  /** Empty when the code is not public, e.g. a team repository. */
  githubUrl: string;
  /** Set when the mobile version lives in its own repository. */
  mobileGithubUrl?: string;
  /** Screenshot path; cards without one show a platform panel instead. */
  cover?: string;
  /** featured: shown first; course and side projects sit behind "Show more". */
  tier: 'featured' | 'course' | 'side';
}
