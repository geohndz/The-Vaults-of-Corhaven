# Case study — visual archive

Screenshots captured during development sessions. Each entry ties to a **user request or ship moment** so the portfolio story stays traceable.

**Folder:** `docs/case-study/screenshots/`  
**Naming:** `YYYY-MM-DD-##-short-description-{desktop|mobile}.png`  
**After capture:** run `./scripts/sync-case-study-screenshots.sh` (browser saves to Cursor temp first).

---

## Session: 2026-10-27 — Case study bootstrap

**Trigger:** Document project history; add executive summary; establish screenshot workflow for future requests.

**Environment:** Local static server (`python3 -m http.server 8765`). Online kingdom-pick / host-room screens need deployed WS backend—captured join flow only.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-10-27-01-title-screen-desktop.png](./screenshots/2026-10-27-01-title-screen-desktop.png) | Title page | Primary CTA hierarchy: Create → Join → Local → Chronicle |
| 02 | [2026-10-27-02-title-screen-mobile.png](./screenshots/2026-10-27-02-title-screen-mobile.png) | Title (390×844) | Re-capture after viewport + reload if layout splits incorrectly |
| 03 | [2026-10-27-03-local-setup-desktop.png](./screenshots/2026-10-27-03-local-setup-desktop.png) | Local setup modal | Player count, Human/Computer toggles, board visible behind scrim |
| 04 | [2026-10-27-04-in-game-hud-desktop.png](./screenshots/2026-10-27-04-in-game-hud-desktop.png) | In-match HUD | Top “me” card (Solmere), bottom-left roster, castle marker, order-roll dice |
| 05 | [2026-10-27-05-style-guide-assembled-screens-full.png](./screenshots/2026-10-27-05-style-guide-assembled-screens-full.png) | Interface inventory | Assembled screens + nav (process artifact) |
| 06 | [2026-10-27-06-online-join-room-desktop.png](./screenshots/2026-10-27-06-online-join-room-desktop.png) | Join room | Five-cell room code field; Continue / Back |
| 07 | [2026-10-27-07-chronicle-modal-desktop.png](./screenshots/2026-10-27-07-chronicle-modal-desktop.png) | Chronicle modal | Narrative content design; explicit close |

## Session: 2026-10-27 (evening) — Motion-sickness fix from mobile user testing

**Trigger:** Phone testers reported motion sickness: the roll button and dice appearing under the bottom UI shoved the roster/menu up and down every turn, and the board re-zoomed each time the turn came back. Fix: the bottom stack keeps one footprint on phones (hidden controls reserve their slot), HUD reflow is decoupled from the camera (re-frame only on rotation or game start/end), the player's pinch zoom is kept, and the menu moved to the top-right. Also reworded the order roll to name both dice ("rolled 5 and 6, 11 in all").

**Environment:** Local static server, 390×844 emulation (touch). Compare 02 and 03: board, roster and menu sit at identical pixels whether or not it is your turn.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 02 | [2026-10-27-02-mobile-your-turn-stable-hud-mobile.png](./screenshots/2026-10-27-02-mobile-your-turn-stable-hud-mobile.png) | In-match, your turn (390×844) | Roll button in its fixed slot; empty dice row reserved above it; menu now top-right |
| 03 | [2026-10-27-03-mobile-waiting-stable-hud-mobile.png](./screenshots/2026-10-27-03-mobile-waiting-stable-hud-mobile.png) | In-match, waiting (390×844) | Same frame as 02 with the button gone: no HUD or camera movement on turn change |
| 04 | [2026-10-27-04-mobile-menu-top-right-mobile.png](./screenshots/2026-10-27-04-mobile-menu-top-right-mobile.png) | Menu open (390×844) | Opens downward from the top-right button, above the turn card; bottom band is roster + roll stack only |

## Session: 2026-10-27 (night) — The March on the board

**Trigger:** The wheel named the event before it stopped, the mist hid troops and dice when the camera pulled back, and the flood and ash were flat sheets. The road now uses a moving water and lava surface, the result waits until the wheel stops, and the mist no longer swallows what you are allowed to see.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 11 | [2026-10-27-11-flood-sheet-desktop.png](./screenshots/2026-10-27-11-flood-sheet-desktop.png) | The Great Flood | Reflective water on the King's Road; tile numbers and the castle arrow stay readable |
| 12 | [2026-10-27-12-ash-shader-desktop.png](./screenshots/2026-10-27-12-ash-shader-desktop.png) | Ashen Skies | Cracked lava on the road and a pool in the ruins; Emberhold shows +2 |

## Session: 2026-10-28 — The siege performances

**Trigger:** The per-tile sheets were replaced with the Ludo Under Siege performances. Each event is one thing across the whole board. The four castle yards stay clear.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 13 | [2026-10-28-13-flood-tsunami-desktop.png](./screenshots/2026-10-28-13-flood-tsunami-desktop.png) | The Great Flood | One wave across the road and the ruins; the castle yards stay dry |
| 14 | [2026-10-28-14-ash-volcano-desktop.png](./screenshots/2026-10-28-14-ash-volcano-desktop.png) | Ashen Skies | The cone rises in the ruined centre and one lava sheet spreads around the yards |
| 17 | [2026-10-28-17-sun-lances-desktop.png](./screenshots/2026-10-28-17-sun-lances-desktop.png) | The Sun's Ascendance | Three lances sweep the road and burn a trail into the board, not the castle yards |

## Session: 2026-10-28 — March polish

**Trigger:** Local play showed a duplicated kingdom, and the siege look needed the flood, lava, vines, sun, and shifting ways tightened. The wheel now lands and gets out of the way.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 18 | [2026-10-28-18-ash-lava-desktop.png](./screenshots/2026-10-28-18-ash-lava-desktop.png) | Ashen Skies | Lava reads as a molten pool, with broad heat instead of combed streaks |
| 19 | [2026-10-28-19-flood-castle-desktop.png](./screenshots/2026-10-28-19-flood-castle-desktop.png) | The Great Flood | Shallower water covers the road up to the walls; the courtyard stays dry |
| 21 | [2026-10-28-21-shifting-portals-desktop.png](./screenshots/2026-10-28-21-shifting-portals-desktop.png) | The Shifting Ways | A glowing portal stands on each of the four stones, with no line between them |
| 25 | [2026-10-28-25-plus-two-badge-desktop.png](./screenshots/2026-10-28-25-plus-two-badge-desktop.png) | Roster | Solmere's avatar carries a +2 while the Sun blesses that kingdom |

## Session: 2026-10-28 — Sun, fog, and the cone

**Trigger:** The sun snapped from bright to dark at the end of the intro, the mist was too heavy for the frame rate, and the ruins stuck out of the volcano.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 26 | [2026-10-28-26-sun-dim-scorch-desktop.png](./screenshots/2026-10-28-26-sun-dim-scorch-desktop.png) | The Sun's Ascendance | The room eases from bright to dark through the intro. The lances stay thick and leave a hot trail |
| 27 | [2026-10-28-27-ash-volcano-dice-desktop.png](./screenshots/2026-10-28-27-ash-volcano-dice-desktop.png) | Ashen Skies | The ruins sit down inside the cone, and a die rests on the lava beside it |
| 28 | [2026-10-28-28-mist-fog-desktop.png](./screenshots/2026-10-28-28-mist-fog-desktop.png) | The Veil of Mists | The bank still rolls across the road, drawn with a lighter fog so the board stays readable |

## Session: 2026-10-28 — Water through the yards

**Trigger:** The castle yards no longer need to stay dry, and the flood should keep its old surface while sitting lower.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 29 | [2026-10-28-29-flood-yards-desktop.png](./screenshots/2026-10-28-29-flood-yards-desktop.png) | The Great Flood | The water runs through the four yards. The sheet stays shallow, and the road still reads through it |

## Session: 2026-10-28 — Title, settings, and the lore

**Trigger:** The title needed a way into the lore, the theme and the effects needed their own levels, and the roll control should be the dice themselves.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 31 | [2026-10-28-31-title-gear-about-desktop.png](./screenshots/2026-10-28-31-title-gear-about-desktop.png) | Title | Gear at the top left. The chronicle button is now About the Vaults of Corhaven |
| 32 | [2026-10-28-32-settings-desktop.png](./screenshots/2026-10-28-32-settings-desktop.png) | Settings | Theme and effects each have a level and a checkbox. Unchecking one silences it and disables its slider |
| 33 | [2026-10-28-33-about-kings-desktop.png](./screenshots/2026-10-28-33-about-kings-desktop.png) | About | One page for the chronicle, the kingdoms, the March, the kings, and the world events |

## Session: 2026-10-28 — The names of the March

**Trigger:** The world events needed names with the weight of the chronicle.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 35 | [2026-10-28-35-world-event-names-desktop.png](./screenshots/2026-10-28-35-world-event-names-desktop.png) | World events | The Drowning Tide, the Heartfire Rising, the Wild Awakening, the Searing Seal, the Veil of Mist, and the Stones of the Pact |

## Session: 2026-10-28 — Dice on the right

**Trigger:** On a phone the dice sat under the roster, and each seat kept its troop count on the same line as the kingdom.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 36 | [2026-10-28-36-dice-right-roster-mobile.png](./screenshots/2026-10-28-36-dice-right-roster-mobile.png) | Phone HUD | Dice sit bottom right. The roster sits at the bottom left, with the troop count under the kingdom |

## Session: 2026-10-28 — Tap to roll

**Trigger:** The roll control was a gold dot. It should be the same die you tap to choose a march, with a small arrow that says to tap.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 37 | [2026-10-28-37-roll-dice-arrow-mobile.png](./screenshots/2026-10-28-37-roll-dice-arrow-mobile.png) | Phone HUD | The roll dice use the same bone face and red pips as a chosen march. A small arrow bobs above them |

## Session: 2026-10-28 — Order total, march numbers

**Trigger:** The order roll should show one total between the two dice. A march should keep each die's own number.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 38 | [2026-10-28-38-order-total-mobile.png](./screenshots/2026-10-28-38-order-total-mobile.png) | Order roll | A 1 and a 6 with 7 between them. The seat keeps the total |
| 39 | [2026-10-28-39-split-dice-mobile.png](./screenshots/2026-10-28-39-split-dice-mobile.png) | Choosing a march | Each die keeps its own number, 3 and 6, with no total between them |

## Session: 2026-10-28 — One roll, one announcement

**Trigger:** The two dice should be one button. Your roll is a banner. Everyone else's roll sits beside the name.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 40 | [2026-10-28-40-roll-pair-mobile.png](./screenshots/2026-10-28-40-roll-pair-mobile.png) | Roll button | Both dice are one button. The arrow bobs above the pair |
| 41 | [2026-10-28-41-roll-banner-mobile.png](./screenshots/2026-10-28-41-roll-banner-mobile.png) | Your roll | A banner names the two dice, 6 and 5, and the total, 11 in all |
| 42 | [2026-10-28-42-roll-beside-name-mobile.png](./screenshots/2026-10-28-42-roll-beside-name-mobile.png) | Other players | Thornwald 9 and Solmere 5 sit beside the name. No banner |

## Session: 2026-10-28 — Order total on the banner

**Trigger:** Only an order roll is announced. The total is large, and the two dice sit small beneath it.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 43 | [2026-10-28-43-order-total-banner-mobile.png](./screenshots/2026-10-28-43-order-total-banner-mobile.png) | Order roll | A large 6, with 5 and 1 beneath it |
| 44 | [2026-10-28-44-turn-order-places-desktop.png](./screenshots/2026-10-28-44-turn-order-places-desktop.png) | Turn order | Each seat keeps 1st through 4th for the opening round |

## Session: 2026-10-28 — Leave the last local human

**Trigger:** Leaving a local match as the only person still playing sent the computers on without you. Leave now ends that match. If another person is still at the table, only your kingdom drops out.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 45 | [2026-10-28-45-leave-only-human-desktop.png](./screenshots/2026-10-28-45-leave-only-human-desktop.png) | Leave match | Copy names that you are the only one left, and that leaving ends the match |

## Session: 2026-11-02 — Quiet gate and connection banner

**Trigger:** A live match lost the socket. Troops jumped, including ones already in the vault, the dice would not roll, and phones ran hot. The theme also started at a different point on each device, and a dropped connection was only a line of hint text.

