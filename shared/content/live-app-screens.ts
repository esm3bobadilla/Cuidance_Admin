/*
 * Live > Cuidance App preview: a static, clickable simulation (PR #33, Dec 10, 2026).
 *
 * Sample screen images of the Cuidance app, shown in a phone frame (390 x 844) with
 * clickable areas ("hotspots") placed over the tab bar and a few buttons. Nothing here calls,
 * loads or links to the live app or its backend: the screens are pictures stored in this repo
 * (shared/brand/live/app-screens/, see the README there).
 *
 * Screens that show a real brand name, product name or third-party address are held back
 * (`held`): the frame shows a labeled panel instead of the image, and the image file is not
 * added to the repo. To bring one back, add a brand-free screen file, import it in
 * admin-web/app/_live/AppPreview.tsx and remove `held`.
 *
 * Hotspot boxes are percentages of the screen (left, top, width, height), so they scale with
 * the frame. Every hotspot is a real button with a visible label for screen readers and a
 * visible focus ring, and is never smaller than the 44 px touch target.
 */

export type AppTab = 'home' | 'explore' | 'saved' | 'partners' | 'profile';
export type AppScreenId = AppTab | 'result' | 'product' | 'quiz';
export type AppScreenFile = 'MobileApp_Home.png' | 'MobileApp_Saved.png' | 'MobileApp_Partners.png' | 'MobileApp_GuidanceResult.png' | 'MobileApp_Quiz.png';
export type HotspotBox = { left: number; top: number; width: number; height: number };
export type AppHotspot = { id: string; label: string; box: HotspotBox; go: AppScreenId | 'back' };

export type AppScreen = {
  id: AppScreenId;
  name: string;
  // Tab screens are reached from the tab bar; detail screens open from a link and have Back
  kind: 'tab' | 'detail';
  file?: AppScreenFile;
  alt?: string;
  // Why the screen is held back (shown in the frame); the screen has no image while held
  held?: string;
  // The screen shows the app's tab bar, so the tab hotspots sit over it
  tabBar: boolean;
  // The tab shown as active in the tab bar (detail screens keep the tab they opened from)
  activeTab?: AppTab;
  hotspots: AppHotspot[];
};

// icon: the Admin Web icon drawn on held-back panels, matching the art's tab bar as closely as the
// approved icon set allows (Explore uses the magnifier, as the set has no compass)
export const appTabs: { id: AppTab; label: string; icon: 'home' | 'search' | 'bookmark' | 'team' | 'person' }[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'explore', label: 'Explore', icon: 'search' },
  { id: 'saved', label: 'Saved', icon: 'bookmark' },
  { id: 'partners', label: 'Partners', icon: 'team' },
  { id: 'profile', label: 'Profile', icon: 'person' },
];

// The tab bar sits in the bottom 8% of every screen, in five equal slots
const TAB_BAR = { left: 2.5, top: 92, width: 95, height: 7.5 };
export const tabHotspotBox = (index: number): HotspotBox => ({
  left: TAB_BAR.left + (TAB_BAR.width / appTabs.length) * index,
  top: TAB_BAR.top,
  width: TAB_BAR.width / appTabs.length,
  height: TAB_BAR.height,
});

const realBrands = 'This sample screen shows real product and brand names, so it isn’t shown here.';

