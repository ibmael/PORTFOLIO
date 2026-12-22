import { dismissSplash } from './splash';

describe('dismissSplash', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    document.getElementById('splash')?.remove();
  });

  it('plays the exit animation, then removes the splash', () => {
    const splash = document.createElement('div');
    splash.id = 'splash';
    document.body.append(splash);

    dismissSplash();
    vi.advanceTimersByTime(1500);
    expect(splash.classList.contains('splash--out')).toBe(true);
    vi.advanceTimersByTime(600);
    expect(document.getElementById('splash')).toBeNull();
  });

  it('does nothing when the splash was already skipped', () => {
    expect(() => dismissSplash()).not.toThrow();
  });
});
