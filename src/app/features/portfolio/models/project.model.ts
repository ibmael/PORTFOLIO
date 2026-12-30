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
  /** Where the Android app can be downloaded. */
  androidUrl?: string;
  /** Screenshot path. */
  cover: string;
  /** featured: large panels; course and side projects are listed below them. */
  tier: 'featured' | 'course' | 'side';
}