**Environment:** Local static server. The gate and the banner were opened over a local match. Online create-room still needs the deployed socket.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-11-02-01-march-forming-desktop.png](./screenshots/2026-11-02-01-march-forming-desktop.png) | Match gate | Silence while the road opens. The gold rule fills to the shared start, then the theme fades in together |
| 02 | [2026-11-02-02-connection-banner-desktop.png](./screenshots/2026-11-02-02-connection-banner-desktop.png) | Connection banner, first pass | Full-width bar. Replaced the same day by the centered banner |
| 03 | [2026-11-02-03-connection-banner-desktop.png](./screenshots/2026-11-02-03-connection-banner-desktop.png) | Connection lost | Same banner as Your turn: gold rules, pulsing wifi, tracked title. Stays for the whole interruption and leaves the gear and menu where they are |
| 04 | [2026-11-02-04-marker-lab-thorns-desktop.png](./screenshots/2026-11-02-04-marker-lab-thorns-desktop.png) | Marker lab | Five landing marks under the Wild Awakening, with the vines wrapped on the towers. The ring is the mark still used in a match |
| 05 | [2026-11-02-05-roulette-desktop.png](./screenshots/2026-11-02-05-roulette-desktop.png) | The March wheel | The wheel sits on the board by itself. The leather card is gone |
| 06 | [2026-11-02-06-ring-post-desktop.png](./screenshots/2026-11-02-06-ring-post-desktop.png) | Marker lab, ring post | First pass: a solid gold post and sphere over the ring. The post bobs |
| 07 | [2026-11-02-07-ring-post-beam-desktop.png](./screenshots/2026-11-02-07-ring-post-beam-desktop.png) | Marker lab, ring post | The post and sphere use the beam's gold light, so they read through the thorns. The ring stays on the tile |
| 08 | [2026-11-02-08-ring-post-cylinder-desktop.png](./screenshots/2026-11-02-08-ring-post-cylinder-desktop.png) | Marker lab, ring post | The stem is a straight cylinder of the same light. It runs down through the board, so the end stays buried while the post bobs |
| 09 | [2026-11-02-09-ring-post-water-desktop.png](./screenshots/2026-11-02-09-ring-post-water-desktop.png) | Marker lab, ring post in the tide | The post and ring stay visible through the Drowning Tide. The stem still ends at the board |

## Session: 2026-11-02 (afternoon) — Title screen as banners

**Trigger:** Restyle the homepage. Drop the lead sentence, center the title, and make the actions look like the connection banner.

**Environment:** Local static server. Dialog buttons (Play local, Join a room) stay the gold fill and outline. Only the title screen changed.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 10 | [2026-11-02-10-title-banners-desktop.png](./screenshots/2026-11-02-10-title-banners-desktop.png) | Title page | Centered title. Fading bands, tracked capitals. Gold hairlines appear only on the banner under the pointer |
| 11 | [2026-11-02-11-title-banners-mobile.png](./screenshots/2026-11-02-11-title-banners-mobile.png) | Title page (390×844) | Same stack at rest, lines hidden. The long About label stays on one line |

## Session: 2026-11-02 (afternoon) — Slate and steel

**Trigger:** Shift the interface from leather and brass to gray and slate. Kingdom colors and the wooden board stay.

**Environment:** Local static server.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 12 | [2026-11-02-12-title-slate-desktop.png](./screenshots/2026-11-02-12-title-slate-desktop.png) | Title page | Slate field, steel type, the same fading bands |
| 13 | [2026-11-02-13-local-setup-slate-desktop.png](./screenshots/2026-11-02-13-local-setup-slate-desktop.png) | Play local | Steel panel and button. The four kingdom crests stay red, green, gold, and blue |

## Session: 2026-11-02 (afternoon) — One room screen

**Trigger:** Fold the room-code step and the kingdom step into a single lobby. The code, the name, the people, and the actions share a sidebar. The four banners fill the rest.

**Environment:** Local static server. The room is a preview of the lobby renderer (code 7GH3C), because this machine has no socket.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 14 | [2026-11-02-14-combined-lobby-desktop.png](./screenshots/2026-11-02-14-combined-lobby-desktop.png) | Room lobby | Sidebar about 40%, banners about 60%. Code, name, seats as people arrive, Start and Leave pinned to the bottom. Thornwald stays lit under Mara |
| 15 | [2026-11-02-15-combined-lobby-mobile.png](./screenshots/2026-11-02-15-combined-lobby-mobile.png) | Room lobby (390×844) | The column stacks and the sheet scrolls. This frame is the kingdoms, then Start and Leave |
| 16 | [2026-11-02-16-lobby-full-overlay-desktop.png](./screenshots/2026-11-02-16-lobby-full-overlay-desktop.png) | Room lobby | The card is gone. The slate overlay covers the window, and the same 40/60 layout sits on it |
| 17 | [2026-11-02-17-lobby-full-overlay-mobile.png](./screenshots/2026-11-02-17-lobby-full-overlay-mobile.png) | Room lobby (390×844) | Full-window stack. The sheet scrolls on to the rest of the banners and the buttons |
| 18 | [2026-11-02-18-lobby-black-overlay-desktop.png](./screenshots/2026-11-02-18-lobby-black-overlay-desktop.png) | Room lobby | The slate fill is gone. The black dim covers the board, and the room info sits on top |
| 19 | [2026-11-02-19-lobby-separator-desktop.png](./screenshots/2026-11-02-19-lobby-separator-desktop.png) | Room lobby | A hairline runs the full height between the sidebar and the banners |
| 20 | [2026-11-02-20-lobby-taller-banners-desktop.png](./screenshots/2026-11-02-20-lobby-taller-banners-desktop.png) | Kingdom banners | The arches run longer. The scenes fill the glass and the moon stays round |
| 21 | [2026-11-02-21-lobby-banner-buttons-desktop.png](./screenshots/2026-11-02-21-lobby-banner-buttons-desktop.png) | Room lobby actions | Start and Leave use the title banners: fading band, tracked capitals, hairlines only on hover |

## Session: 2026-11-02 (afternoon) — Play local on the black overlay

**Trigger:** Play local uses the same full-window treatment as the room lobby.

**Environment:** Local static server.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 22 | [2026-11-02-22-local-setup-overlay-desktop.png](./screenshots/2026-11-02-22-local-setup-overlay-desktop.png) | Play local | The card is gone. A black dim covers the board. Player count sits on the left, the kingdoms on the right, and Begin and Back are title banners |
| 23 | [2026-11-02-23-local-setup-overlay-mobile.png](./screenshots/2026-11-02-23-local-setup-overlay-mobile.png) | Play local (390×844) | The column stacks. A hairline sits above the kingdoms, and the buttons stay at the bottom |

## Session: 2026-11-03 — Join a room on the black overlay

**Trigger:** Join a room was the last screen still sitting in a card.

**Environment:** Local static server. The socket is not running here, so the shot is the code step before a room answers.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 24 | [2026-11-03-01-join-room-overlay-desktop.png](./screenshots/2026-11-03-01-join-room-overlay-desktop.png) | Join a room | The card is gone. The black dim covers the board. The code sits on the right, and Continue and Back are title banners |
| 25 | [2026-11-03-02-join-room-overlay-mobile.png](./screenshots/2026-11-03-02-join-room-overlay-mobile.png) | Join a room (390×844) | The column stacks. A hairline sits above the code, and Continue and Back stay at the bottom |

## Session: 2026-11-03 — Join lists open rooms

**Trigger:** Make Join a room match Create a room: code in the sidebar, open rooms with free seats in the main column.

**Environment:** `node scripts/local.js` (WebSocket). A second client held lobby `79UGM` so the list had a row.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 26 | [2026-11-03-03-join-open-rooms-desktop.png](./screenshots/2026-11-03-03-join-open-rooms-desktop.png) | Join a room | Code field on the left with Continue / Back. Open rooms on the right: code, crests, seats left |
| 27 | [2026-11-03-04-join-open-rooms-mobile.png](./screenshots/2026-11-03-04-join-open-rooms-mobile.png) | Join a room (390×844) | Code, then a hairline, then the open-room row, then Continue and Back |

## Session: 2026-11-03 — Stones of the Pact in purple

**Trigger:** The shifting stones were cyan on the road and gold on the wheel, next to Solmere. Both are purple now.

**Environment:** Local `node scripts/local.js`. Wheel shown on the board. Portals from the marker lab with the chrome hidden.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 28 | [2026-11-03-05-stones-pact-wheel-desktop.png](./screenshots/2026-11-03-05-stones-pact-wheel-desktop.png) | The March wheel | The sixth slice is purple, beside mist grey, not Solmere gold |
| 29 | [2026-11-03-06-stones-pact-portals-desktop.png](./screenshots/2026-11-03-06-stones-pact-portals-desktop.png) | Stones of the Pact | Four purple portals on 14, 31, 48 and 65 |

## Session: 2026-11-03 — First live user test (no new screens)