export const appScreens: AppScreen[] = [
  {
    id: 'home',
    name: 'Home',
    kind: 'tab',
    file: 'MobileApp_Home.png',
    alt: 'Cuidance App Home screen: a greeting, search, shortcuts and a Your result card with a View your result button',
    tabBar: true,
    activeTab: 'home',
    hotspots: [{ id: 'home-result', label: 'View your result', box: { left: 11, top: 67, width: 44, height: 5.5 }, go: 'result' }],
  },
  {
    id: 'explore',
    name: 'Explore',
    kind: 'tab',
    held: realBrands,
    tabBar: true,
    activeTab: 'explore',
    hotspots: [],
  },
  {
    id: 'saved',
    name: 'Saved',
    kind: 'tab',
    file: 'MobileApp_Saved.png',
    alt: 'Cuidance App Saved screen: tabs for Guidance, Products, Owned and Boards, one saved result and a New board tile',
    tabBar: true,
    activeTab: 'saved',
    hotspots: [],
  },
  {
    id: 'partners',
    name: 'Partners',
    kind: 'tab',
    file: 'MobileApp_Partners.png',
    alt: 'Cuidance App Partners screen: sample partner offers, collections and workshops, each labeled Partner content or Sponsored',
    tabBar: true,
    activeTab: 'partners',
    hotspots: [],
  },
  {
    id: 'profile',
    name: 'Profile',
    kind: 'tab',
    held: 'This sample screen shows a real third-party email address, so it isn’t shown here.',
    tabBar: true,
    activeTab: 'profile',
    hotspots: [],
  },
  {
    id: 'result',
    name: 'Guidance result',
    kind: 'detail',
    file: 'MobileApp_GuidanceResult.png',
    alt: 'Cuidance App Guidance result screen: Your guidance, Shade matching, less guesswork, with what you selected',
    tabBar: true,
    activeTab: 'home',
    hotspots: [{ id: 'result-back', label: 'Back', box: { left: 4, top: 1.5, width: 14, height: 6.5 }, go: 'back' }],
  },
  {
    id: 'product',
    name: 'Product page',
    kind: 'detail',
    held: realBrands,
    tabBar: true,
    activeTab: 'explore',
    hotspots: [],
  },
  {
    id: 'quiz',
    name: 'Quiz',
    kind: 'detail',
    file: 'MobileApp_Quiz.png',
    alt: 'Cuidance App Quiz screen: question 1 of 4, What would you like help exploring today?, with care area choices',
    tabBar: false,
    hotspots: [
      { id: 'quiz-exit', label: 'Exit preview', box: { left: 3, top: 0.5, width: 32, height: 5.5 }, go: 'back' },
      { id: 'quiz-back', label: 'Back', box: { left: 4.5, top: 93.5, width: 30, height: 6 }, go: 'back' },
    ],
  },
];

export const appScreenById = (id: AppScreenId) => appScreens.find((s) => s.id === id) ?? appScreens[0];

// Screens offered as simple links above the frame
export const appDetailLinks: AppScreenId[] = ['result', 'product', 'quiz'];

export const appPreviewCopy = {
  label: 'Preview · sample screens, not connected to the live app',
  frameLabel: (screen: string) => `Cuidance App sample screen: ${screen}`,
  linksLabel: 'Open a screen',
  tabBarLabel: 'App tabs',
  tabLabel: (tab: string) => `${tab} tab`,
  showing: (screen: string) => `Showing ${screen}`,
  // A held screen's link in the "Open a screen" row, e.g. "Product page (held back)"
  heldLink: (screen: string) => `${screen} (held back)`,
  heldTitle: (screen: string) => `${screen} screen held back`,
  heldNext: 'An updated sample screen without brand names is needed from Team 03.',
  back: 'Back',
};

// ---------- Live app view (PR #34)
// Live > Cuidance App can also show the real, public Cuidance app (the team's GitHub Pages
// build) in the same phone frame. It's a plain web page in a frame: Admin Web sends it nothing,
// and the frame can't reach Admin Web. Admin Web has no Content Security Policy today; if one is
// added, frame-src must allow exactly this address.
export const liveAppUrl = 'https://alyssaramirez601.github.io/Cuidance_Prototype/app/';

// The app is laid out for a 390 x 844 phone; the frame draws it at that size and scales it down
export const liveAppViewport = { width: 390, height: 844 };

export type AppView = 'live' | 'sample';

export const appViewCopy = {
  toggleLabel: 'App view',
  views: { live: 'Live app', sample: 'Sample screens' } satisfies Record<AppView, string>,
  liveLabel: 'Live app · this is the real Cuidance app. Signing in uses real accounts.',
  frameTitle: 'Cuidance app, live',
  openNewTab: 'Open in new tab',
  openNewTabHidden: '(opens the live Cuidance app in a new tab)',
  newTabNote: 'Sign-in may only work in the new tab.',
  // Shown in the Live app view while an update is being previewed: the live app can't show it
  updateNote: 'The update’s new headline shows in Sample screens, not in the live app.',
};
