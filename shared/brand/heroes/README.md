# Hero banner images

Cut-paper hero images from the approved Admin Web prototype (Team 03, Nov 16, 2026),
extracted unchanged. Used by `admin-web/components/ui/HeroBanner.tsx`.

| File | Page |
| --- | --- |
| `hero-dashboard-v2.webp` | Dashboard (Dec 1, 2026), all widths |
| `hero-content-v2.webp` | Content (Dec 1, 2026) |
| `hero-dashboard-v2-paper.webp` | Not used since Dec 2, 2026. Was the Dashboard paper to the left of the artwork on wide screens. Made from `hero-dashboard-v2.webp`'s own plain left strip (240 px, full height), followed by its mirror image (480 x 666) |
| `hero-dashboard.jpg`, `hero-dashboard-wide.jpg` | Not in use since Dec 1, 2026 (earlier Dashboard banner); kept as approved assets |
| `hero-content.jpg` | Component preview (`/dev`) only since Dec 1, 2026 (earlier Content banner) |
| `hero-review.webp` | Review Tasks (Visual Package 01) |
| `hero-metrics.webp` | Metrics (Visual Package 01) |
| `hero-email.webp` | Email (Visual Package 01) |

Decorative only: always `alt=""`. Text never sits on the image without a solid backing.
Email was added with Phase 2 PR 1.

**Visual Package 01 (Team 03, Nov 26, 2026):** the Review Tasks, Metrics and Email artwork
was replaced with the package's approved `*-hero.png` files. They are 2:1 and were only
re-encoded as WebP at their full size (1774 x 887); the artwork itself is not cropped or
edited. On screen the banner is 5:2 and the artwork fills it (`object-fit: cover`), cropped
slightly below center (`packageHeroFrame` in `HeroBanner.tsx`) so every object stays in
view and the text sits on the open cream side. The previous JPGs are in Git history. Live screen images are in `../live/`.

**Dashboard and Content banners (Team 03, Dec 1, 2026):** `hero-dashboard-v2.webp` and
`hero-content-v2.webp` are the approved images, copied byte-for-byte as supplied (2000 x 666
and 2000 x 667, about 3:1; no cropping, recoloring or re-encoding). On screens 1024 px and
up both use `HeroBanner`'s `anchorArt` option: the whole image stays at its own proportions
at the bottom right, never cropped or stretched, and the text panel always ends before the
artwork's objects. Since Dec 2, 2026 the Dashboard banner uses the same full-width treatment as
Content (the artwork spans the banner, about a third of its width tall); before, it was capped
at 264 px with the paper strip `hero-dashboard-v2-paper.webp` filling the left (that file is
no longer used, and stays for reference). Phones and
tablets keep the existing layout: the whole image as a strip above the text.