**Trigger:** First full-match table with people who were not the designer. Build **V1.1.6**. Notes and reflections live in the [development log, Phase 3](../case-study-development-log.md#phase-3--first-live-user-test-3-nov-2026). No screens captured during the session.

## Session: 2026-11-03 — Playtest follow-up (V1.2.0)

**Trigger:** First live table: banners too fast, opening rounds confusing, order roll looked idle, pieces lost in the siege, CPU stacked barricades. **V1.2.0** holds banners longer, announces order to every seat, leaves a side hint after the beat, marks your troops on your turn, races the computer instead of locking squares, and adds Tutorial under Play local.

**Environment:** Local `node scripts/local.js`. Title, then Tutorial.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 30 | [2026-11-03-07-learn-the-march-title-desktop.png](./screenshots/2026-11-03-07-learn-the-march-title-desktop.png) | Title | First label: Learn the march, under Play local. **V1.2.0** |
| 31 | [2026-11-03-08-learn-march-order-desktop.png](./screenshots/2026-11-03-08-learn-march-order-desktop.png) | Tutorial, 1 of 11 | Board stays in view. Rolling for order is a banner for the whole table, with a side chip to read again |
| 32 | [2026-11-03-09-hint-sheet-barricade-desktop.png](./screenshots/2026-11-03-09-hint-sheet-barricade-desktop.png) | Barricade hint | Two Emberhold troops lock a square. The chip slides open so you can read who it hits |
| 33 | [2026-11-03-10-tutorial-title-desktop.png](./screenshots/2026-11-03-10-tutorial-title-desktop.png) | Title | The action is Tutorial. **V1.2.1** |

## Session: 2026-11-03 — Tutorial polish (V1.2.2)

**Trigger:** Dice hidden in the lesson HUD; barricade spawned stacked; strike and vault skipped the +20 walk; Victory duplicated Back to title; the side chip peeked when closed and played the start-game sting.

**Environment:** Local `node scripts/local.js`. Tutorial from title.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 34 | [2026-11-03-11-tutorial-leave-keep-dice-desktop.png](./screenshots/2026-11-03-11-tutorial-leave-keep-dice-desktop.png) | Leaving the keep | Roll pair on the board. The lesson roll always lands 6 and 1. Next / Back / Show again |
| 35 | [2026-11-03-12-tutorial-hint-closed-desktop.png](./screenshots/2026-11-03-12-tutorial-hint-closed-desktop.png) | Barricade hint, closed | Chip sits on the edge. The sheet is fully off-screen |
| 36 | [2026-11-03-13-tutorial-march-toggles-desktop.png](./screenshots/2026-11-03-13-tutorial-march-toggles-desktop.png) | The March | Tide, Heartfire, Wild, Seal, Mist, Stones. Mist is on |
| 37 | [2026-11-03-14-tutorial-victory-desktop.png](./screenshots/2026-11-03-14-tutorial-victory-desktop.png) | Victory | Four Emberhold troops in the vault. One Back to title. **V1.2.2** |

## Session: 2026-11-03 — Second playtest pass (V1.4.0)

**Trigger:** Four-player table: dyslexia spacing, skip the order demo, rename The March, lava hiding tiles, order banner repeating, missing marker sphere, shrine with no burst, hour-long leftover local matches, disconnects.

**Environment:** Local `node scripts/local.js`. Tutorial from title.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 38 | [2026-11-03-15-tutorial-order-letter-spacing-desktop.png](./screenshots/2026-11-03-15-tutorial-order-letter-spacing-desktop.png) | Who rides first | Wider letter-spacing on the lesson body. Next stays on during the order rolls |
| 39 | [2026-11-03-16-tutorial-shrine-burst-desktop.png](./screenshots/2026-11-03-16-tutorial-shrine-burst-desktop.png) | Shrines | Grey star tiles. White burst on land (same family as barricade sparks) |
| 40 | [2026-11-03-17-tutorial-world-events-desktop.png](./screenshots/2026-11-03-17-tutorial-world-events-desktop.png) | World events | Title renamed from The March. Tide / Heartfire / Wild / Seal / Mist / Stones cycle, Next stays on. **V1.4.0** |

## Session: 2026-11-03 — User test round 3 (no new screens)

**Trigger:** One other person, 1v1, on **V1.4.0**. Laptop and a Quest. The VR button never appeared, so the headset seat was the Quest browser. Notes live in the [development log, Phase 4](../case-study-development-log.md#phase-4--user-test-round-3-3-nov-2026). No screens captured during the session.

What failed in play: the tutorial dice beat reads as moving pieces, the banner overlaps the troops, the connection dropped three times, online dot markers are still missing, the dice miss the volcano, and the trigger both clicks and orbits. Comments, left as comments: mist created uncertainty and the other events felt cosmetic; sun beams were the least preferred. They also suggested slower world-event triggers (mid-board, every other round, a shrine, a double 6).

## Session: 2026-11-03 — Play in the room (V1.4.1)

**Trigger:** Round 3, on a Quest. The VR control never appeared, so they played the flat page in the headset browser, and the trigger both clicked and turned the board.

**Environment:** Local `python3 -m http.server 8765`. The control stays hidden until the browser reports a headset session. These shots forced a Quest Browser identity so the control could be framed. A real passthrough session was not available. **V1.4.2** no longer shows it from the browser name alone.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 41 | [2026-11-03-18-title-play-in-the-room-desktop.png](./screenshots/2026-11-03-18-title-play-in-the-room-desktop.png) | Title | Play in the room sits with the other ways in. **V1.4.1** |
| 42 | [2026-11-03-19-room-button-on-board-desktop.png](./screenshots/2026-11-03-19-room-button-on-board-desktop.png) | In match | The same control stays on the board, under the menu, so a match does not bury it |

## Session: 2026-11-03 — Your troops, and the volcano (V1.4.3)

**Trigger:** Round 3, overall. The dots above the pieces were still missing online, and the dice passed through the volcano.

**Environment:** Local `python3 -m http.server 8765`. The dot shot is Solmere’s turn. The volcano shot is a throw whose faces were already chosen, the same path an online roll uses, once Heartfire is up.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 43 | [2026-11-03-21-piece-dots-desktop.png](./screenshots/2026-11-03-21-piece-dots-desktop.png) | Your turn | A gold dot above each Solmere troop. The other kingdoms stay unmarked |
| 44 | [2026-11-03-22-dice-volcano-desktop.png](./screenshots/2026-11-03-22-dice-volcano-desktop.png) | Heartfire | The dice meet the cone and finish on the road, on the faces the roll already drew |

## Session: 2026-11-04 — User test round 4 (no new screens)

**Trigger:** Round 4 on **V1.4.4**, with a teacher sitting in. Notes live in the [development log, Phase 5](../case-study-development-log.md#phase-5--user-test-round-4-4-nov-2026). No screens captured during the session.

What made play harder: the pieces look alike, world events and banners move too fast, the volcano is the hardest event to read, and the sun beams' scorch hides the road. After the tutorial, players asked what gets a troop out of the keep and how Geo was getting bonus moves. What landed: easy to get into, the sounds and the hop, and mist, sun beams and the Stones. Requests: second and third place, a color blind or high-contrast mode, and from the teacher, a grittier board in darker crimson.

## Session: 2026-11-05 — Mist only, and ranked play (V1.5.0)

**Trigger:** Round 4. Five of the six world events hid the road, the troops, or what to tap. The wheel and those five come out of play. The mist, the event players asked for, now arrives on its own after every third round and lifts after the next. Players also asked to keep playing for second and third.

**Environment:** Local `node scripts/local.js`. The mist and victory shots are an all-computer local match, with the round count and three kingdoms moved forward so the moments arrive sooner.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 45 | [2026-11-05-01-play-local-ranked-toggle-desktop.png](./screenshots/2026-11-05-01-play-local-ranked-toggle-desktop.png) | Play local | Mist every third round replaces The March (world events). Ranked sits under it, off by default |
| 46 | [2026-11-05-02-mist-third-round-desktop.png](./screenshots/2026-11-05-02-mist-third-round-desktop.png) | Round 3 | The mist arrives with its banner and the side chip. No wheel opens first |
| 47 | [2026-11-05-03-ranked-victory-places-desktop.png](./screenshots/2026-11-05-03-ranked-victory-places-desktop.png) | Victory, ranked | One row per place, crest and name. The roster behind reads “2nd place” and “3rd place” |
| 48 | [2026-11-05-04-room-lobby-ranked-toggle-desktop.png](./screenshots/2026-11-05-04-room-lobby-ranked-toggle-desktop.png) | Room lobby, host | The same two toggles beside Private. The server keeps the ranked choice for the room |
| 49 | [2026-11-05-05-crimson-board-kingdoms-desktop.png](./screenshots/2026-11-05-05-crimson-board-kingdoms-desktop.png) | In match, order roll | **V1.5.1.** New kingdom colors: Emberhold `#7F2F27`, Thornwald `#3B3A29`, Solmere `#944A08`, Tidereach `#494B54`. Crimson-stained frame and slab, a darker table, and rougher stone on the road, after the teacher’s note. Thornwald and Tidereach troops both read near black |

## Session: 2026-11-08 — Fate cards on a shrine (V1.6.0)

**Trigger:** Landing on a shrine deals four Fate cards. The kingdom keeps one. A hand holds two, and the kept card peeks from the left.

**Environment:** Local `python3 -m http.server 8765`. Emberhold’s troop was walked onto the star so the deal could be framed without waiting out the order roll.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 50 | [2026-11-08-01-fate-deal-desktop.png](./screenshots/2026-11-08-01-fate-deal-desktop.png) | Shrine deal | Four cards on the black dim over the board. “The shrine offers four fates. Choose one.” |
| 51 | [2026-11-08-02-fate-read-desktop.png](./screenshots/2026-11-08-02-fate-read-desktop.png) | Card, read | The Wanderer, curse red, Cinzel and EB Garamond, Done under the face |
| 52 | [2026-11-08-03-fate-hand-desktop.png](./screenshots/2026-11-08-03-fate-hand-desktop.png) | Hand peek | The kept card sits on the left edge. The remaining die is still to play |

## Session: 2026-11-08 — Fate cards in a row (V1.6.1)

**Trigger:** The shrine tip stays readable over the deal. A hand and a deal each hold one capture bonus. Cards sit side by side.

**Environment:** Local `python3 -m http.server 8765`. Emberhold already held two fates, then landed on the star.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 53 | [2026-11-08-04-fate-row-under-tip-desktop.png](./screenshots/2026-11-08-04-fate-row-under-tip-desktop.png) | Shrine deal | Four fates in one row. The shrine tip sits on the right, over the last card. The hand is a pair at the lower left |
| 54 | [2026-11-08-05-fate-replace-row-desktop.png](./screenshots/2026-11-08-05-fate-replace-row-desktop.png) | Full hand | Three fates in one row. Give one up. The tip stays readable beside the last card |
| 55 | [2026-11-08-06-fate-hand-right-desktop.png](./screenshots/2026-11-08-06-fate-hand-right-desktop.png) | Hand, right edge | The held pair peeks from the right, under the shrine tip, the way the prototype parks a hand |

### Still to capture (when WS / production available)

- [ ] Online **Create room** (room code + share strip)
- [x] **Kingdom banners** and the **seat list** — one lobby, shots 14 and 15. A live socket still needs a pass for two people joining at once
- [x] **Your turn** vs **waiting** (dice hidden) — mobile, evening session 02/03
- [x] **Toast** moment — order banner and Shields locked, shots 31 and 32
- [x] **Menu** expanded (Chronicle, Rules, Sound, New game) — mobile, evening session 04
- [ ] **Rules** modal
- [ ] **Victory** sheet (human + CPU copy)
- [ ] **Quest / passthrough** (if case study covers XR)

---

## Session: 2026-11-18 — Libertinus typography (phase 1)

**Trigger:** Visual revamp kickoff — replace Pirata One/Alegreya with Libertinus typescale; shared `assets/type.css`; interface inventory specimen.

**Environment:** Local static server (`python3 -m http.server 8765`), 1920×1080 viewport.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-11-18-01-libertinus-type-specimen-desktop.png](./screenshots/2026-11-18-01-libertinus-type-specimen-desktop.png) | Style guide · Type | Full typescale specimen (titles through system) |
| 02 | [2026-11-18-02-title-libertinus-desktop.png](./screenshots/2026-11-18-02-title-libertinus-desktop.png) | Title page | Serif Display splash title + primary/secondary actions |
| 03 | [2026-11-18-03-title-expedition-layout-desktop.png](./screenshots/2026-11-18-03-title-expedition-layout-desktop.png) | Title page | Valley art + lockup logo; Expedition-style lower menu with brush highlight |

---

## Session: 2026-11-18 — Navigation IA restructure (V1.7.0)

**Trigger:** Play-first title, Online hub (Public / Create / Join), shared game-mode picker, Profile username persistence, create-room settings before lobby.

**Environment:** Local static server (`python3 -m http.server 8765`), 1920×1080 viewport.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 04 | [2026-11-18-04-title-ia-play-desktop.png](./screenshots/2026-11-18-04-title-ia-play-desktop.png) | Title | Play primary; Tutorial and About secondary; Profile + Settings corners |
| 05 | [2026-11-18-05-play-menu-desktop.png](./screenshots/2026-11-18-05-play-menu-desktop.png) | Play overlay | Online vs Local Game branch under full-window dim |
| 06 | [2026-11-18-06-title-brush-play-desktop.png](./screenshots/2026-11-18-06-title-brush-play-desktop.png) | Title page | Ornate white brush SVG stretch-fit behind hover/keyboard focus; black label type |
| 07 | [2026-11-18-07-title-brush-padding-desktop.png](./screenshots/2026-11-18-07-title-brush-padding-desktop.png) | Title page | Brush stretches past the label; side padding sits inside the stroke |
| 08 | [2026-11-18-08-title-brush-slim-desktop.png](./screenshots/2026-11-18-08-title-brush-slim-desktop.png) | Title page | Brush height follows the label; side padding stays wide |
| 09 | [2026-11-18-09-play-sidebar-choices-desktop.png](./screenshots/2026-11-18-09-play-sidebar-choices-desktop.png) | Play overlay | Online and Local Game sit under the description, centered in the sidebar; Back stays at the bottom |
| 10 | [2026-11-18-10-play-sidebar-centered-desktop.png](./screenshots/2026-11-18-10-play-sidebar-centered-desktop.png) | Play overlay | Title and description centered with the choices in the sidebar |
| 11 | [2026-11-18-11-play-title-caps-desktop.png](./screenshots/2026-11-18-11-play-title-caps-desktop.png) | Play overlay | Screen titles render in all caps |
| 12 | [2026-11-18-12-play-no-description-desktop.png](./screenshots/2026-11-18-12-play-no-description-desktop.png) | Play overlay | Description removed; Online and Local Game sit under the title |
| 13 | [2026-11-18-13-play-sidebar-narrow-desktop.png](./screenshots/2026-11-18-13-play-sidebar-narrow-desktop.png) | Play overlay | Sidebar narrowed to 30% of the window, capped at 520px |
| 14 | [2026-11-18-14-play-title-gap-desktop.png](./screenshots/2026-11-18-14-play-title-gap-desktop.png) | Play overlay | Space under the title opened about 70% before Online and Local Game |
| 15 | [2026-11-18-15-button-brush-taller-desktop.png](./screenshots/2026-11-18-15-button-brush-taller-desktop.png) | Play overlay | Hover stroke on text buttons is about 50% taller above and below the label |

## Session: 2026-11-20 — Fate clocks, Wanderer, Second Chance chip (V1.9.0)

**Trigger:** Fate cards drawn at the end of a round were expiring before they could be used. The Wanderer and King's Burden both shrank the bonus march. Second Chance was three buttons under the dice, and the side hand did not open on tap.

**Environment:** Local static server, phone-width viewport (430×674).

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-11-20-01-second-chance-reroll-chip-mobile.png](./screenshots/2026-11-20-01-second-chance-reroll-chip-mobile.png) | Dice row | Gold reroll chip beside both faces; Roll / Reroll both / End the turn stay hidden |
| 02 | [2026-11-20-02-fate-hand-hover-mobile.png](./screenshots/2026-11-20-02-fate-hand-hover-mobile.png) | Side hand | Kept card eases out and glows; King's Favor marks the legal die +1 |
| 03 | [2026-11-20-03-fate-hand-open-mobile.png](./screenshots/2026-11-20-03-fate-hand-open-mobile.png) | Side hand, opened | A tap on the peek opens the card. Card art still carries the previous duration line |

## Session: 2026-11-23 — Kingdom colors (V1.9.1)

**Trigger:** Brighter, more distinct kingdom colors so the four realms read apart on the board and in the roster.

**Environment:** Local static server (`python3 -m http.server 8765`), desktop.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-11-23-01-kingdom-colors-setup-desktop.png](./screenshots/2026-11-23-01-kingdom-colors-setup-desktop.png) | Play local | Crests: Emberhold `#9E1B18`, Thornwald `#54673B`, Solmere `#BD7811`, Tidereach `#356590` |
| 02 | [2026-11-23-02-kingdom-colors-board-desktop.png](./screenshots/2026-11-23-02-kingdom-colors-board-desktop.png) | In match, order roll | Same four colors on keeps, home paths, troops, and the roster |
| 03 | [2026-11-23-03-tile-grain-soft-light-desktop.png](./screenshots/2026-11-23-03-tile-grain-soft-light-desktop.png) | In match, order roll | **V1.9.2.** Three charcoal grains, picked per square and blended in soft light. Numbers and stars stay on top |
| 04 | [2026-11-23-04-tile-grain-softer-center-desktop.png](./screenshots/2026-11-23-04-tile-grain-softer-center-desktop.png) | In match, order roll | **V1.9.3.** Grain at 35% soft light. The four wedges around the chest map the grain across the triangle instead of stretching one edge into stripes |
| 05 | [2026-11-23-05-play-online-modes-desktop.png](./screenshots/2026-11-23-05-play-online-modes-desktop.png) | Play, Online | **V1.10.0.** Play opens on Online. Four mode banners sit over the map, and open rooms list on the right with a code field. Replaces the Online hub, mode picker, room settings, Public Match, and Join screens. Rooms are sample data (static server) |
| 06 | [2026-11-23-06-play-mode-card-flipped-desktop.png](./screenshots/2026-11-23-06-play-mode-card-flipped-desktop.png) | Play, Online, card flipped | **V1.10.0.** A mode card turns over to its room settings: Private toggle and Create room |
| 07 | [2026-11-23-07-play-local-modes-desktop.png](./screenshots/2026-11-23-07-play-local-modes-desktop.png) | Play, Local Game, card flipped | **V1.10.0.** Local uses the same mode banners. The right column holds player count and Human/Computer per kingdom, and the flipped card shows a summary and Begin. No Back button: click the card or anywhere else to turn it back |
| 08 | [2026-11-23-08-play-mode-general-banners-desktop.png](./screenshots/2026-11-23-08-play-mode-general-banners-desktop.png) | Play, Online, mode cards | **V1.10.1.** The mode cards use Geo's general banner art (`assets/banners/general-*.svg`) as a CSS mask, tinted per mode, in place of the clip-path shape. Each card gets one of the three at random per page load |
| 09 | [2026-11-23-09-play-join-room-desktop.png](./screenshots/2026-11-23-09-play-join-room-desktop.png) | Play, Join Room | **V1.10.3.** Join Room is back as its own Play choice: the room code field on top and the open rooms underneath, on a black dim. The room list only connects on this view |
| 10 | [2026-11-23-10-play-online-wide-cards-desktop.png](./screenshots/2026-11-23-10-play-online-wide-cards-desktop.png) | Play, Online | **V1.10.3.** With the room lookup gone, the four mode cards take the full width |
| 11 | [2026-11-23-11-play-mode-card-art-desktop.png](./screenshots/2026-11-23-11-play-mode-card-art-desktop.png) | Play, Online, mode card art | **V1.10.4.** Each mode card carries Geo's painting in black and white (`assets/modes/*.jpg`) under a dark fade, so the banner stays the only color. The flipped side dims the art further for the room settings |
| 12 | [2026-11-23-12-play-mode-cards-2x2-tablet.png](./screenshots/2026-11-23-12-play-mode-cards-2x2-tablet.png) | Play, Online, tablet (820×1180) | **V1.10.5.** Tablets join phones in a 2×2 card grid, with shorter cards so both rows fit on screen |

