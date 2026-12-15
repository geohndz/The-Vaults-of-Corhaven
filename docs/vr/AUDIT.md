# Phase 0 — WebXR audit

Audit only. No product code was changed. Stop here until the verdicts, the library list, and the section 9 answers are confirmed.

Checked against the code in `The Vaults of Corhaven.html` (the WebXR block starts at the `WebXR room` comment, about lines 8015–8694) and against Meta’s [Mixed Reality Support in Browser](https://developers.meta.com/horizon/documentation/web/webxr-mixed-reality/) plus the [WebXR Plane Detection](https://immersive-web.github.io/plane-detection/) and [Anchors](https://immersive-web.github.io/anchors/) modules. `marker-lab.html` is a symlink to the same file.

`docs/design-reference/` is not in the repo. The live tokens in `:root` match section 2 of [PLAN.md](PLAN.md) for steel, parchment, iron, bone, and pip. `--screen` (`#050608`) is not a token yet; the page background is `--bg`.

---

## 4.1 Answers

### Engine and rendering

**1. Which engine, and where is the renderer created?**

three.js **r128**, vendored at `The Vaults of Corhaven_files/three.min.js` (the build stamps `REVISION` as `"128"`). No Babylon, no bundler. The browser game is this one HTML file plus plain scripts.

The renderer is created in the `Renderer / scene` section:

```1719:1722:The Vaults of Corhaven.html
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
renderer.setClearColor(0x000000,0);
renderer.setPixelRatio(displayPixelRatio());
renderer.xr.setReferenceSpaceType('local-floor');
```

`alpha: true` and a clear alpha of `0` are already set, which is what passthrough needs. OrbitControls and cannon.js are vendored beside three.js. The only npm packages are `ws` and `ioredis`, used by the server.

**2. How is the HTML UI combined with the 3D scene? Is any of it visible in XR?**

The flat UI is DOM: title, Play, online lobby, HUD (`#tally`), heralds, toasts, dialogs. It is drawn by the browser on top of the canvas. An immersive session replaces that view with the XR framebuffer, so those elements are not visible in the headset.

Inside a session the only UI is two canvas-textured quads, both created in the WebXR block:

- `hud` — a 0.50 × 0.37 m plane, texture 1024×760. It shows the current player, the hint sentence, pending dice, and the seat list.
- `panel` — a 0.30 × 0.225 m plane, texture 1024×768. Board size, sound, exit, move board, play again.

`renderTurn()` already calls `paintViewHud()` and `paintXRPanel()`, so those quads refresh when the match UI refreshes.

**3. Units, board size, origin.**

The scene is in arbitrary board units, not meters. `W = 1.6`, `ARM = 4.8`, `HALF = 7.2`. The board spans `2 * HALF` = **14.4 units** across and sits in `tableRoot` at the origin, lying on the XZ plane. The camera starts about 24 units out, looking at `(0, 0, 0.9)`.

In a session the whole `tableRoot` is scaled so that 14.4 units become `boardCm` centimeters. The default is **58 cm** (`boardCm = 58`, slider range 12–110 cm, step 2). Scale is `(boardCm / 100) / (2 * HALF)`. A die is `DS = 0.35` units on a side, about 1.4 cm at the 58 cm board.

The plan’s 0.7 m board is larger than today’s default. See question 5 in section 9.

### XR session

**4. Where is the session requested, and with which features?**

`enterRoom()` (about lines 8657–8678). It tries three requests and keeps the first that succeeds:

| Try | Mode | Features |
|---|---|---|
| 1 | `immersive-ar` | **required** `hit-test`, `local-floor`; optional `hand-tracking` |
| 2 | `immersive-ar` | optional `hit-test`, `local-floor`, `hand-tracking` |
| 3 | `immersive-vr` | optional `local-floor`, `hand-tracking` |

Passthrough is the first choice. The first try can still fail on a browser that lacks hit-test or local-floor, because those two are **required**. The plan says every room feature stays optional.

Not requested today: `plane-detection`, `anchors`, `mesh-detection`.

`offerRoom()` probes support once, after the first paint, and only then unhides the buttons. On a Quest user agent it probes `immersive-ar`; elsewhere it probes `immersive-vr`. There is no `XR_ENABLED` flag. The new path is meant to live behind that flag; this existing block should stay until a later phase replaces it. Do not delete it without asking.

**5. Reference space.**

`renderer.xr.setReferenceSpaceType('local-floor')` at startup and again in `enterRoom()`. Hit-test poses are read in `renderer.xr.getReferenceSpace()`. If the granted space is not `local-floor`, three.js falls back on its own. The code does not check which space it actually got.

**6. Clear color, background, sky. Would it hide passthrough?**

The clear color is already transparent. On session start, `onXRStart()` hides the sky sphere, the star field, and the big round table mesh, and sets `scene.fog = null`. That is the right idea for passthrough.

The `immersive-vr` fallback does the same hiding, so a failed AR request leaves a black void, not the “simple dark room and a virtual table” Phase 1 asks for. Shadows stay on (map dropped to 1024). Pixel ratio and framebuffer scale are forced to 1.

**7. Session end, and the return to flat screen.**

`session` listens for `end` and calls `onXREnd()`. That releases held dice, cancels hit-test sources, hides the quads, rays, and hand outlines, restores sky, fog, table, gravity (`-30`), shadow size, pixel ratio, and OrbitControls, and snaps `tableRoot` back to identity at the origin. The flat board is visible again. Placement is not saved, so the next entry starts the placement flow over.

One side effect to keep in mind: if `enterRoom()` is pressed from the title screen or from local setup, it calls `beginLocal()` and starts a match before the session is up. Phase 1’s “Enter mixed reality” should not do that unless you want it to.

### Input

**8. How are controllers read, and which buttons do what?**

three.js `renderer.xr.getController` / `getControllerGrip`, plus the raw `XRInputSource` on `userData.inputSource`.

| Input | What it does now |
|---|---|
| Trigger (`selectstart` / `selectend`, also `gamepad.buttons[0]`) | Places the board while the reticle is up. Otherwise, on the right hand, summons both dice (local only) or calls `requestRoll()` (online). Releasing throws held dice. Also drags the size slider. |
| Left face button `buttons[4]` (X on Quest) | Toggles the settings quad. |
| Left stick X | Changes board size in centimeters. |
| Right stick X | Yaws the placed board. |
| Grip | Not used. |
| A, B, Y, menu | Not used. |
| Hands | If a hand is tracked, the ray hides and pinch replaces the trigger. Left pinch toggles settings. Right pinch summons dice or requests an online roll. |

There is no named action map, no handedness setting, and no button-hint labels. The plan’s map (grip grabs, A confirms, B backs, menu opens settings) does not match this.

**9. Ray and hits.**

Each controller has a gold line, 2.5 m long, along its target ray. `Raycaster` hits the settings quad, then pieces, dice, and move markers. While placing, a gold ring follows `frame.getHitTestResults`. If hit-test returns nothing, the ring is dropped on y = 0, 1.15 m in front of the head, which is a floor guess, not a detected plane.

Hand tracking uses the index fingertip and a proximity test (`nearestSelectable`) instead of the ray.

**10. Haptics.**

None. No `gamepad.hapticActuators` or `pulse` calls.

### Game integration

**11. How are dice rolled, and who decides the faces?**

cannon.js is already in the page. A static ground plane sits at `TILE_TOP`, and four invisible boxes ring the board so dice stay on it. Flat-screen gravity is `(0, -30, 0)` in board units. In XR, gravity becomes `-9.8 / scale` so a scaled board still falls like meters. Settle time is about **280 ms** of sleep (`rollState.still > 0.28`); a cocked face is one whose upward dot is under `0.93` (roughly 21° off vertical).

Three different roll paths:

| Path | Who picks the numbers | What the player sees |
|---|---|---|
| Flat local | `adaptRoll` in `lib/rules.js` (client) | `throwDice` plays a canned toss. If the values were chosen ahead of time, `steeredRoll` simulates the toss offline and rotates each die so the chosen face lands up. |
| Flat online | Server `roll()` in `server/game.js` | The client receives `vals` and plays the same steered toss. |
| Headset, local, board already placed | **The physics faces** | Grip is not the grab. The right trigger pulls both dice to the controller; release applies grip linear and angular velocity. `stepMotionRoll` reads `topFace` and calls `finishRoll`. This path does **not** go through `adaptRoll`. |
| Headset, online | Server, same as flat online | `canSummon()` is false when `NET.on`. The trigger calls `requestRoll()`. The player does not throw. |

`steeredRoll` is already the trick Phase 4 task 6 describes: simulate, then rotate the recording so the predetermined face is the one that lands up. It is used for flat and online playback. It is not used for a headset grab-throw, and nothing sends a throw recording to other clients.

**12. How does game state flow?**

There is no store and no event bus. The match is the mutable object `S` (phase, players, `cur`, `pending`, and the rest). Online connection state is `NET`. Refresh is imperative: `renderTurn()`, `herald()`, `toast()`, and `playEvent()` for server messages.

**Smallest adapter, not built:** keep `S` as the source of truth. The XR layer reads it. It does not own turns, dice values, or rules. Two hooks are enough, and both can be installed only while a session is running:

- `renderTurn()` already repaints the XR quads. A later HUD can refresh from the same call.
- Wrap `herald` and `toast` for the session so the 3D band and toasts hear the same calls the DOM hears. Unwrap on exit.

Do not add a new game store. Do not move rule checks into `src/xr/`.

**13. Turn track and notifications.**

The turn track is the DOM list `#tally`, filled by `renderTally()` from `S.players` and `S.cur`. A 3D chevron (`turnMark`) also floats over the active castle. Heralds and toasts are `herald()` / `toast()` into in-memory queues, then DOM nodes. Timing constants and the reduced-motion short-circuit live next to those queues (`motionReduced()` reads `prefers-reduced-motion`).

A 3D turn track and 3D banners can read the same `S` and the same two functions. They should not scrape the DOM.

**14. Who is authoritative online?**

The server. `requestRoll()` sends `{t:'roll'}`. `server/game.js` `roll()` draws the faces (including adaptive dice) and emits `{type:'roll', vals}`. Moves are `{t:'move'}` and the server checks them. A headset throw that invented its own faces would disagree with the server. That is why online XR currently refuses the grab and asks the server to roll.

Sending a release velocity and a recorded toss to other clients (Phase 4 task 6) is a **protocol change**. It needs a yes before any of that is built. See section 9.

### Performance

**15. Draw calls, triangles, textures, Quest frame rate.**

Not measured on a Quest 3S in this audit. No GPU capture was taken.

What the code does today, which is the risk:

- The board is many separate meshes (tiles, frame, castles, troops), not one merged static mesh.
- Soft shadows stay on in the headset, at 1024².
- The sky is a shader sphere (hidden in XR). Cloth, mist, and fate views add more transparent draws during a match.
- XR panel and HUD are canvas textures, redrawn when `renderTurn()` runs.
- `powerPreference: 'low-power'` is set for the flat page so a discrete GPU does not stall startup. Worth re-checking on device before changing it.

Phase 7 should measure before optimizing. Do not treat 72 fps as already met or already missed.

---

## 4.2 Classification

| Piece | Where | What it does now | Verdict | Why |
|---|---|---|---|---|
| Renderer, transparent clear, `local-floor` | `The Vaults of Corhaven.html` ~1719–1722 | three.js r128, clear alpha 0, reference space `local-floor` | **Keep** | Already what passthrough needs. |
| Sky, stars, fog, round table | ~1734–1741, 1887–1891; hidden in `onXRStart` ~8600–8642 | Flat scene dressing. Hidden for the session, restored on exit. | **Keep** | Right for AR. The VR fallback should later show a dark room instead of hiding these and leaving a void. |
| `enterRoom` session request | ~8657–8678 | Tries AR with required hit-test and local-floor, then AR with them optional, then VR. | **Rework** | Phase 1: one AR request, all room features optional, then a VR room that tells the player why. |
| Room buttons | `#btnXR`, `#btnXRTitle`, `#btnXRSetup`, `#btnXRHud`; wired ~8679–8694 | Hidden until a support probe. Label is already “Play in mixed reality”. From the title or local setup, entry also starts a local match. | **Rework** | Phase 1 button, secondary style, shown only when XR exists. Entering MR must not start a match by itself. |
| Hit-test reticle and `confirmPlace` | ~8045–8050, 8209–8214, 8259–8284 | Gold ring from controller hit-test. Trigger locks `tableRoot` to that pose. Fallback is y = 0 in front of the head. | **Rework** | Phase 2: plane outlines, ghost board, A to lock, pedestal if there is no surface. Placement is not saved. |
| Board scale `boardCm` | ~8016–8043, settings quad | Default 58 cm, continuous slider and stick. Scale also retunes cannon gravity. | **Rework** | Phase 2 wants about 0.7 m and a 70 / 100 / 130 toggle. Keep the gravity retune. |
| View HUD quad | ~8056–8154, `updateViewHud` ~8232–8237 | Canvas texture glued to the camera every frame (offset about 1.05 m). | **Replace** | Phase 5. Rigid head-lock. Replace with lazy-follow turn track, herald, and toasts. |
| Settings quad | ~8051–8194, `updateHandPanel` ~8239–8257 | Canvas texture on the left controller, or 0.85 m in front of the head if that controller is missing. Follows the head every frame in that fallback. | **Replace** | Phase 6. World-locked settings panel. X toggles it today; the plan uses the menu button. |
| Controller ray and `select` | ~8419–8430, `onSelect` ~8391–8407 | Gold ray. Trigger selects, places, summons dice, or requests an online roll. | **Rework** | Phase 3. Steel ray, notch reticle, action map, haptics. Hide the ray while dice are held. |
| Hand outlines and pinch | ~8432–8594 | Joint lines, pinch to press, summon, or toggle settings. | **Keep** | Phase 8, not launch. Do not delete it, and do not build on it, until question 4 is answered. |
| Local grab-throw (`summonDice`, `releaseHeld`, `motionRoll`) | ~8306–8365, `stepMotionRoll` ~4282–4294 | Right trigger summons both dice; release applies controller velocity; faces come from physics. Online skips this. | **Rework** | Phase 4. Grab moves to grip. Online must stay server-authoritative (section 9). Local throws currently skip adaptive dice. |
| `throwDice` / `steeredRoll` / cannon world | ~1746–1764, 4158–4238 | Physics toss, offline sim, rotate dice so a chosen face lands up. Rails already keep dice on the board. | **Keep** | This is the fairness playback Phase 4 task 6 describes. Call it. Do not add a second physics engine. |
| `S`, `renderTurn`, `herald`, `toast` | `renderTurn` ~4083; notices ~3476–3613 | The match and the two notification channels. | **Keep** | XR subscribes. Adapter is the two hooks in answer 12. |
| DOM turn track `#tally` and castle chevron | ~1029, `renderTally` ~4031, `turnMark` ~4064 | Flat HUD and an in-world arrow over the active yard. | **Keep** | Flat screen stays. The 3D track in Phase 5 is a second view of the same data. |
| Keyboard hints hidden while presenting | `showKeyTags` path ~7292, and the early returns around 3750, 7335, 7512, 7597 | Flat key hints stay off during a session. Resize and orbit also bail out while presenting. | **Keep** | Phase 3 replaces them with controller labels inside XR only. |

---

## 4.3 Gap checklist

- [ ] **Session is `immersive-vr`, not `immersive-ar`.** Not the case. The first request is `immersive-ar`. `immersive-vr` is only the last fallback, and that fallback has no virtual room. The real gap is the required `hit-test` and `local-floor` on try 1, and the missing optional room features.
- [ ] **Opaque clear color or sky hides the room.** Clear is already transparent, and the sky, stars, fog, and round table are hidden on entry. They come back on exit. Confirm on a headset that nothing else (fog leftover, an opaque mesh parented to the camera) still covers passthrough.
- [ ] **Board is stuck at a fixed virtual pose.** Not the case. Hit-test placement exists. It is not remembered, it does not use planes or anchors, and the miss fallback is the floor in front of the player.
- [x] **Menus are HTML, or one screen-locked quad.** HTML overlays are invisible in the session. In-session UI is two canvas quads. The view HUD is parented to the head every frame. The settings quad follows the head when the left controller is missing.
- [x] **HUD is rigidly head-locked.** `updateViewHud` copies the XR camera position and quaternion every frame.
- [ ] **Dice are only a random number plus an animation.** Half true. Flat and online rolls are a physics animation steered to faces chosen by `adaptRoll` (local) or the server (online). A local headset throw is a real cannon toss, and those faces count. An online headset throw does not exist: the trigger asks the server to roll.
- [x] **No controller button hints.** The HUD shows one sentence (“Point at a table…”, “Press the trigger…”). Nothing floats on the buttons.
- [x] **XR text is canvas textures.** Both quads are `CanvasTexture`. There is no SDF text. Flat UI text is DOM, which is fine on a monitor and useless in the session.
- [x] **The 3D session does not honor reduced motion.** `prefers-reduced-motion` shortens heralds, toasts, and several flat animations. The XR summon tween, the head-locked HUD, and the physical throw do not check it.

---

## 4.4 Libraries

Already in the repo, and the ones to keep:

| Need | Already here | Proposal |
|---|---|---|
| 3D engine | three.js r128, no build step | Stay on r128 for Phase 1. A three upgrade is a dependency change and would touch the whole board. Ask first. |
| Physics | cannon.js (`window.CANNON`), plus `steeredRoll` | **No new physics library.** Phase 4 extends this world: table plane from the detected surface, walls 10 cm out in room scale, grip velocity into the existing bodies. |
| WebXR session | `renderer.xr` in the HTML file | New code in `src/xr/` as classic scripts the HTML loads only when `XR_ENABLED` is on. No bundler. |

Proposed, and **not installed** until you approve them (section 9, question 6):

| Need | Proposal | Why this and not a package yet |
|---|---|---|
| Room planes, anchors, hit-test | **Raw WebXR** in `src/xr/room/`. No Reality Accelerator Toolkit. | RAT is an npm package aimed at current three.js and a bundler. This game has neither. Meta’s own session APIs are enough for planes, hit-test, anchors, and `initiateRoomCapture()`. |
| 3D panels, buttons, banners | **Our own meshes** in `src/xr/ui/`, using the steel tokens. No three-mesh-ui. | A UI kit would invent its own look. Section 2 already specifies the rod, notch, banner, and sweep. |
| SDF text | **troika-three-text**, vendored as a browser build, only if you approve the dependency. | Canvas text at 1.6 m will go soft, which is why the plan asks for SDF. Troika is the usual three.js SDF text. It may not love r128, and it is a new file in the repo. If you say no, Phase 1 can ship the “Corhaven” panel with a high-resolution canvas and swap in SDF before Phase 6, when body text has to be readable. |
| Desktop room testing | Meta Immersive Web Emulator (browser extension). | Not a project dependency. Use it for Phase 1 acceptance on desktop. |
| KTX2, foveation | Nothing now. | Phase 7, after a real Quest trace. three r128 can set `fixedFoveation` on the session if the browser exposes it. Confirm on device before relying on it. |

### Platform facts checked for this audit

From Meta’s mixed-reality page and the plane-detection spec, as of this writing:

- Passthrough is `immersive-ar`, and the framebuffer must clear transparent. Meta’s page still describes Quest 2 passthrough as grayscale and Quest Pro as color. It does not mention Quest 3S by name. **Color passthrough on a 3S still needs a headset check in Phase 1.**
- `session.initiateRoomCapture()` is the real name. It can be called **once per session**. Planes are empty at startup; Meta says wait 2–3 seconds before deciding the room is unscanned. The spec rejects a second call with `InvalidStateError`.
- Meta’s older sample reads `session.detectedPlanes`. The current plane-detection spec puts the set on **`frame.detectedPlanes`**. Phase 1 should read the frame set and fall back to the session set if the frame set is missing. Confirm which one Quest Browser actually fills.
- Meta’s sample requests `plane-detection` as a **required** feature. This plan asks for it **optional**, so a missing feature does not kill the session. Follow the plan.
- Persistent anchors: `createAnchor`, then `requestPersistentHandle`, restore with `restorePersistentAnchor`. Meta documents a cap of **8 persistent anchors per site**, and none in private browsing.
- That same Meta page does **not** document `mesh-detection` or table labels. Do not block Phase 2 on mesh labels. Feature-detect `mesh-detection`. If it is absent, the picker uses horizontal planes only.

---

## 4.5 Risks

- The XR code is inside the 8,800-line game file, and `renderTurn()` already calls into it. New modules must not run unless a session is up, or the flat frame loop changes.
- `enterRoom()` can start a local match as a side effect. Easy to ship that into Phase 1 by accident.
- Local headset throws ignore `adaptRoll`. Flat local rolls use it. Online rolls use the server. Those three will disagree until Phase 4 and section 9 are settled.
- Scaling the board also scales cannon gravity. A new scale toggle has to keep that, or dice will float or slam.
- Kingdom cloth in section 2 (`#D43F3C`, `#7B9953`, `#DD9E40`, `#508FC7`) does not match the board’s `HOUSES` colors (`#9E1B18`, `#54673B`, `#BD7811`, `#356590`). Banners in `assets/banners/` use the section 2 colors. 3D kingdom highlights should follow the banners, not retint the board pieces, unless you want the pieces changed too. That would be a visible flat-screen change. Ask before doing it.
- Design reference HTML is not in the repo. Phase 6 needs those pages, or the port will drift.
- Quest frame rate is unknown. Shadows and per-tile meshes may miss 72 fps once banners and glows are added. Measure in Phase 1 on device before adding more transparent layers.
- Hand-tracking code is large and out of scope. Leaving it in place is safe. Deleting it is not, until you say so.

---

## 9. Open questions

These are not decided.

1. **Online dice fairness.** Phase 4 task 6 matches code that already exists (`steeredRoll`): server picks the faces, the throwing client simulates, rotates the dice, plays the recording, and would send that recording to everyone else. Sending it is a new WebSocket payload. Approve that, or pick another approach. Until then, online XR should keep calling `requestRoll()`.
2. **Mixed matches.** The plan assumes a flat-screen player and a headset player can sit in the same room. Today that already works, because the headset does not throw online: both clients play the server’s `vals`. A real throw needs the recording from question 1, or the flat client has nothing to play. Confirm mixed matches stay allowed.
3. **Redeem in XR.** The plan hides Redeem and treats it as phone-only. Confirm that, or ask for an “open on your phone” line on the 3D title screen.
4. **Hand tracking.** The plan puts it in Phase 8. The current pinch-to-roll path is already shipped. Confirm launch does not need hands, and that the existing hand code stays until Phase 8 rather than being removed.
5. **Board scale.** The plan’s default is about **0.7 m** across. The shipped default is **58 cm**, on a slider from 12 cm to 110 cm. Is 0.7 m the new default, or should it stay near 58 cm?
6. **Libraries.** Please approve or reject, before anything is added:
   - No new physics library (keep cannon.js).
   - No Reality Accelerator Toolkit and no three-mesh-ui (raw WebXR and our own panels).
   - SDF text: allow a vendored troika-three-text, or stay on canvas text through Phase 1.
   - No three.js upgrade and no bundler in Phase 1.

---

## Acceptance

Phase 0 is done when you have read this file and confirmed the verdicts and the library list. Phase 1 does not start until then, and not until the section 9 answers you care about for that phase are settled. Questions 1 and 2 can wait until Phase 4. Questions 5 and 6 block Phase 1 if the panel’s text engine or the default board size has to be chosen first. Question 6’s “no new libraries in Phase 1” path does not block a steel panel with canvas text.
