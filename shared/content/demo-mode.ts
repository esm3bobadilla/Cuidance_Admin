/*
 * Demo environment wording (Phase 2 PR 2; PR #32). Product Library, Email and Live run as a
 * working demo: changes stay in this browser session and nothing is sent, scheduled or published.
 * The environment is disclosed once, in the sidebar, instead of on every page.
 */

export const demoModeCopy = {
  // PR #32 (Team 03, Dec 6, 2026): one quiet note in the sidebar replaces the Demo mode banners
  label: 'Demo environment',
  // Shown next to image uploads (Product Library, Email): uploads are not kept
  imagesNote: "Uploaded images aren't kept after you leave the page.",
  reset: 'Reset demo data',
  resetDialog: {
    title: 'Reset demo data?',
    body: 'Product records, email and Live updates go back to their starting state. Nothing else changes.',
    confirm: 'Reset demo data',
    cancel: 'Keep my changes',
  },
  resetDone: 'Demo data reset.',
  resetFailed: 'This browser could not reset the demo data. Close the tab to clear it.',
  saveFailed: 'This browser could not keep the change. It will be lost when you leave the page.',
};