## Session: 2026-11-25 — Begin starts the match (V1.10.6)

**Trigger:** Clicking Begin on a local mode left the setup screen up, crushed into a narrow column over the board.

**Environment:** Local static server (`python3 -m http.server 8765`), desktop.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-11-25-01-play-local-begin-desktop.png](./screenshots/2026-11-25-01-play-local-begin-desktop.png) | Play, Local Game | **V1.10.6.** Normal and Gauntlet show Begin on the card. The setup screen closes when the match starts, instead of staying up as a collapsed grid |

---

## Session: 2026-11-25 — Plain board-game language (V1.10.7)

**Trigger:** Content and UX writing overhaul. Lore wording ("march", "strike", "the realm", "greed") replaced with board-game terms across menus, rules, tutorial, banners, errors and Fate Cards. See [terminology reference](../terminology.md).

**Environment:** Local static server (`python3 -m http.server 8765`), tablet-width pane.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 02 | [2026-11-25-02-play-mode-copy-tablet.png](./screenshots/2026-11-25-02-play-mode-copy-tablet.png) | Play, Online mode cards | **V1.10.7.** Taglines say what each mode is (Standard rules, Ranked, Elimination, Original rules), and descriptions explain the mechanics instead of the lore |

---

## Session: 2026-11-26 — Classic and Conquest are playable (V1.12.0)

**Trigger:** Geo asked for the two remaining modes, then gave each its own board. Classic drops Corhaven's props. Conquest replaces the treasure with flags and turns the vault and passages grey, because nobody races there.

**Environment:** Local full-stack server (`scripts/local.js` on port 3000), desktop pane. Local matches with four computer players. Uncommitted at capture time.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-11-26-01-classic-plain-board-desktop.png](./screenshots/2026-11-26-01-classic-plain-board-desktop.png) | Classic, in match | **V1.12.0.** A plain Parchís board: no castles, chest or ruins. Each keep is a flat yard in its kingdom's color, the vault is four bare wedges, and shrines carry a star instead of the shrine mark |
| 02 | [2026-11-26-02-conquest-flags-grey-centre-desktop.png](./screenshots/2026-11-26-02-conquest-flags-grey-centre-desktop.png) | Conquest, in match | **V1.12.0.** The vault and the sealed passages are grey, and the kingdoms' flags fly where the chest stood. Emberhold has fallen: its flag is down its pole, its HUD row is struck through, and the other rows count originals (pips) and army size |
| 03 | [2026-11-26-03-conquest-victory-desktop.png](./screenshots/2026-11-26-03-conquest-victory-desktop.png) | Conquest, victory | **V1.12.0.** The win sheet names the conqueror and lists the fallen from last to first |
| 04 | [2026-11-26-04-play-modes-crucible-wide-desktop.png](./screenshots/2026-11-26-04-play-modes-crucible-wide-desktop.png) | Play, Online | **V1.12.1.** Conquest is off the picker for now. Crucible spans the full row; Gauntlet and Classic sit beneath it in two columns |
| 05 | [2026-11-26-05-mode-card-ink-desktop.png](./screenshots/2026-11-26-05-mode-card-ink-desktop.png) | Play, mode cards | **V1.12.7.** Card frames, rules, and the marks on the banners are drawn with a brush stroke that feathers where the ink soaks in |
| 06 | [2026-11-26-06-mode-card-ink-outside-desktop.png](./screenshots/2026-11-26-06-mode-card-ink-outside-desktop.png) | Play, mode card flipped | **V1.12.8.** The brush stroke sits outside the card. The banner marks stay sharp |
| 07 | [2026-11-26-07-banner-stroke-desktop.png](./screenshots/2026-11-26-07-banner-stroke-desktop.png) | Play, mode cards | **V1.12.10.** Each banner has the same outside brush stroke as the card, in that banner's own color. The marks stay sharp |
| 08 | [2026-11-26-08-mode-cards-shorter-desktop.png](./screenshots/2026-11-26-08-mode-cards-shorter-desktop.png) | Play, mode cards | **V1.12.11.** The mode cards are shorter, so the heading and both rows sit on the parchment instead of filling the screen |
| 09 | [2026-11-26-09-play-title-aligned-desktop.png](./screenshots/2026-11-26-09-play-title-aligned-desktop.png) | Play, mode cards | **V1.12.13.** Play and Select a game mode share one line. Play is larger, and the cards are a little taller |
| 10 | [2026-11-26-10-mode-cards-taller-desktop.png](./screenshots/2026-11-26-10-mode-cards-taller-desktop.png) | Play, mode cards | **V1.12.14.** The mode cards are taller again, and both rows still sit on the parchment |
| 11 | [2026-11-26-11-mode-card-back-desktop.png](./screenshots/2026-11-26-11-mode-card-back-desktop.png) | Play, mode card back | **V1.12.15.** Cards fill the space under the heading. The back has no inner stroke, and the description sits between the title and Continue |
| 12 | [2026-11-26-12-mode-card-back-type-desktop.png](./screenshots/2026-11-26-12-mode-card-back-type-desktop.png) | Play, mode card back | **V1.12.16.** The title and the description on the back of a mode card are larger |
| 13 | [2026-11-26-13-banner-sigil-higher-desktop.png](./screenshots/2026-11-26-13-banner-sigil-higher-desktop.png) | Play, mode cards | **V1.12.17.** The marks sit higher on the banners |
| 14 | [2026-11-26-14-banner-sigil-settled-desktop.png](./screenshots/2026-11-26-14-banner-sigil-settled-desktop.png) | Play, mode cards | **V1.12.18.** The marks come down a little, still in the upper part of the cloth |
| 15 | [2026-11-26-15-banner-sigil-lower-desktop.png](./screenshots/2026-11-26-15-banner-sigil-lower-desktop.png) | Play, mode cards | **V1.12.20.** The marks sit a little lower on the cloth, clear of the ragged edge |
| 16 | [2026-11-26-16-banner-sigil-desktop.png](./screenshots/2026-11-26-16-banner-sigil-desktop.png) | Play, mode cards | **V1.12.21.** The marks move up 5 pixels |

## Session: 2026-11-29 — Kingdom choice uses the mode cards (V1.12.25)

**Trigger:** The kingdom picker should look like the cards on the game-mode screen.

**Environment:** Local static server (`python3 -m http.server 8765`). The lobby was opened in the page so the cards could be seen without a room server. Thornwald is shown taken, with the player's name under the kingdom.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-11-29-01-kingdom-cards-desktop.png](./screenshots/2026-11-29-01-kingdom-cards-desktop.png) | Online lobby, choose a kingdom | **V1.12.25.** Each kingdom is a card: landscape, the kingdom's banner, and the name. A taken kingdom keeps the color and shows who claimed it |
| 02 | [2026-11-29-02-local-kingdom-cards-desktop.png](./screenshots/2026-11-29-02-local-kingdom-cards-desktop.png) | Local setup | **V1.12.26.** Local setup uses the same card layout as the mode picker. Play and Set up match share a line, and each kingdom card carries Human or Computer |
| 03 | [2026-11-29-03-local-setup-mode-heading-desktop.png](./screenshots/2026-11-29-03-local-setup-mode-heading-desktop.png) | Local setup | **V1.12.27.** The heading is the chosen mode. The player count sits under the kingdom cards, in the button face, smaller than the buttons |
| 04 | [2026-11-29-04-local-kingdoms-row-desktop.png](./screenshots/2026-11-29-04-local-kingdoms-row-desktop.png) | Local setup, 1920 wide | **V1.12.29.** On a large screen the four kingdom cards sit in one row. Two or three kingdoms stay that same card size, in one row. Smaller desktops keep the two-by-two layout |
| 05 | [2026-11-29-05-kingdom-rulers-desktop.png](./screenshots/2026-11-29-05-kingdom-rulers-desktop.png) | Local setup, 1920 wide | **V1.12.30.** The cards fill the column. Each castle is black and white, with its ruler in color. Hover washes the kingdom color behind the ruler. A chosen card keeps that wash and shows the castle in full color |
| 06 | [2026-11-29-06-kingdom-rulers-closer-desktop.png](./screenshots/2026-11-29-06-kingdom-rulers-closer-desktop.png) | Local setup, 1920 wide | **V1.12.31.** The rulers are cropped closer. The card edge cuts the cloak and the lower armor, and the crown stays inside the frame |
| 07 | [2026-11-29-07-kingdom-rulers-eased-desktop.png](./screenshots/2026-11-29-07-kingdom-rulers-eased-desktop.png) | Local setup, 1920 wide | **V1.12.32.** The crop eases back a little. More of the cloak and the hands show, and the card still cuts the edges |
| 08 | [2026-11-29-08-kingdom-banners-desktop.png](./screenshots/2026-11-29-08-kingdom-banners-desktop.png) | Local setup, 1920 wide | **V1.12.33.** The kingdom banner hangs from the top with its white mark. Castle, then the color wash, then the banner, then the king, then the name and the Human/Computer toggle |
| 09 | [2026-11-29-09-kingdom-banner-gradient-desktop.png](./screenshots/2026-11-29-09-kingdom-banner-gradient-desktop.png) | Local setup, 1920 wide | **V1.12.34.** The marks share one height and sit a little lower, with no shadow. A dark gradient sits under the kingdom name, and the Human/Computer toggle has more room beneath it |
| 10 | [2026-11-29-10-mode-title-brush-desktop.png](./screenshots/2026-11-29-10-mode-title-brush-desktop.png) | Local setup, mode title | **V1.12.39.** The chosen mode's mark sits left of the name, on the button brush painted in that mode's color |
| 11 | [2026-11-29-11-mode-title-brush-longer-desktop.png](./screenshots/2026-11-29-11-mode-title-brush-longer-desktop.png) | Local setup, mode title | **V1.12.40.** The brush runs longer past the mark and the name, and the title has no shadow |

