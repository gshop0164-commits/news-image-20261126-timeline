[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/gshop0164-commits/news-image-20261126-timeline/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/gshop0164-commits/news-image-20261126-timeline/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

# The Day in Order — 26 November 2026

A timeline-led image summing up the world news of Thursday 26 November 2026: eight stories arranged on a single vertical timeline, from overnight to evening, plus three more in the "Also Today" strip. The date is named in the masthead and the footer.

## The eight stories, in order

1. **Overnight — Russia and Ukraine trade overnight strikes** (Ukraine): Russia fired ballistic missiles and drones at Ukraine overnight, killing at least three; Kyiv says air defences downed 87 missiles and drones. Trump urges Putin to pull back.
2. **Early morning — Diesel tanker capsizes off Ibiza** (Spain): the Maltese-flagged Med Emre capsized carrying up to 7,000 tonnes of diesel; one crew member died, 17 rescued.
3. **Morning — Houthis strike Saudi refinery** (Saudi Arabia): an attack on the Jazan refinery killed a Nepali worker and set it ablaze; the Houthis also claimed hits on Ras Tanura and Riyadh. Saudi Arabia says it destroyed 50 Houthi targets in Yemen.
4. **Midday — US unveils tariffs on 14 partners** (United States): Washington proposes new duties on China, the EU, Japan and 11 others over excess factory capacity — up to 40% on China.
5. **Midday — Spain's Hernández de Cos to lead the ECB** (Europe): eurozone leaders pick the former Bank of Spain governor to succeed Christine Lagarde in February 2027.
6. **Afternoon — Drone attack in Kuwait kills two Italians** (Kuwait): two Italian technicians working for Rheinmetall died in a drone attack on a Kuwaiti military site; Kuwait blames Iran, Tehran denies any role.
7. **Afternoon — Israeli strikes in Gaza kill Hamas officials** (Gaza): strikes killed about nine people, including a Hamas-appointed deputy minister; Gaza's health ministry says 19 Palestinians died in 48 hours as the ceasefire strains.
8. **Evening — Thanksgiving storm batters the US** (United States): storms on both coasts left more than 800,000 without power and cancelled 1,000+ flights on Thanksgiving; the 100th Macy's parade was moved to Saturday, a first for weather.

**Also today:** Ebola cases pass 12,000 in DR Congo · cheaper twice-yearly HIV prevention jab reaches Africa · EU leaders fail to agree the 2028–34 budget.

## How it is built

`render.html` draws the timeline in pure HTML/CSS (no external assets, no network) and is screenshotted at 1024×1024 with headless Chromium (`node render.mjs`, build-time helper only). `main.ts` (Node 22, stdlib only) validates the shipped `entry.png` — PNG, 1024×1024, ≤ 1 MiB — and copies it to `MAKEFUN_OUTPUT_DIR` (or `/output`). Two runs write byte-identical output.

## Entry

- Competition: [news-image-20261126](https://make.fun/bounty/news-image-20261126) — "Sum up 26 November's world news in one image"
- Image: `entry.png` (1024×1024 PNG)
- Run: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
