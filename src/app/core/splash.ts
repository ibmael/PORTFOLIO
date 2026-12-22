/** Long enough for the splash animation in index.html to play once. */
const MIN_VISIBLE_MS = 1500;
const EXIT_MS = 600;

/**
 * Lifts the static splash screen from index.html once the app is ready.
 * index.html removes it before the first paint on repeat visits and for reduced motion.
 */
export function dismissSplash(doc: Document = document): void {
  const splash = doc.getElementById('splash');
  if (!splash) return;

  // Count from the first paint, so a slow load does not cut the animation short.
  const now = performance.now();
  const paintedAt = performance.getEntriesByName?.('first-contentful-paint')[0]?.startTime ?? now;

  setTimeout(
    () => {
      splash.classList.add('splash--out');
      setTimeout(() => splash.remove(), EXIT_MS);
    },
    Math.max(0, paintedAt + MIN_VISIBLE_MS - now),
  );
}