**V1.12.41.** The mode heading is the name alone again. The mark and the brush in 10 and 11 were set aside.

## Session: 2026-11-30 — Thornwald and Solmere marks

**Trigger:** New banner marks for Thornwald and Solmere.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-11-30-01-thornwald-solmere-marks-desktop.png](./screenshots/2026-11-30-01-thornwald-solmere-marks-desktop.png) | Local setup, kingdom banners | **V1.12.42.** Both banners carry the new white stag. The two files that were pasted are the same drawing |
| 02 | [2026-11-30-02-solmere-mark-desktop.png](./screenshots/2026-11-30-02-solmere-mark-desktop.png) | Local setup, Solmere banner | **V1.12.43.** Solmere has its own white mark. Thornwald keeps the stag. Both marks share one height |
| 03 | [2026-11-30-03-kingdom-icons-larger-desktop.png](./screenshots/2026-11-30-03-kingdom-icons-larger-desktop.png) | Local setup, Tidereach banner | **V1.12.44.** The four marks are larger and still share one height. The widest mark stays on the cloth |
| 04 | [2026-11-30-04-player-banner-desktop.png](./screenshots/2026-11-30-04-player-banner-desktop.png) | In-game, your player | **V1.12.45.** Your mark is the kingdom banner. The ruler's head and shoulders are clipped to that cloth |
| 05 | [2026-11-30-05-player-banner-crop-desktop.png](./screenshots/2026-11-30-05-player-banner-crop-desktop.png) | In-game, your player | **V1.12.46.** The ruler is farther back, with the head toward the middle of the banner. The kingdom name is in capitals, and Computer uses the button face |
| 06 | [2026-11-30-06-player-banner-mark-desktop.png](./screenshots/2026-11-30-06-player-banner-mark-desktop.png) | In-game, your player | **V1.12.47.** The banner hangs from the top of the screen. The kingdom mark sits behind the ruler, clipped to the cloth, and the name is set in Cinder |
| 07 | [2026-11-30-07-player-banner-face-desktop.png](./screenshots/2026-11-30-07-player-banner-face-desktop.png) | In-game, your player | **V1.12.48.** The kingdom mark is lighter, at 40%, so the ruler's face stays clear. Emberhold has its new mark |
| 08 | [2026-11-30-08-player-banner-icon-faces-desktop.png](./screenshots/2026-11-30-08-player-banner-icon-faces-desktop.png) | In-game, your player | **V1.12.49.** Each kingdom mark is placed so its own face shows around the ruler. Computer is a smaller size of the button face |
| 09 | [2026-11-30-09-play-modes-mobile.png](./screenshots/2026-11-30-09-play-modes-mobile.png) | Play, phone | **V1.12.77.** On a phone the side column becomes a header with the three tabs in one row, the mode cards fill the rest, and Back sits at the bottom. Local setup and the room show the kingdoms two by two |
| 10 | [2026-11-30-10-fate-offer-grid-mobile.png](./screenshots/2026-11-30-10-fate-offer-grid-mobile.png) | Fate Card offer, phone | **V1.12.77.** On a portrait screen the four offered cards sit in a centered 2×2 grid. The held card still peeks from the right edge |
| 11 | [2026-11-30-11-title-buttons-mobile.png](./screenshots/2026-11-30-11-title-buttons-mobile.png) | Title, phone | **V1.12.79.** You and Settings are larger, and so are the settings and menu buttons during a match |
| 12 | [2026-11-30-12-fate-offer-mobile.png](./screenshots/2026-11-30-12-fate-offer-mobile.png) | Fate Card offer, phone | **V1.12.79.** The overlay is black. The prompt is larger and breaks onto two lines, and the four cards fill the width |
| 13 | [2026-11-30-13-fate-offer-veil-mobile.png](./screenshots/2026-11-30-13-fate-offer-veil-mobile.png) | Fate Card offer, phone | **V1.12.80.** The veil matches Settings: translucent black with a blur. The prompt has no period, and the four cards have more space between them |
| 14 | [2026-11-30-14-win-dialog-desktop.png](./screenshots/2026-11-30-14-win-dialog-desktop.png) | Win dialog | **V1.12.85.** The victory dialog leaves the card. It sits on the Settings veil: the kingdom mark, the name in Cinder in that kingdom's color, a gold rule, and the two brush buttons |

## Session: 2026-12-02 — Phone buttons, kingdom color, lobby banner

**Trigger:** Phone layout bugs. Fate Cards were off-center and cramped, the Wanderer banner showed for every player, the Mist hid your own troops, and the mist rule repeated every time it arrived. Buttons were small, the mode banner sat off-center on Choose a kingdom, and selecting a kingdom recolored the castle photo.

**Environment:** Local static server, 390×844.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-12-02-01-play-buttons-mobile.png](./screenshots/2026-12-02-01-play-buttons-mobile.png) | Play, phone | **V1.12.90.** Online, Local Game, Join Room, and Back share the title brush size. The mode cards shrink so the buttons stay on screen |
| 02 | [2026-12-02-02-kingdom-blend-mobile.png](./screenshots/2026-12-02-02-kingdom-blend-mobile.png) | Local setup, kingdom cards | **V1.12.90.** A selected kingdom keeps the grayscale castle and lays a kingdom-color blend over it. Emberhold reads red; the others stay grey until chosen |
| 03 | [2026-12-02-03-lobby-banner-mobile.png](./screenshots/2026-12-02-03-lobby-banner-mobile.png) | Choose a kingdom | **V1.12.90.** The mode banner hangs in the middle of the screen, with the mode name on the left and the room code on the right |
| 04 | [2026-12-02-04-toast-banner-desktop.png](./screenshots/2026-12-02-04-toast-banner-desktop.png) | Notification banner | **V1.12.91.** The star is gone. The line under the title is smaller than the title |

## Session: 2026-12-06 — Grunge off the cards

**Trigger:** Remove the grunge texture from the UI.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-12-06-01-mode-cards-no-grunge-desktop.png](./screenshots/2026-12-06-01-mode-cards-no-grunge-desktop.png) | Play, mode cards | **V1.12.92.** The grain overlay is gone from the mode cards, the kingdom cards, and the player banner. The banners stay a flat cloth |

## Session: 2026-12-06 — Playlist Play, solid buttons

**Trigger:** Replace the brush stroke on buttons with a solid rectangle, and lay Play out as a playlist.

**Environment:** Local static server.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 02 | [2026-12-06-02-play-playlist-desktop.png](./screenshots/2026-12-06-02-play-playlist-desktop.png) | Play | **V1.12.93.** Online, Local, and Join are a tab bar. Crucible, Gauntlet, and Classic are a row of art tiles. The chosen tile has a gold edge and its description. Create room is a solid button |
| 03 | [2026-12-06-03-title-buttons-desktop.png](./screenshots/2026-12-06-03-title-buttons-desktop.png) | Title | **V1.12.93.** Play, Tutorial, and About are plain labels. The brush stroke is gone |

## Session: 2026-12-06 — Button system

**Trigger:** Follow the steel button system: gradient fill, steel edge, diamond notch.

**Environment:** Local static server.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 04 | [2026-12-06-04-title-button-system-desktop.png](./screenshots/2026-12-06-04-title-button-system-desktop.png) | Title | **V1.12.94.** Play is a primary button. Tutorial and About are ghost. You and settings are steel icon buttons |
| 05 | [2026-12-06-05-play-button-system-desktop.png](./screenshots/2026-12-06-05-play-button-system-desktop.png) | Play | **V1.12.94.** The tab bar carries a fill and a diamond notch. Mode tiles are grayscale, with a colored pennant, and the chosen tile opens its description |
| 06 | [2026-12-06-06-play-libertinus-buttons-desktop.png](./screenshots/2026-12-06-06-play-libertinus-buttons-desktop.png) | Play | **V1.12.95.** Button-system chrome unchanged; labels use Libertinus Sans and Cinder instead of Barlow / Pirata One |

## Session: 2026-12-06 — About journal layout

**Trigger:** Match Play full-window overlay; add horizontal lore tabs, vertical nested entries, text column, and parchment art panel (journal-style).

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 07 | [2026-12-06-07-about-journal-layout-desktop.png](./screenshots/2026-12-06-07-about-journal-layout-desktop.png) | About Corhaven | **V1.12.96.** Same menu backdrop as Play. Top tabs for lore sections; left rail with nested kingdom and ruler lists; chronicle copy and castle art on the right |

## Session: 2026-12-06 — Mode card system (Play)

**Trigger:** Replace legacy `.tile` playlist with `card-system.html` mode cards; wire Canvas UI Cloth on flags with CSS sway fallback.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 08 | [2026-12-06-08-play-mode-cards-desktop.png](./screenshots/2026-12-06-08-play-mode-cards-desktop.png) | Play | **V1.12.97.** Rod, heraldic flag, mode art wash, Cinder titles, and in-card CTA; radiogroup selection with footer Create room |
| 09 | [2026-12-06-09-play-mode-cards-banners-type-desktop.png](./screenshots/2026-12-06-09-play-mode-cards-banners-type-desktop.png) | Play modes | **V1.12.102.** Per-mode `general-1/2/3` ragged banners, centered Board Game sigils, flip-card type scale (small tags, large title, readable desc) |
| 10 | [2026-12-06-10-mode-cards-fill-desktop.png](./screenshots/2026-12-06-10-mode-cards-fill-desktop.png) | Play modes | **V1.12.105.** Cards fill the play area. Banner ink shadow removed. Footer Create room is gone |
| 11 | [2026-12-06-11-mode-banners-clear-desktop.png](./screenshots/2026-12-06-11-mode-banners-clear-desktop.png) | Play modes | **V1.12.106.** Banner cloth stays in the mode color; the card art shows through the ragged edge. Mode copy sits lower. Text buttons share the same vertical padding |
| 12 | [2026-12-06-12-mode-cards-solid-desktop.png](./screenshots/2026-12-06-12-mode-cards-solid-desktop.png) | Play modes | **V1.12.107.** Cards are opaque again. Banner cloth stays the mode color through the ragged edge. Heading sits under equal-width tabs |
| 13 | [2026-12-06-13-banner-no-black-plate-desktop.png](./screenshots/2026-12-06-13-banner-no-black-plate-desktop.png) | Play modes | **V1.12.108.** Banner mask is luminance, so the torn hem no longer paints a black plate on the banner element |

## Session: 2026-12-06 — Chronicle on the about page

**Trigger:** The full chronicle of the five kingdoms, written into the journal layout: chronicle, kingdoms, the March, the four named kings, the Mist, and Fate Cards.

**Environment:** Local static server.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 14 | [2026-12-06-14-about-chronicle-desktop.png](./screenshots/2026-12-06-14-about-chronicle-desktop.png) | About Corhäven | **V1.12.109.** Chronicle opens on the five kingdoms. Left rail runs from the realm through the return. Castle art stays on the right |
| 15 | [2026-12-06-15-about-king-roderic-desktop.png](./screenshots/2026-12-06-15-about-king-roderic-desktop.png) | The kings | **V1.12.109.** King Roderic Varn of Emberhold, with Edrin, Cassian, and Seiran in the rail. Portrait sits in the parchment frame |
| 16 | [2026-12-06-16-about-fate-blessings-desktop.png](./screenshots/2026-12-06-16-about-fate-blessings-desktop.png) | Fate | **V1.12.109.** Blessings listed beside The King's Favor. Shrines, Tactical, and Curses are the other entries |
| 17 | [2026-12-06-17-about-chronicle-mobile.png](./screenshots/2026-12-06-17-about-chronicle-mobile.png) | About, phone | **V1.12.109.** Lore tabs wrap to three rows. The entry list scrolls above the chapter |

## Session: 2026-12-06 — Mode heading and banner holes

**Trigger:** The banner hem stayed black, the mode heading was too large, and the mode descriptions were too narrow.

**Environment:** Local static server. Cloth runs in the player’s browser; this capture is the CSS banner.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 18 | [2026-12-06-18-play-mode-heading-desktop.png](./screenshots/2026-12-06-18-play-mode-heading-desktop.png) | Play modes | **V1.12.111.** “Choose a game mode” is smaller. Descriptions use the card width |

## Session: 2026-12-06 — Mode line without the Play title

**Trigger:** Drop the Play title, and give “Choose a game mode” more room and a slightly larger size.

**Environment:** Local static server, 1440×900.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 19 | [2026-12-06-19-play-mode-lead-desktop.png](./screenshots/2026-12-06-19-play-mode-lead-desktop.png) | Play modes | **V1.12.112.** The Play title is gone. The mode line sits between the tabs and the cards with more space, a little larger |

