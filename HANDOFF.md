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
NOW: Codex@Main · presentation photo stories
2026-12-06 | Codex@Main | presentation photo stories | Rewrote slide captions around visible actions and added three-frame stories for fabrication, drivetrain, and ball handling. Verified all 36 image placements and 26 jump options against the local deck. Original timeline clips unavailable on Main, so same-clip sequences remain open. | Draft PR
RELEASED - Codex@Main - presentation photo stories
NOW: Codex@Main - same-clip photo sequences
2026-12-07 | Codex@Main | same-clip photo sequences | Retrieved the private album, reviewed three frame candidates from each of 16 indexed videos, and selected 12 face-free stills for four sequential build and test stories. Checked image files, figure counts, alt text, captions and slide picker. | Update draft PR 6
RELEASED - Codex@Main - same-clip photo sequences
2026-12-07 | Codex@Main | judges script read-through | Applied Giovanny's edits to introduction, strategy, fasteners, prototyping limits and the first drivetrain line. Later sections remain open for the next part of the read-through. | Draft PR 6
2026-12-07 | Codex@Main | judges script read-through | Condensed the full read-through into a five-minute three-speaker draft with mechanism controls and outreach. | Draft PR 6
2026-12-07 | Codex@Main | judges script read-through | Expanded the draft to a 649-word six-minute story with three speakers. | Draft PR 6
