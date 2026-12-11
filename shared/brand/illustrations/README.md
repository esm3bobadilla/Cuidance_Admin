# Cuidance illustrations

Flat 2D Cuidance illustrations supplied by Team 03 in the Phase A1 reference pack
(`Cuidance_Admin_Phase_A1_Reference_Pack.zip`, `assets/brand/`, Nov 11, 2026). Used as supplied:
not redrawn, recolored or cropped in the files (one CSS crop on screen is noted below).

| File | Used on |
| --- | --- |
| `illus-leaf-hand.png` | Accept Invitation and Account Setup steps panel (removed from the sidebar in the Phase B1 shell) |
| `illus-hands-jar.png` | Not in use since Visual Package 01 (was the Super Admin role illustration); kept as an approved asset |
| `shape-leaf.png` | Not in use since the Phase B1 Dashboard hero; kept as an approved asset |
| `illus-hand-stone.png` | Sign In and Create Account hero. On screen, a CSS crop hides a stray stroke at the top edge of the supplied file |

Rules:
- Decorative only: always `alt=""` and hidden from screen readers.
- The black hands need a light backdrop: Warm Care (`--color-surface-warm`) in light mode, or the light-green brand surface in dark mode.
- Don't create new illustration artwork here; ask Team 03 for new assets.
- Logo files stay in `../logo/` and follow that folder's README.

## Added from the approved Admin Web prototype (Nov 16, 2026)

Team 03 approved the standalone Admin Web prototype as a source of production assets.
These files were extracted from it unchanged (no redrawing, recoloring or cropping).

| File | Planned use |
| --- | --- |
| `illus-arch-drop.webp`, `illus-bowl-lid.webp`, `illus-drop-bowl.webp`, `illus-sun-bowl.webp` | Role and section illustrations (Admin role uses arch-drop) |
| `mark-sprig.webp` | Small decorative sprig mark |
| `assign-drawer.webp` | "Assign a review task" drawer |
| `empty/empty-content.webp`, `empty/empty-review-tasks.webp` | Empty states (provisional until Team 03 confirms Empty states) |
| `content-categories/cat-*.webp` | Earlier Content category tiles. `cat-product.webp` is still used by Product Library; the others are no longer used in code |
| `metrics/kpi-*.webp` | Metrics cards |
| `email/card-*.webp` | Email template cards and default email images (Phase 2 PR 1) |
| `glance/glance-*-v2.webp` | Dashboard "Today at a glance" cards (Team 03, Dec 2, 2026). Sliced from the approved sheet `dashboard-today-at-a-glance-icons.png`: each icon cut at its own edges, centred on a square transparent canvas, scaled to 288 px. Artwork and transparency unchanged, no background added |
| `glance/glance-*.svg` | Earlier Dashboard icons, no longer used (the files stay for reference). Checked: plain shapes, no scripts or links |
| `content-areas/area-*.webp` | Content "Browse by area" cards (Team 03, Dec 3, 2026): Guidance (open book), Products (jar and tube), App content (phone), Website (browser), Partner content (people). Sliced from the approved sheet `content-browse-by-area-icons.png`: each rounded illustration tile cut at its own edges, centred on a square transparent canvas, scaled to 256 px. Artwork, tiles and transparency unchanged |

Hero photographs for page banners are in `../heroes/`.

## Visual Package 01 (Team 03, Nov 26, 2026)

Approved replacements from `claude-code-visual-package-01.zip`. Re-encoded from the supplied
PNGs as WebP with transparency, scaled down for the web at their own proportions. Not
redrawn, recolored or cropped.

| File | Used on | Supplied file |
| --- | --- | --- |
| `email/card-invite.webp`, `card-welcome.webp`, `card-nudge.webp`, `card-reset.webp` | Email template cards and default email images (replace the Phase 2 versions; old ones are in Git history) | `*-email-icon.png` |
| `roles/role-super-admin.webp`, `role-admin.webp`, `role-team-member.webp` | Manage Team: Role column and the "What each role can do" card (24 px markers) | `*-role-icon.png` |
| `profile/profile-card.webp` | Profile card illustration | `profile-card-illustration.png` |

In dark mode the role markers and the Profile illustration sit on the light-green brand
surface (`--color-brand`), so the dark green hands stay visible. The earlier role
illustrations (`illus-hands-jar.png`, `illus-arch-drop.webp`) are no longer used on screen;
the files stay as approved assets. `illus-leaf-hand.png` is still used by Account Setup.

## Product type illustrations (PR #33, Dec 10, 2026)

`product-types/type-*.webp`: the 63 Cuidance app product type illustrations (bath bomb
through toner). Source: the Cuidance_Prototype `assets/` folder, ChatGPT illustrations by
Alyssa, Nov 17, as shown on the Week 12 Mobile Art Library board
(`T03_W12_Board_MobileArtLibrary_Cuidance_v01`). File names match the app's.

How these copies were made: the separate `type-*.webp` files weren't in the PR #33 package,
so each illustration was taken from the board PDF, where every image sits above its file name.
They were saved at the board's size (600 x 600 px) as WebP, not redrawn, recolored or cropped.
The board stores them as JPEG, so these are slightly softer than the app's own files.

These are copies from the T03_W12_Board_MobileArtLibrary_Cuidance_v01 PDF. The original
type-*.webp files from the Cuidance_Prototype repo will replace them later (same file names, no
code changes).

| Use | Where |
| --- | --- |
| Product Library cards, when a record has no uploaded image | `admin-web/app/_productLibrary/ProductLibrary.tsx` |
| Which record shows which file, and the alt text | `shared/content/product-type-images.ts` (the only mapping) |

Unlike the decorative illustrations above, these carry alt text that describes the product
type (for example "Illustration of a foundation bottle"), because they stand in for a product
image. They are illustrations of a product type, never product photos: product photos stay
out until Team 03 decides how to handle image rights. 21 of the 63 files are used today; the
rest are kept so new categories can be mapped without another asset request.