## Session: 2026-12-06 — Larger mode marks and names

**Trigger:** The icon on each mode banner was small, and the mode name needed to be larger.

**Environment:** Local static server, 1440×900.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 20 | [2026-12-06-20-mode-icon-name-desktop.png](./screenshots/2026-12-06-20-mode-icon-name-desktop.png) | Play modes | **V1.12.113.** Banner icons are about twice as tall. Crucible, Gauntlet, and Classic names are larger and still one line |

## Session: 2026-12-07 — Shortcut tags and PlayStation

**Trigger:** Show the keyboard shortcuts on the controls, and use PlayStation buttons when a controller is connected.

**Environment:** Local static server, 1440×900. The controller was reported to the page as a DualSense.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-12-07-01-ps5-roll-tag-desktop.png](./screenshots/2026-12-07-01-ps5-roll-tag-desktop.png) | Your roll | **V1.13.0.** The roll control carries a Cross button. With no controller connected, that tag reads Space |

## Session: 2026-12-07 — Controller moves the menus

**Trigger:** The shortcut tags were missing on Choose a game mode, and a connected controller could not move through that screen.

**Environment:** Local static server, 1440×900. PlayStation glyphs were checked by reporting a DualSense to the page.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 02 | [2026-12-07-02-menu-key-legend-desktop.png](./screenshots/2026-12-07-02-menu-key-legend-desktop.png) | Play modes | **V1.14.0.** Arrow keys, Enter, and Esc sit under the cards |
| 03 | [2026-12-07-03-menu-playstation-legend-desktop.png](./screenshots/2026-12-07-03-menu-playstation-legend-desktop.png) | Play modes | Same legend switches to D-pad, Cross, and Circle when a controller is connected |

## Session: 2026-12-07 — Fate Done uses the button system

**Trigger:** The Done control on a Fate Card was unstyled type, and the controller could not open the cards, the menu, or settings.

**Environment:** Local static server, 1440×900.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 04 | [2026-12-07-04-fate-done-button-desktop.png](./screenshots/2026-12-07-04-fate-done-button-desktop.png) | Fate Cards | **V1.15.0.** Done is a primary button, centered under the prompt |

## Session: 2026-12-07 — Fate Cards in one row

**Trigger:** On a wide screen the four dealt cards sat in a grid.

**Environment:** Local static server, 1440×900.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 05 | [2026-12-07-05-fate-deal-row-desktop.png](./screenshots/2026-12-07-05-fate-deal-row-desktop.png) | Fate Cards | **V1.15.1.** A deal on a wide screen is one row. A phone still uses the grid |

## Session: 2026-12-07 — Kingdom pieces

**Trigger:** Each kingdom needed its own sculpt on the board. Classic stays with the old pawn.

**Environment:** Local static server, phone width.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 06 | [2026-12-07-06-kingdom-pieces-mobile.png](./screenshots/2026-12-07-06-kingdom-pieces-mobile.png) | Board, keeps | **V1.16.0.** Emberhold bears, Thornwald stags, Solmere phoenixes, Tidereach krakens, in the kingdom colors |

## Session: 2026-12-08 — Play screen, moves, contrast

**Trigger:** A move is chosen on the square it lands on, and the play screens and contrast settings were restyled.

**Environment:** Local static server, phone width.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-12-08-01-title-ghost-play-mobile.png](./screenshots/2026-12-08-01-title-ghost-play-mobile.png) | Title | **V1.17.0.** Play matches Tutorial and About |
| 03 | [2026-12-08-03-kingdom-mode-heading-mobile.png](./screenshots/2026-12-08-03-kingdom-mode-heading-mobile.png) | Kingdom setup | The chosen mode leads, at twice the size of “Set each kingdom” |
| 04 | [2026-12-08-04-move-beams-mobile.png](./screenshots/2026-12-08-04-move-beams-mobile.png) | Choosing a move | A gold beam runs from the troop to the square you tap |
| 07 | [2026-12-08-07-new-logo-mobile.png](./screenshots/2026-12-08-07-new-logo-mobile.png) | Title | **V1.17.1.** The arch crest sits above the wordmark |

## Session: 2026-12-08 — Tutorial off the title

**Trigger:** Take the tutorial off the title menu for now.

**Environment:** Local static server, narrow viewport.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 08 | [2026-12-08-08-title-no-tutorial-mobile.png](./screenshots/2026-12-08-08-title-no-tutorial-mobile.png) | Title | **V1.17.2.** Play and About Corhäven. Tutorial is not on the menu |

## Session: 2026-12-09 — Kingdom setup cards

**Trigger:** Restyle the local kingdom cards from the kingdom-card reference.

**Environment:** Local static server, narrow viewport.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-12-09-01-kingdom-setup-mobile.png](./screenshots/2026-12-09-01-kingdom-setup-mobile.png) | Local kingdom setup | **V1.17.3.** Rod, kingdom banner, Cinder name, equal Human / Computer. No kingdom tag |

## Session: 2026-12-09 — Rod outside, same card in the room

**Trigger:** The steel rod sat inside the kingdom card. It should hang past the edge, as on the mode cards. The online kingdom pick should use this card.

**Environment:** Local static server. The room lobby has no socket here, so the lobby shot is the same card laid into Choose a kingdom with a claimant, Host, and You.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 02 | [2026-12-09-02-kingdom-rod-mobile.png](./screenshots/2026-12-09-02-kingdom-rod-mobile.png) | Local kingdom setup | **V1.17.4.** The rod and its diamonds sit outside the card. The portrait stays inside |
| 03 | [2026-12-09-03-lobby-kingdoms-mobile.png](./screenshots/2026-12-09-03-lobby-kingdoms-mobile.png) | Choose a kingdom | Same card in the room. Name under the kingdom. Host and You on yours. A taken kingdom stays gray |

## Session: 2026-12-09 — Local kingdom pick, mode banner

**Trigger:** On local kingdom setup the Online / Local / Join tabs stayed up. That spot should be the mode banner, as in a room.

**Environment:** Local static server, narrow viewport.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 04 | [2026-12-09-04-local-mode-banner-mobile.png](./screenshots/2026-12-09-04-local-mode-banner-mobile.png) | Local kingdom setup | **V1.17.5.** The mode banner hangs in the top middle. The tabs return on Back to modes |

---

## Session: 2026-12-09 — Color washes and the kings

**Trigger:** Photographic backgrounds came out. Each kingdom's drawn king replaced the placeholder portrait.

**Environment:** Local static server. Desktop card and the in-match banner.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 05 | [2026-12-09-05-kingdom-king-thornwald-desktop.png](./screenshots/2026-12-09-05-kingdom-king-thornwald-desktop.png) | Kingdom card | **V1.17.6.** Gray wash behind the banner. King Edrin stands under it, face clear of the cloth |
| 06 | [2026-12-09-06-player-banner-king-desktop.png](./screenshots/2026-12-09-06-player-banner-king-desktop.png) | Your banner | The same king, full figure, inside the kingdom banner |

---

## Session: 2026-12-09 — Local play matches the room

**Trigger:** A mode card should open on its own click. Local play should use the room layout: the mode banner in the middle, “Local Play” where the room code sits, and the player count where “Choose a kingdom” sits. Kingdom banner tops stay square. Leave room returns to the mode cards. Start match and Leave room share one row.

**Environment:** Local static server, 1440×900. The cloth sim needs HTML-in-canvas, which this browser does not expose, so the hanging banner shows the same CSS cloth fallback as the mode cards.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 07 | [2026-12-09-07-local-play-header-desktop.png](./screenshots/2026-12-09-07-local-play-header-desktop.png) | Local kingdom setup | **V1.17.7.** Crucible, the mode banner, Local Play, and the 2 / 3 / 4 player toggle |
| 08 | [2026-12-09-08-kingdom-banner-square-desktop.png](./screenshots/2026-12-09-08-kingdom-banner-square-desktop.png) | Kingdom card | Thornwald’s banner keeps a square top. King Edrin stands under it |

---

## Session: 2026-12-09 — Settings tab, You, and the room queue

**Trigger:** Settings joins the mode tabs. The title You button uses the person mark. Open rooms drop the gold label and show the mode icon plus the kingdom banners, full color when taken and darker when open.

**Environment:** Local static server, 1440×900. The queue row was drawn with the same markup the list uses, because this server has no game socket.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 09 | [2026-12-09-09-you-icon-desktop.png](./screenshots/2026-12-09-09-you-icon-desktop.png) | Title | **V1.17.8.** You is the person mark, beside Settings |
| 10 | [2026-12-09-10-open-room-mode-icon-desktop.png](./screenshots/2026-12-09-10-open-room-mode-icon-desktop.png) | Open rooms | Crucible uses its crown. The Open rooms label is gone |

---

## Session: 2026-12-09 — Kingdom order, Local Play, You in settings

**Trigger:** Kingdom name and the Human/Computer toggle sit between the banner and the king. Local Play matches the Crucible wordmark. The settings tab drops its title, gains You, and the controls have more air. The You screen uses that same centered column.

**Environment:** Local static server. Cloth rounding and the white banner squares show up in Chrome, where the cloth shader runs; this browser falls back to the banner image.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 11 | [2026-12-09-11-kingdom-name-between-desktop.png](./screenshots/2026-12-09-11-kingdom-name-between-desktop.png) | Kingdom card | **V1.17.9.** Banner, then Emberhold and the toggle, then the king |
| 13 | [2026-12-09-13-settings-you-tab-desktop.png](./screenshots/2026-12-09-13-settings-you-tab-desktop.png) | Settings tab | You leads the tab. The Settings title is gone, and the controls have more space |
| 14 | [2026-12-09-14-you-screen-desktop.png](./screenshots/2026-12-09-14-you-screen-desktop.png) | You | Centered column, same type as Settings |

---

## Session: 2026-12-09 — Player count gap and larger kings

**Trigger:** The player-count toggle was sitting on the kingdom rods. The kings needed to read larger.

**Environment:** Local static server.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 15 | [2026-12-09-15-kingdom-king-zoom-desktop.png](./screenshots/2026-12-09-15-kingdom-king-zoom-desktop.png) | Kingdom card | **V1.17.10.** The king fills the card under the name and toggle |
| 16 | [2026-12-09-16-player-count-gap-desktop.png](./screenshots/2026-12-09-16-player-count-gap-desktop.png) | Local setup | The 2 / 3 / 4 toggle sits in the band between the header and the rods |

---

## Session: 2026-12-09 — Herald and toast

**Trigger:** Notification banners restyled to the herald band and the corner toast, set in Cinder and Libertinus.

**Environment:** Local static server. Banners were opened over the board.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 17 | [2026-12-09-17-mist-herald-desktop.png](./screenshots/2026-12-09-17-mist-herald-desktop.png) | Mist herald | **V1.17.11.** Center band, Cinder title, the mist mark beside it, italic Libertinus for the line under |
| 18 | [2026-12-09-18-capture-toast-desktop.png](./screenshots/2026-12-09-18-capture-toast-desktop.png) | Capture toast | Tidereach cloth on the diamond, the capture mark in bone, stacked in the corner |

---

## Session: 2026-12-09 — Order toast and king feather

**Trigger:** Order totals move to the corner toast. Kings are sized by width, clipped at the card bottom, and feathered at the crown.

**Environment:** Local static server.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 19 | [2026-12-09-19-order-toast-desktop.png](./screenshots/2026-12-09-19-order-toast-desktop.png) | Order toast | **V1.17.12.** Corner toast. Solmere’s phoenix sits in the diamond |
| 20 | [2026-12-09-20-king-feather-desktop.png](./screenshots/2026-12-09-20-king-feather-desktop.png) | Kingdom card | The king fills the card by width. The sword clips at the bottom and the crown feathers into the card |

---

## Session: 2026-12-09 — Token bases

**Trigger:** The four kingdom tokens are sized from the circular base, so a wider sculpt no longer reads as a larger troop.

**Environment:** Local static server. Four-player Crucible, troops still in the keeps.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 21 | [2026-12-09-21-token-bases-desktop.png](./screenshots/2026-12-09-21-token-bases-desktop.png) | Keeps | **V1.17.13.** Bear, stag, phoenix, and kraken share one base size |

---

## Session: 2026-12-09 — Kings below the name

**Trigger:** Kingdom portraits sit below the name and fade upward from the bottom. Two- and three-player rows keep the four-card width.

**Environment:** Local static server. Local Play, Crucible.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 22 | [2026-12-09-22-kings-lower-desktop.png](./screenshots/2026-12-09-22-kings-lower-desktop.png) | Local kingdom cards | **V1.17.14.** The kings start under the name. The cape fades from the bottom |
| 23 | [2026-12-09-23-kingdom-width-desktop.png](./screenshots/2026-12-09-23-kingdom-width-desktop.png) | Two-player setup | The two cards stay the width of a four-card row and sit in the middle |

