# HANDOFF log - FTC website (Claude + Codex)

Read the last 20 lines before working. One line per step, newest at the bottom:
`YYYY-MM-DD HH:MM · <Contributor> · <session> · <what> · <next>` - Contributor = Claude@Main, Codex@Main, Claude@Center or Codex@Center (see AGENTS.md)
`DECISION: ...` for Giovanny's choices. `NOW: <agent> · <session>` while editing, `RELEASED` when done.

2026-10-29 · Claude · claude/vibrant-ramanujan-mehetw (PR #1, merged) · Five notebook stories, robot status, season strip (EN-01..44) · -
2026-11-10 · Codex · codex/biobuzz-field-guide (PR #2, draft) · Field-guide visual redesign of all pages · Giovanny to review
2026-11-10 · Codex · codex/biobuzz-technical-refresh (PR #3, draft) · Content through EN-83 (Pollen-only qualifier) · superseded by the notebook section below (its EN-45..83 summaries were reused)
2026-11-20 13:52 · Claude · website notebook section · Cloned repo to Desktop\FTC Website - BIOBUZZ; added AGENTS.md, CLAUDE.md, HANDOFF.md · build notebook pages
2026-11-20 13:59 · Claude · website notebook section · New pages season-story.html (12 decisions), versions.html (4 eras), october-stories.html (old 5 stories moved); notebook.html = all 114 entries by subsystem (#en-NN kept); robot.html + home describe CR1 v6; 6 CAD renders added (webp, <75 KB each). Local check: 0 broken links/anchors, no sideways scroll at 375 px · push, check Pages
2026-11-20 13:59 · Claude · website notebook section · No 00 SEASON STORY.md in the notebook yet, so entries were sorted by hand (subsystem + era per entry, generator kept out of the repo) · when the notebook session writes SEASON STORY / new index, compare season-story.html with it
2026-11-20 14:00 · Claude · website notebook section · Pushed 9b9bcce; Pages built, all 6 pages live (200), 114 entries on the live notebook · Giovanny: decide on draft PRs #2/#3 (now conflict with main)
RELEASED

NOW: Codex@Main · team domains
2026-11-20 · Codex@Main · team domains · Configured FTC DNS, added Pages CNAME, canonical URLs and sitemap · verify HTTPS and Google setup
RELEASED

NOW: Codex@Main · team domains
2026-11-20 · Codex@Main · team domains · Verified FTC Search Console ownership and HTTPS certificate, enabled HTTPS and added FTC-specific GA4 page views · verify collection
RELEASED

NOW: Claude@Main · competitive redesign + sponsors
2026-11-24 08:50 · Claude@Main · competitive redesign + sponsors · Dark competition look in new assets/ftc.css + assets/ftc.js (site.css untouched, FLL-safe); new home (hero, countdown to Dec 20, subsystems, timeline, sponsor wall) and new sponsors.html (Protocase, PCBWay, goBILDA, Parker's, Atomic, LI Screen Printing; wording from content/sponsorship/sponsor-status.md); Sponsors in every nav; notebook +EN-87, EN-116..121 (121 entries); robot/versions/season-story updated for the wood v6 build (EN-119..121) and closed-loop code (EN-117). Local check: 0 broken links/anchors, no console errors, no sideways scroll at 375 px · Giovanny: review draft PR, then merge
2026-11-24 08:50 · Claude@Main · competitive redesign + sponsors · PCBWay, Parker's and Atomic show text wordmarks: their logo files are only in Gmail (PCBWay ZIP, Parker's PNG/SVG, white-on-dark only) · save them to command-center brand-assets, then swap in img/sponsors/
RELEASED
2026-11-24 09:05 · Claude@Main · competitive redesign + sponsors · Real logos for PCBWay + Parker's (from their Nov 23 emails) and Atomic (from atomicfilament.com header) replace the text wordmarks · Atomic: confirm logo permission with John
RELEASED
2026-11-24 09:15 · Claude@Main · competitive redesign + sponsors · Giovanny asked to merge: PR #4 merged (adb212e), Pages built, all 7 pages live (200), no console errors · -
2026-11-24 · Claude@Main · social links · DECISION: Giovanny - all FTC social handles are AI Future FTC; Follow the build now links @aifutureftc on Instagram, TikTok, YouTube · -

NOW: Codex@Center · summer presentation section
2026-12-06 | Codex@Center | summer presentation section | Added draft homepage gallery and three-slide presentation using physically cropped robot-only summer captures; script still requested | validate preview before publishing
2026-12-06 | Codex@Center | summer presentation section | Pulled command-center and located Claude@Main December 5 interview-prep.md; expanded to six script companion slides plus three summer photo slides, keeping unconfirmed numbers out | check final nine-slide preview
2026-12-06 | Codex@Center | summer presentation section | Verified nine slides, next/previous boundaries, 375 px layout, images and internal links; no console errors during slide navigation. Browser denied automated fullscreen; fallback shown. Source script located after pull | draft PR for review
RELEASED · Codex@Center · summer presentation section
2026-12-06 | Codex@Center | script summer revision | User requested real team pictures: presentation now opens with three real summer photographs, then continues through the six script topics (eight slides total); CAD retained for current designs | verify and update PR 5
NOW: Codex@Center · detailed photo presentation
2026-12-06 | Codex@Center | detailed photo presentation | Expanded eight slides to sixteen with six additional face-free team photos, timeline, ball-path/control/jam/feed diagrams, speaker cues and jump selector. Checked 16-slide selection, mobile 375px no overflow, image references, JS syntax and no browser errors | PR 5 updated for review
RELEASED · Codex@Center · detailed photo presentation

NOW: Codex@Center · manual timeline presentation
2026-12-06 17:10 | Codex@Center | manual timeline presentation | Indexed all 46 exported files from FTC Time line manual pick (45 videos, one photo; album UI says 47). Reviewed first/middle/late samples and extracted 16 face-free screen grabs. Expanded presentation 16 to 26 slides with dated historical evidence and current Dec 5 CR1 v6 METAL diagrams; corrected older CAD labels. Private index and originals remain outside public repo | completed local review
2026-12-06 17:10 | Codex@Center | manual timeline presentation | Verified 26 picker entries, no duplicate IDs or missing asset paths, JS syntax, zero console errors, 375 px no horizontal overflow on every slide, final next-button boundary; all new WebP dimensions <=1400 px and files <250 KB. Saved script copies match prior metal revision; unsaved browser edits not imported | push draft PR 5
RELEASED · Codex@Center · manual timeline presentation
2026-12-06 17:57 | Codex@Center | publish presentation | Giovanny explicitly requested push to main. Merged PR 5 as ce7bc1f and synchronized local main; Pages deployment started | verify deployment

NOW: Codex@Center · publish editable script
2026-12-06 18:00 | Codex@Center | publish editable script | Giovanny requested push everything. Added latest saved metal-version HTML as script.html with browser editing/save/download controls, linked from home and presentation, added sitemap entry. Clarified edits are local, removed local-machine timing command from public copy. JS syntax and diff checks pass; browser preview unavailable because Chrome debugger detached | push main and verify Pages
RELEASED · Codex@Center · publish editable script
DECISION: 2026-12-08 | Codex@Main | judges script | Giovanny approved the six-minute draft as the main script.
2026-12-08 | Codex@Main | judges script | Published the six-minute script from draft PR 6 by itself. Presentation photo changes remain on the draft branch. | Verify Pages

NOW: Claude@Main · presentation new photos
DECISION: 2026-12-08 | Claude@Main | presentation photos | Giovanny said student faces CAN be shown on the judges' presentation slides (presentation.html). The no-faces rule still applies to the other site pages unless he says otherwise.
2026-12-08 | Claude@Main | presentation new photos | Swapped in 12 photos from Drive "FTC Picture upload" (Sep 26, Oct 4, Dec 7 builds) on slides 1, 2, 10, 11, 12, 19, 21, 25, 26 as img/presentation/{september,october,december}-*.webp (<=1400 px, <250 KB). Slide 2 now shows the December robot photo instead of the concept schematic. Checked all 35 images load locally, 26 slides | Branch claude/ftc-presentation-new-photos, draft PR; Giovanny merges. Overlaps PR 6 (Codex) only on slide 4/5/7/13 sequences, which I did not touch.
RELEASED · Claude@Main · presentation new photos

NOW: Claude@Main · sync presentation to script
2026-12-08 | Claude@Main | sync presentation to script | Rebuilt presentation.html from 26 slides to 12: one slide per paragraph of the six-minute script.html (Julisa 3, Ethan 2, Anthony 4, Ariel 2, + 1 backup photo slide). Each slide has a "Talking points" cue and an animated SVG diagram (timeline, two-shooter→pollen, 15 in footprint + #8-32 bolts, chain/sprockets, intake ball path, transfer speed dip/jam, overhand vs underhand bounce-out, 55° ramp + PID recovery, field/turret/odometry, sponsor chips). New assets/deck-anim.css; play/replay + moving balls in assets/summer-presentation.js (respects reduced motion). No new facts beyond script.html. Checked desktop + 375 px, no console errors | On PR 7. Old evidence slides/images left in img/ unused. script.html still says Speaker 1/2/3.
RELEASED · Claude@Main · sync presentation to script

NOW: Claude@Main · summer footage in presentation
2026-12-08 | Claude@Main | summer footage in presentation | Searched Drive for summer 2026 FTC media. Source: G:\My Drive\05 Photos and Videos\AI Future Social Videos\1 Class Footage (upload here)\Summer footage\FTC (17 clips, Jul 8-Aug 4). Loose July clips/photos in 05 Photos and Videos root are the young-kids LEGO camp (not used). "Summer 2025 (July-August)" folder is software/CAD files, not footage. Added 2 muted looping clips (video/summer-drilling-motor-holes.mp4, video/summer-intake-rollers.mp4, <450 KB each, posters in img/presentation) on slides 4 and 5, and 6 stills (summer-*.webp) on slides 1, 3, 4, 12. Only the current slide's video plays | PR 7
RELEASED · Claude@Main · summer footage in presentation

2026-12-09 09:08 | Claude@Main | publish presentation | Giovanny approved merge. Merged PR 7 as bc395ac; verified live at aifutureftc.nyc/presentation.html (new intro text + video served). PR 6 (Codex) now conflicts on presentation.html: its sequence slides were replaced | TO Codex: close or rebase PR 6
2026-12-09 17:09 | Claude@Main | presentation.html synced to the 5-speaker judges' script (slide 3 = Aaron, transfer slide = Ethan, Ariel learning/pricing/tracking lines, talking points updated).
2026-12-10 09:59 | Claude@Main | presentation.html synced to the 5-minute judges' script (Dec 10): specs to Q&A, drivetrain slide moved to backup, jam-detection slide, Ariel slide with outreach numbers, Columbia, Glitch Prints (all [CONFIRM] in talking points).
2026-12-10 10:09 | Claude@Main | presentation.html: Columbia line + chip removed from Ariel's slide (Giovanny: that call was AI Future 1's FLL call).
2026-12-10 10:54 | Claude@Main | presentation.html synced to the 6-minute practice script: drivetrain slide back as Ethan 1/3, transfer + jam + gap fix, angle testing, camera side choice, sponsors; no handoff cues.
