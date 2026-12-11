# Brand Website preview (Live > Brand Website)

_Nov 29, 2026. Branch `claude/clever-goldberg-vgmhex`, on top of the pending Visual Package 01 work. Admin Web only: the Live App preview, email, invitations, Supabase, authentication and the other Admin screens are unchanged. The separate `Cuidance_Prototype` repository was not used._

## Source

The only source is the Team 03 file **"Cuidance Brand Website Prototype (Standalone)(3).html"**.
- sha256 `3ca82c996feadb3e8eb2cc7f9bb494f5773ccb74a8106ae80454f00fd6e017a4`
- 7.5 MB.

It's fully self-contained:
- the website and its 46 embedded images (WebP), including the three real app screens on the Download App page (314 x 680 each);
- the embedded fonts (Newsreader, Archivo, IBM Plex Mono);
- a bundled React build and the design tool's runtime.

It makes no outside requests. The only outside links are the App Store and Google Play buttons. Since PR #34 they open the live Cuidance web app (`https://alyssaramirez601.github.io/Cuidance_Prototype/app/`) in a new tab.

## How it's built

`admin-web/public/brand-website/cuidance-brand-website.html` is made by `derive_brand_website.py`:

```
python3 -I docs/Phase-3/brand-website/derive_brand_website.py SOURCE.html admin-web/public/brand-website/cuidance-brand-website.html
```

It needs `retouched/` beside it.

The script:
1. **Checks the source.** It refuses any file except the approved prototype (it checks the sha256).
2. **Keeps the source unchanged up to the prototype's outer page body**: 7,459,250 of 7,471,723 characters. That covers the fonts, the website component with every image and app screen, React and the runtime. The page title also changes to "Cuidance Brand Website (preview)".
3. **Replaces only the prototype viewer.** The viewer is the dark review toolbar (Back, Restart, Hide spot, the PROTOTYPE label, Desktop / Tablet / Mobile) and its frame. The replacement is a small host that shows the website directly, starting at the website header.
   - The device layout comes from the page address (`?vp=desktop`, `tablet` or `mobile`), set by the Admin preview controls.
   - Navigation logic is the prototype's own. Its "not included in this prototype" note for Privacy, Terms and Accessibility reads "is not part of this preview".

4. **Swaps in two retouched app screens.** It replaces two embedded app-screen images with the cleaned copies in `retouched/` (see "App screen retouch"). Each original is matched by its sha256, so no other image is touched. The other 47 embedded image references are unchanged.

5. **Points the store buttons to the live app (PR #34).** The three App Store and three Google Play buttons (the Home page Download App band, the Download App page, and its "Get the Cuidance app today." band) open the live Cuidance web app in a new tab, with `rel="noopener noreferrer"`. Their screen reader label is "Open the Cuidance web app (opens in a new tab)"; the visible text ("App Store", "Google Play") is unchanged.

Apart from those two screen images and the store links, the website's design, copy, images and phone compositions are not edited.

## App screen retouch (Nov 29, 2026, approved by Team 03)

Two of the three Download App phone screens had screen-recording leftovers. There are no clean copies of these screens:
- not in the repository (its only app screen is the Live > Cuidance App welcome screen);
- not in the approved source files (the Admin Web prototype holds the same welcome screen; the design system board and Visual Package 01 hold no app screens).

So only the marks were removed. Layouts, content, colors, sizes (314 x 680) and the phone composition are unchanged.

| Screen | Removed | How |
| --- | --- | --- |
| Products (right phone), `retouched/app-screen-products.webp` | The magenta click marker and the hand cursor over the "Makeup palettes" chip | Covered pixels rebuilt from the same screen: chip borders copied from a clean column of the same chip; the "Lips" chip corner mirrored from its other corner; the background from the same row. The four hidden letters ("up p") were redrawn in the label's own font (Archivo 500, matched to the visible letters at 11.5 px). The label is "Makeup palettes", as in the Admin category list (`shared/content/product-categories.ts`) |
| Home, "For you" (left phone), `retouched/app-screen-home.webp` | The mouse arrow near "See all" | Covered pixels copied from 14 px to the left in the same rows (plain background and the card's straight top edge) |

Before and after (4x): `evidence/app-screen-retouch.png`. The Download App page inside Admin: `evidence/download-app-in-admin.png`.

## In Admin Web

- **Live > Brand Website (`/live/website/`):**
  - The Current preview card shows the site in a frame at full width (the Brand Website page is one column; the Cuidance App page layout is unchanged).
  - **Open full-size preview** shows it larger, with the existing Admin **Desktop / Tablet / Mobile** controls. They switch the site to its real tablet and mobile layouts.
  - **Open the Brand Website preview** opens the page in a new tab.
- **Website pages reachable inside the frame:**
  - Home, About Cuidance, Explore (Products, Ingredients, Education);
  - Product, Ingredient and Topic detail pages;
  - News & Articles and the Article page;
  - What's new, Download App.
- **Updated labels:**
  - The page description says the preview can be clicked through.
  - The Current preview "Pages" line lists the site's pages.
  - The full-size note explains using the site's own menu.
  - The Cuidance App wording is unchanged.
- **Previewing an update** from the history shows the existing "Previewing … Not live." line; the website itself doesn't change. There's no headline overlay in this preview.
- **Isolation:** the frame is `sandbox="allow-scripts"`. The site's scripts run in an isolated origin and can't read Admin Web, its session or its storage.

## For Team 03 to approve

CLAUDE.md says prototype and wireframe HTML is reference only and new dependencies need team approval. This preview runs the prototype's bundled React and design-tool runtime, as a static page inside a sandboxed frame. Team 03 chose this approach on Nov 29, 2026 (option A, "self-contained preview"). Please confirm the exception in the pull request.

## Limitations

- **App Store and Google Play buttons** open the live Cuidance web app in a new tab (PR #34). Their visible text still reads "App Store" and "Google Play"; screen readers hear "Open the Cuidance web app (opens in a new tab)".
- **Privacy, Terms and Accessibility pages** aren't in the prototype; the site shows a short note instead.
- **Contact form:** nothing is sent.
- **The Download App right-hand phone** (the Products screen) is mostly empty ("No products in this category yet."), as in the actual screen. Only its recording marks were removed.
- **Website type:** the site uses IBM Plex Mono for its small labels, as in the approved prototype. Admin Web itself still doesn't use it.
- **Copy:** the website copy is Team 03's and wasn't edited or reviewed against the Admin copy rules. It has one em dash, in the contact form's "Thanks—we’ll be in touch." message. The viewer's screen names, which had more, are gone.
- **Size:** the page is 7.5 MB, loaded only when Live > Brand Website is opened. The full-size dialog loads it again for each device choice.
- **Editing:** Admin edits don't flow into the website. It's a static preview of the supplied prototype.