---

## Session: 2026-12-09 — Turn track

**Trigger:** The hanging banner and the bottom roster become one turn track. On a phone the dice stay centered.

**Environment:** Local static server. Classic, four kingdoms. Phone shot is the 390-wide layout.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 24 | [2026-12-09-24-turn-track-desktop.png](./screenshots/2026-12-09-24-turn-track-desktop.png) | Turn track | **V1.17.15.** Emberhold is playing. You sits under the king. Next marks Thornwald. The dice are centered |
| 25 | [2026-12-09-25-turn-track-mobile.png](./screenshots/2026-12-09-25-turn-track-mobile.png) | Turn track, phone | Four diamonds sit between Settings and the menu. The active name stays clear of the You tag |

---

## Session: 2026-12-09 — Sealed Gates on a phone

**Trigger:** Phones are turned away. A tablet, a desktop, or a VR headset still enters.

**Environment:** Local static server, 390×844.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 26 | [2026-12-09-26-sealed-gates-phone.png](./screenshots/2026-12-09-26-sealed-gates-phone.png) | Sealed Gates | **V1.17.16.** The phone fills with the card: the lock, the name, and where the game is meant to be played |

---

## Session: 2026-12-09 — Track, kingdoms, buttons

**Trigger:** Center the turn track, make every button uppercase, and give the kingdom screens the same spacing as the mode screen.

**Environment:** Local static server. Local Play is Classic. Choose a kingdom is the room layout with a sample code.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 27 | [2026-12-09-27-local-kingdoms-desktop.png](./screenshots/2026-12-09-27-local-kingdoms-desktop.png) | Local kingdoms | **V1.17.17.** Human is the selected card. Computer stays plain. The row lines up with Back and Start |
| 28 | [2026-12-09-28-turn-track-centered-desktop.png](./screenshots/2026-12-09-28-turn-track-centered-desktop.png) | Turn track | The steel line runs through the diamonds, and the crown sits inside the frame |
| 29 | [2026-12-09-29-choose-kingdom-desktop.png](./screenshots/2026-12-09-29-choose-kingdom-desktop.png) | Choose a kingdom | The title matches Choose a game mode and sits higher. The cards share the button row’s width |

---

## Session: 2026-12-09 — Kings in the diamonds

**Trigger:** The kings sat on the left side of the turn-track diamonds.

**Environment:** Local static server. Classic, order roll.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 30 | [2026-12-09-30-kings-right-desktop.png](./screenshots/2026-12-09-30-kings-right-desktop.png) | Turn track | **V1.17.18.** Each king sits in the middle of the diamond |

---

## Session: 2026-12-09 — Title banners

**Trigger:** Hang the four kingdom banners from the title lockup, in card order, with Tidereach last.

**Environment:** Local static server. Title screen.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 31 | [2026-12-09-31-title-banners-desktop.png](./screenshots/2026-12-09-31-title-banners-desktop.png) | Title | **V1.17.19.** Emberhold, Thornwald, Solmere, then Tidereach hang from the rule under the wordmark |

---

## Session: 2026-12-09 — Larger title

**Trigger:** Make the title logo bigger and bring it down.

**Environment:** Local static server. Title screen.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 32 | [2026-12-09-32-title-logo-larger-desktop.png](./screenshots/2026-12-09-32-title-logo-larger-desktop.png) | Title | **V1.17.20.** The lockup is larger and sits lower, and the banners still clear Play |

---

## Session: 2026-12-09 — Kings centered

**Trigger:** The king illustration sat left of center in the turn-track diamond.

**Environment:** Local static server. Classic, order roll.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 33 | [2026-12-09-33-kings-centered-desktop.png](./screenshots/2026-12-09-33-kings-centered-desktop.png) | Turn track | **V1.17.21.** The king sits in the middle of the diamond |

---

## Session: 2026-12-09 — Face crop and kingdom diamonds

**Trigger:** Zoom the turn-track kings onto their faces, and color each diamond with its kingdom.

**Environment:** Local static server. Classic, order roll.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 34 | [2026-12-09-34-king-face-gradient-desktop.png](./screenshots/2026-12-09-34-king-face-gradient-desktop.png) | Turn track | **V1.17.22.** The face fills the diamond, and the frame is that kingdom’s color |

---

## Session: 2026-12-09 — Darker diamonds, rise from below

**Trigger:** Darken the diamond toward the bottom, and bring the kings up from below instead of sliding them along the line.

**Environment:** Local static server. Classic, order roll.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 35 | [2026-12-09-35-diamond-gradient-desktop.png](./screenshots/2026-12-09-35-diamond-gradient-desktop.png) | Turn track | **V1.17.23.** Each diamond is darker at the bottom point. A new order rises into place |

---

## Session: 2026-12-09 — Board present at the first roll

**Trigger:** The match HUD could be up while the board stayed blank for about fifteen seconds.

**Environment:** Local static server. Classic, order roll.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 36 | [2026-12-09-36-board-at-order-roll-desktop.png](./screenshots/2026-12-09-36-board-at-order-roll-desktop.png) | Match, order roll | **V1.17.24.** The board is on screen with the turn track at the opening roll |

---

## Session: 2026-12-09 — Title backdrop stays dark

**Trigger:** The title went white after the board was left drawing behind it.

**Environment:** Local static server. Title, then a Classic match, then back to the title.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 37 | [2026-12-09-37-title-backdrop-desktop.png](./screenshots/2026-12-09-37-title-backdrop-desktop.png) | Title | **V1.17.25.** The dark backdrop and embers are back after leaving a match |

---

## Session: 2026-12-09 — Kings stand idle on the kingdom cards

**Trigger:** Animate the kings inside the kingdom cards with a standing idle, using Rive.

**Environment:** Local static server. Classic, local setup. The loop is a slow breath and a weight shift; a still frame shows the pose between those.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 38 | [2026-12-09-38-king-idle-desktop.png](./screenshots/2026-12-09-38-king-idle-desktop.png) | Local kingdom cards | **V1.17.26.** Emberhold and Thornwald stand under the name, fading into the card |

---

## Session: 2026-12-09 — Kings blink and breathe on the cards

**Trigger:** Bring the bone idle from the Rive test onto the four kingdom cards.

**Environment:** Local static server. Classic, local setup. A still shows the pose; the loop blinks, breathes, and lets the head and arms move on their own.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 39 | [2026-12-09-39-king-rig-idle-desktop.png](./screenshots/2026-12-09-39-king-rig-idle-desktop.png) | Local kingdom cards | **V1.17.27.** Emberhold and Thornwald keep the standing idle, now with a blink and a separate breath |

---

## Session: 2026-12-09 — Each king idles in his own weight

**Trigger:** Less sideways breath, a smaller neck, and blinks that do not land together.

**Environment:** Local static server. Classic, local setup. Emberhold is mid-blink while the other three are open.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 40 | [2026-12-09-40-king-idle-personalities-desktop.png](./screenshots/2026-12-09-40-king-idle-personalities-desktop.png) | Local kingdom cards | **V1.17.28.** The rise is vertical, the head stays on the shoulders, and the blinks are out of step |

---

## Session: 2026-12-09 — Crowns stay whole

**Trigger:** The crown tips were cut off by the rise, and the breath was too large.

**Environment:** Local static server. Classic, local setup. The crowns stay clear of the top through a full breath.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 41 | [2026-12-09-41-king-crowns-clear-desktop.png](./screenshots/2026-12-09-41-king-crowns-clear-desktop.png) | Local kingdom cards | **V1.17.29.** Each crown sits fully in the card, and the breath is only a short rise |

---

## Session: 2026-12-09 — Kings framed from the hips up

**Trigger:** Zoom the kingdom portraits out so the card shows the torso, not just the head.

**Environment:** Local static server. Classic, local setup. The crop ends at the hips, with the legs fading into the card.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 42 | [2026-12-09-42-king-hips-up-desktop.png](./screenshots/2026-12-09-42-king-hips-up-desktop.png) | Local kingdom cards | **V1.17.30.** Each king is shown from the hips up, with the hands and sword still in the frame |

---

## Session: 2026-12-09 — Toggle hangs under the card

**Trigger:** Zoom the kings in a little, and move the local Human / Computer control to the bottom edge of the card.

**Environment:** Local static server. Classic, local setup. The control sits outside the card, flush with its bottom edge.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 43 | [2026-12-09-43-local-toggle-below-desktop.png](./screenshots/2026-12-09-43-local-toggle-below-desktop.png) | Local kingdom cards | **V1.17.31.** The portraits sit a little closer, and each Human / Computer control hangs on the bottom of its card |

---

## Session: 2026-12-09 — Toast diamond on the left

**Trigger:** Move the secondary notification’s diamond from the right edge to the left.

**Environment:** Local static server. A troop-captured toast over the title, so the edge diamond is easy to see.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 44 | [2026-12-09-44-toast-diamond-left-desktop.png](./screenshots/2026-12-09-44-toast-diamond-left-desktop.png) | Secondary toast | **V1.17.32.** The diamond sits on the left edge of the toast, and the bar brightens toward it |

---

## Session: 2026-12-09 — Mist banner stacks and leaves sooner

**Trigger:** Put the mist icon above the word, narrow the description, and dismiss the banner before the fog finishes rolling in.

**Environment:** Local static server. The Mist herald over the title, so the stack is easy to read.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 45 | [2026-12-09-45-mist-banner-desktop.png](./screenshots/2026-12-09-45-mist-banner-desktop.png) | Mist herald | **V1.17.33.** The cloud sits above Mist, the rule is a narrower column, and the banner leaves while the fog is still moving |

---

## Session: 2026-12-09 — Kingdom card hero on hover

**Trigger:** On kingdom selection, grow banner (behind) and king (in front); slide title block to the card bottom.

**Environment:** Local static server, Classic local play (four kingdoms).

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 46 | [2026-12-09-46-kingdom-card-hero-hover-desktop.png](./screenshots/2026-12-09-46-kingdom-card-hero-hover-desktop.png) | Local kingdom row | **V1.17.35.** Default stack; Human seats keep border glow without permanent hero |
| 47 | [2026-12-09-47-kingdom-card-hero-local-desktop.png](./screenshots/2026-12-09-47-kingdom-card-hero-local-desktop.png) | Kingdom hero | King scales over banner; name pins to bottom on hover / online claim |
| 48 | [2026-12-09-48-kingdom-hero-gradient-desktop.png](./screenshots/2026-12-09-48-kingdom-hero-gradient-desktop.png) | Selected kingdom | **V1.17.39.** Hero only on Human; cloak fades into the card before the name |
| 49 | [2026-12-09-49-kingdom-hero-shadow-desktop.png](./screenshots/2026-12-09-49-kingdom-hero-shadow-desktop.png) | Selected kingdom | **V1.17.40.** King sits higher over a larger banner; both carry a drop shadow |
| 50 | [2026-12-09-50-title-logo-intro-desktop.png](./screenshots/2026-12-09-50-title-logo-intro-desktop.png) | Title | **V1.17.42.** Mark settles in, then the four kingdom banners drop from the rod |
| 51 | [2026-12-09-51-kingdom-pick-intro-desktop.png](./screenshots/2026-12-09-51-kingdom-pick-intro-desktop.png) | Kingdom pick | **V1.17.43.** Mode cards and kingdom cards settle in, then their banners drop |

---

## Session: 2026-12-10 — About, text only

**Trigger:** About Corhäven should be text, with more room between the title, the entry list, and the paragraphs.

**Environment:** Local static server. Chronicle, Kingdoms, and Fate all open with no portrait or card art.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 52 | [2026-12-10-52-about-text-desktop.png](./screenshots/2026-12-10-52-about-text-desktop.png) | About, Kingdoms | **V1.17.45.** Emberhold is copy only. The reading column stays narrow, with space around the heading and paragraphs |

---

## Session: 2026-12-11 — Name lives in Settings

**Trigger:** Remove the title You button. The name sits in Settings, and that section stays off the settings opened during a match.

**Environment:** Local static server. Title settings, Play settings, and a Classic local match.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 53 | [2026-12-11-53-settings-you-desktop.png](./screenshots/2026-12-11-53-settings-you-desktop.png) | Title settings | **V1.17.46.** You is the name field under Settings. The corner is only the settings button |
| 54 | [2026-12-11-54-match-settings-desktop.png](./screenshots/2026-12-11-54-match-settings-desktop.png) | Match settings | Same dialog during a match: music and contrast only |

---

## Session: 2026-12-11 — Name screen

**Trigger:** Restyle the name screen to the interface inventory. Cinder and Libertinus. The four kingdom banners stay flat.

