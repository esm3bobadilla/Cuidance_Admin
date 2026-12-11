# Cuidance App sample screens (Live > Cuidance App preview)

Sample screen images of the Cuidance app, used by the static clickable Update preview on
`/live/app/` (PR #33, Dec 10, 2026; named Update preview in PR #34, beside the Live app view). Supplied by Team 03 in `Cuidance_App_Screens_PR33.zip`
and added unchanged. They are pictures only: the preview never loads, calls or links to the
live app or its backend.

| File | Screen |
| --- | --- |
| `MobileApp_Home.png` | Home (smaller than the others in the package: 294 x 646 px) |
| `MobileApp_Saved.png` | Saved |
| `MobileApp_Partners.png` | Partners |
| `MobileApp_GuidanceResult.png` | Guidance result |

Held back, and not added to the repo, because they show real brand names or a real
third-party address (no real brand names in the preview):

| Screen | What it shows |
| --- | --- |
| Explore (`MobileApp_Explore.png`) | Real product names in "For you" (for example "Double Wear Stay-in-Place") |
| Profile (`MobileApp_Profile.png`) | A real third-party email domain (mailinator.com) |

PR #34 removed the "Open a screen" link row, so the Quiz screen (`MobileApp_Quiz.png`) and the
held-back Product page had no way in and were removed. Guidance result still opens from "View
your result" on Home. The Live app view shows the real quiz. The Quiz image is in the git history
if it's needed again.

Not used: `MobileApp_Welcome.png`, `MobileApp_SignIn.png` (shows "Continue with Google"),
`MobileApp_Home_PartnerHighlights.png`, `MobileApp_Result_Explanation.png` and
`MobileApp_Result_SaveAdjustContinue.png`.

Screens, hotspots and alt text are defined in `shared/content/live-app-screens.ts`. To bring
a held screen back, add a brand-free image here, import it in
`admin-web/app/_live/AppPreview.tsx` and remove `held` from its entry.
