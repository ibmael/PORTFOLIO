import { Injectable, signal } from '@angular/core';

const SECTION_IDS = ['home', 'projects', 'skills', 'experience', 'about', 'contact'];
/** Wait for scrolling to settle: browsers limit how often the URL may change. */
const URL_UPDATE_DELAY_MS = 120;

@Injectable({
  providedIn: 'root',
})
export class ScrollSpyService {
  readonly activeSection = signal<string>('home');

  /** The section crossing the reading line, 40% down the screen. */
  private sectionAtLine = 'home';
  private urlTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    if (typeof window !== 'undefined') {
      setTimeout(() => this.initObserver(), 500);
    }
  }

  private initObserver(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    // The margins shrink the viewport to one line, so tall and short sections are treated alike.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.sectionAtLine = entry.target.id;
        }
        this.updateActiveSection();
      },
      { rootMargin: '-40% 0px -60% 0px' },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    window.addEventListener(
      'scroll',
      () => {
        this.updateActiveSection();
        clearTimeout(this.urlTimer);
        this.urlTimer = setTimeout(() => this.syncUrl(), URL_UPDATE_DELAY_MS);
      },
      { passive: true },
    );
  }

  private updateActiveSection(): void {
    // The last section can be too short to reach the line.
    const isBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50;
    this.activeSection.set(isBottom ? 'contact' : this.sectionAtLine);
  }

  /** Keeps the address bar on the visible section without adding history entries. */
  private syncUrl(): void {
    const section = this.activeSection();
    const hash = section === 'home' ? '' : `#${section}`;
    if (window.location.hash === hash) return;

    const { pathname, search } = window.location;
    window.history.replaceState(window.history.state, '', `${pathname}${search}${hash}`);
  }
}