**Environment:** Local static server, `name-screen.html`.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 55 | [2026-12-11-55-name-screen-desktop.png](./screenshots/2026-12-11-55-name-screen-desktop.png) | Name screen | Mark, flat kingdom banners, italic line, name field, Continue |
| 56 | [2026-12-11-56-name-screen-greeting-desktop.png](./screenshots/2026-12-11-56-name-screen-greeting-desktop.png) | Name screen, greeted | The name is set in Libertinus Serif Display under the same lockup |

---

## Session: 2026-12-11 — Leave the match

**Trigger:** Restyle the leave dialog to the interface inventory. Cinder and Libertinus. The kingdom banners on the board stay flat.

**Environment:** Local static server, `leave-match.html`.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 57 | [2026-12-11-57-leave-match-desktop.png](./screenshots/2026-12-11-57-leave-match-desktop.png) | Leave the match | Full-window dim. Cinder title, italic line, Stay then Leave |
| 58 | [2026-12-11-58-leave-board-desktop.png](./screenshots/2026-12-11-58-leave-board-desktop.png) | Board behind the dialog | The four kingdom banners hang flat. No cloth |
| 59 | [2026-12-11-59-leave-ended-desktop.png](./screenshots/2026-12-11-59-leave-ended-desktop.png) | Match ended | Cinder headline, italic line, after Leave |

---

## Session: 2026-12-11 — Language in Settings

**Trigger:** A language control in Settings, with the menus, rules, and chronicle written in Spanish, French, German, and Portuguese.

**Environment:** Local static server. Title settings and the title screen.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 60 | [2026-12-11-60-settings-language-desktop.png](./screenshots/2026-12-11-60-settings-language-desktop.png) | Settings, language | **V1.18.0.** Five languages in a stacked list under the volume sliders |
| 61 | [2026-12-11-61-settings-spanish-desktop.png](./screenshots/2026-12-11-61-settings-spanish-desktop.png) | Settings, Spanish | Idioma, Contraste alto, Listo. Español keeps the notch |
| 62 | [2026-12-11-62-title-spanish-desktop.png](./screenshots/2026-12-11-62-title-spanish-desktop.png) | Title, Spanish | Jugar and Sobre Corhäven. The wordmark stays in English |

---

## Session: 2026-12-11 — Leave the keep by tapping the troop

**Trigger:** The token is the click only when a troop comes out of the keep. Every later move is a tap on the highlighted square.

**Environment:** Local static server. Classic, two players, Emberhold to move.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 63 | [2026-12-11-63-keep-exit-desktop.png](./screenshots/2026-12-11-63-keep-exit-desktop.png) | Choosing a 6 | **V1.18.1.** Gold path marks a square on the road. Two troops are still in the keep |
| 64 | [2026-12-11-64-after-keep-click-desktop.png](./screenshots/2026-12-11-64-after-keep-click-desktop.png) | After the keep tap | One troop has left the keep. Doubles, so the dice are rolled again |

---

## Session: 2026-12-11 — New Fate Card art

**Trigger:** The Fate Card faces and the back were replaced. The game loads the new paintings.

**Environment:** Local static server. Crucible, two players. A kept card opened from the hand.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 65 | [2026-12-11-65-fate-card-art-desktop.png](./screenshots/2026-12-11-65-fate-card-art-desktop.png) | Fate Card, opened | **V1.18.2.** The Hunter's Mark, with the new face art |

---

## Session: 2026-12-11 — Wrath of the Deep

**Trigger:** A redeem flow for the Tidereach skin, and a skin picker on the existing Tidereach card. The other kingdoms stay as they are. The skin tiles are squares.

**Environment:** Local static server. Title Redeem, and Classic local play with four players.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 66 | [2026-12-11-66-redeem-reveal-desktop.png](./screenshots/2026-12-11-66-redeem-reveal-desktop.png) | Redeem, reveal | **V1.19.0.** Water, the wordmark, and an empty diamond until the skin art arrives |
| 69 | [2026-12-11-69-redeem-scan-desktop.png](./screenshots/2026-12-11-69-redeem-scan-desktop.png) | Redeem, tap your card | Full-window scan. Cancel returns to the title |
| 70 | [2026-12-11-70-tidereach-square-skins-desktop.png](./screenshots/2026-12-11-70-tidereach-square-skins-desktop.png) | Tidereach, choose a skin | Square tiles on the current card. Emberhold, Thornwald, and Solmere are unchanged |

---

## Session: 2026-12-11 — Wrath king on the card

**Trigger:** The back of the card drops the kingdom name. Classic stays equipped until someone chooses Wrath. The new king is a Rive idle, on the card, the redeem screen, and both skin squares.

**Environment:** Local static server. Classic, four players, then the cold-start redeem.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 71 | [2026-12-11-71-tidereach-skin-kings-desktop.png](./screenshots/2026-12-11-71-tidereach-skin-kings-desktop.png) | Choose a skin | Classic shows the original king. Wrath shows the new one. No kingdom name above the title |
| 72 | [2026-12-11-72-tidereach-wrath-equipped-desktop.png](./screenshots/2026-12-11-72-tidereach-wrath-equipped-desktop.png) | Tidereach, Wrath equipped | The card wears the new king only after it is chosen |
| 73 | [2026-12-11-73-redeem-wrath-king-desktop.png](./screenshots/2026-12-11-73-redeem-wrath-king-desktop.png) | Redeem, reveal | The same king rises in the diamond |

---

## Session: 2026-12-14 — Redeem fills the phone

**Trigger:** The unlock screen stayed a small column. The king and diamond did not meet the edges, and on the equipped screen Done sat below the fold.

**Environment:** Local static server. Phone viewport, cold-start redeem for Wrath of the Deep.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 74 | [2026-12-14-74-redeem-reveal-mobile.png](./screenshots/2026-12-14-74-redeem-reveal-mobile.png) | Redeem, reveal | **V1.19.2.** The king fills the screen and clips at the bottom. The diamond sits on his belt, under the wordmark |
| 75 | [2026-12-14-75-redeem-equipped-mobile.png](./screenshots/2026-12-14-75-redeem-equipped-mobile.png) | Redeem, equipped | Done stays on screen. The phone note is gone. PC, tablet, and VR span the width |

---

## Session: 2026-12-14 — Turn track line

**Trigger:** The connector read as if it ran across the queued portraits.

**Environment:** Local static server. Turn order drawn on the title so the track could be checked on its own.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 76 | [2026-12-14-76-turn-track-line-desktop.png](./screenshots/2026-12-14-76-turn-track-line-desktop.png) | Turn track | **V1.19.3.** The line meets the diamonds at their side points and stays behind the portraits |

---

## Session: 2026-12-14 — Equipped screen spacing

**Trigger:** On the equipped screen the portrait, wordmark, devices, and Done sat in a pack at the top.

**Environment:** Local static server. Phone viewport, after Equip now on the Wrath redeem.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 77 | [2026-12-14-77-redeem-equipped-spaced-mobile.png](./screenshots/2026-12-14-77-redeem-equipped-spaced-mobile.png) | Redeem, equipped | **V1.19.4.** The stack shares the height. Done stays on screen |

---

## Session: 2026-12-14 — Wrath skin on the card and the track

**Trigger:** Choose a skin was small, Classic sat on a lighter square, the selection diamond clipped the name, and the equipped skin did not reach the turn track.

**Environment:** Local static server. Tidereach’s skin card, then the turn track with Wrath equipped.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 78 | [2026-12-14-78-choose-skin-desktop.png](./screenshots/2026-12-14-78-choose-skin-desktop.png) | Choose a skin | **V1.20.0.** Larger title. Squares share one background. The selected border and diamond are Tidereach blue, and the name sits above the diamond |
| 79 | [2026-12-14-79-turn-track-wrath-desktop.png](./screenshots/2026-12-14-79-turn-track-wrath-desktop.png) | Turn track | Wrath’s face fills Tidereach’s diamonds |

---

## Session: 2026-12-14 — Title painting, kingdom lands, and the match gate

**Trigger:** The title, the kingdom cards, and the moment a match starts each needed the new paintings. The short setup bar became the full loading sequence.

**Environment:** Local static server for the title and the kingdom cards. The loading shot is a local Classic start. An online Classic room (host plus one guest) opened the same sequence with “Online match” and both names.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 80 | [2026-12-14-80-title-painting-desktop.png](./screenshots/2026-12-14-80-title-painting-desktop.png) | Title | **V1.21.0.** The desert painting pans behind the veil. Smoke and embers stay above it |
| 81 | [2026-12-14-81-kingdom-cards-desktop.png](./screenshots/2026-12-14-81-kingdom-cards-desktop.png) | Local setup, kingdom cards | Each land sits at 10% under the card gradients. Emberhold’s fortress and Thornwald’s valley read through |
| 82 | [2026-12-14-82-loading-local-desktop.png](./screenshots/2026-12-14-82-loading-local-desktop.png) | Match loading | The player’s kingdom, the lockup, a rules tip, and the seat diamonds. The match opens when the time ends |

---

## Session: 2026-12-14 — Skin squares and the loading screen

**Trigger:** The name gradient stopped short of the diamond, the two kings were different sizes, and the loading screen needed the rod, a top-hung mode banner, and a slower pace.

**Environment:** Local static server. Tidereach’s skin card, then a local Classic start.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 83 | [2026-12-14-83-skin-squares-desktop.png](./screenshots/2026-12-14-83-skin-squares-desktop.png) | Choose a skin | **V1.21.1.** The name fade runs to the bottom edge, behind the diamond. Both kings share one height |
| 84 | [2026-12-14-84-loading-layout-desktop.png](./screenshots/2026-12-14-84-loading-layout-desktop.png) | Match loading | The kingdom banners sit under the logo. The kingdom pennant has its rod. Tips lead with “Tip:” |

---

## Session: 2026-12-15 — Name screen and leave

**Trigger:** The first-run name step and the leave dialog should follow `name-screen.html` and `leave-match.html`, in Libertinus and Cinder.

**Environment:** Local static server. A cleared profile for the name step, then a local Classic match for leave.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-12-15-01-name-screen-desktop.png](./screenshots/2026-12-15-01-name-screen-desktop.png) | Name | **V1.21.2.** Logo, four title banners, italic blurb, counted name field, primary Continue |
| 02 | [2026-12-15-02-name-greeting-desktop.png](./screenshots/2026-12-15-02-name-greeting-desktop.png) | Name, greeting | Display-font name, then the title menu |
| 03 | [2026-12-15-03-leave-match-desktop.png](./screenshots/2026-12-15-03-leave-match-desktop.png) | Leave the match | Cinder title, Stay is primary, Esc stays. The board stays dimmed behind it |
| 04 | [2026-12-15-04-name-banners-desktop.png](./screenshots/2026-12-15-04-name-banners-desktop.png) | Name | **V1.21.3.** Banners hang out of the logo. The copy is white. The Enter tag is gone |

---

## Session: 2026-12-16 — Wrath centered in the turn track

**Trigger:** The equipped Tidereach skin sat high in the diamond, with the crown on the top point.

**Environment:** Local static server. A four-seat Classic match, Wrath equipped, Tidereach waiting as You.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 01 | [2026-12-16-01-turn-track-wrath-desktop.png](./screenshots/2026-12-16-01-turn-track-wrath-desktop.png) | Turn track | **V1.21.6.** Wrath’s face sits in the middle of the diamond, on the active seat and on the small You seat |

---

## Session: 2026-12-16 — Banner mark and Wrath nudge

**Trigger:** Wrath needed a step to the left in the diamond, and the kingdom mark on the loading banner sat too high.

**Environment:** Local static server. Loading screen with Emberhold’s pennant.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 02 | [2026-12-16-02-loading-banner-icon-desktop.png](./screenshots/2026-12-16-02-loading-banner-icon-desktop.png) | Match loading | **V1.21.7.** The kingdom mark sits in the body of the pennant, under the rod |

---

## Session: 2026-12-16 — Loading mark matches the kingdom cards

**Trigger:** The loading banner mark sat low. It should sit in the middle of the pennant, the same place as on the kingdom cards.

**Environment:** Local static server. Loading screen with Emberhold’s pennant, measured against a kingdom card of the same banner.

| # | File | Screen / component | Notes |
|---|------|-------------------|--------|
| 03 | [2026-12-16-03-loading-banner-middle-desktop.png](./screenshots/2026-12-16-03-loading-banner-middle-desktop.png) | Match loading | **V1.21.8.** The bear sits where the kingdom cards place it, in the middle of the cloth |

---

## How new entries get added

At the end of a meaningful chat turn, the agent should:

1. Decide if the change is **visual** (new/changed UI, flow, or component state).
2. Serve the game locally or use production URL.
3. Capture 1–3 PNGs (desktop; mobile when relevant).
4. Run `scripts/sync-case-study-screenshots.sh`.
5. Append a row to **this file** and link from [development log](../case-study-development-log.md) if the moment is timeline-worthy.

See `.cursor/rules/case-study-captures.mdc`.
