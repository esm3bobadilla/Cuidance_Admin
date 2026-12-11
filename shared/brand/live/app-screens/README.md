# Cuidance App sample screens (Live > Cuidance App preview)

Sample screen images of the Cuidance app, used by the static clickable preview on
`/live/app/` (PR #33, Dec 10, 2026). Supplied by Team 03 in `Cuidance_App_Screens_PR33.zip`
and added unchanged. They are pictures only: the preview never loads, calls or links to the
live app or its backend.

| File | Screen |
| --- | --- |
| `MobileApp_Home.png` | Home (smaller than the others in the package: 294 x 646 px) |
| `MobileApp_Saved.png` | Saved |
| `MobileApp_Partners.png` | Partners |
| `MobileApp_GuidanceResult.png` | Guidance result |
| `MobileApp_Quiz.png` | Quiz |

Held back, and not added to the repo, because they show real brand names or a real
third-party address (no real brand names in the preview):

| Screen | What it shows |
| --- | --- |
| Explore (`MobileApp_Explore.png`) | Real product names in "For you" (for example "Double Wear Stay-in-Place") |
| Profile (`MobileApp_Profile.png`) | A real third-party email domain (mailinator.com) |
| Product page (Week 12 Mobile Art Library board) | A real brand and product (Clinique, Moisture Surge 100H) |

Not used: `MobileApp_Welcome.png`, `MobileApp_SignIn.png` (shows "Continue with Google"),
`MobileApp_Home_PartnerHighlights.png`, `MobileApp_Result_Explanation.png` and
`MobileApp_Result_SaveAdjustContinue.png`.

Screens, hotspots and alt text are defined in `shared/content/live-app-screens.ts`. To bring
a held screen back, add a brand-free image here, import it in
`admin-web/app/_live/AppPreview.tsx` and remove `held` from its entry.
