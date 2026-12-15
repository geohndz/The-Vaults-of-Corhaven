# Corhaven: Mixed Reality on Meta Quest 3S

Implementation plan for an AI coding agent. Read this whole file before writing code.

The working copy of this plan is this file. Phase 0 output is [AUDIT.md](AUDIT.md).

---

## 0. How to work through this plan

- Work **one phase at a time, in order**. Each phase ends with **acceptance checks**. Don't start the next phase until every check passes and the human has confirmed on a headset.
- **Phase 0 is an audit, not code.** Its output is `docs/vr/AUDIT.md`. Stop after writing it and wait for the human to review.
- **Never break the flat-screen game.** All mixed reality work lives behind a feature flag (`XR_ENABLED`) and in its own modules. PC and tablet players must see no change unless they enter mixed reality.
- **Keep changes small and reviewable.** One feature per pull request or commit series, with a short summary of what changed and how to test it.
- **Ask before:** adding a dependency, changing the network protocol, changing game rules, or deleting existing XR code. See section 9 for the open questions you must raise.
- **Verify platform facts** against Meta's current WebXR documentation before relying on them. Browser support changes, and this plan was written from documentation available at the time.
- **Match the design system.** The visual language is already defined. Reuse its tokens, shapes and timings rather than inventing new ones (section 2).

---

## 1. Goal

Turn the existing WebXR support into a **mixed reality** experience on **Meta Quest 3S** in the Meta Quest Browser, using passthrough:

| What | Examples | Placement rule |
|---|---|---|
| **World-locked** | Title screen, Play tabs, mode cards, kingdom cards and skins, settings, loading screen, leave dialog | Floats in the room and stays where it was placed. Doesn't move with the head. |
| **Surface-anchored** | The board | Sits on a real table, chosen by the player, and is remembered between sessions. |
| **Lazy-follow** | Turn track, notification banners (herald band and tab toasts) | Stays in view, but only catches up after the head turns past a threshold, then glides. Never rigidly head-locked. |
| **Controller-attached** | Button hint labels, laser pointer, dice in hand | Rides on the controllers. |

Interaction:
- **Dice are thrown physically** with the controllers: grab, throw, they roll on the board.
- **Menus and options** are used with the laser pointer and controller buttons.
- **Button hints float above the physical buttons** they refer to, and change with context.

Out of scope for now: hand tracking (planned as a later phase), other headsets, phone support.

---

## 2. Design system reference

The flat-screen UI was designed as a set of reference pages. Ask the human to copy them into `docs/design-reference/` if they aren't already in the repo. They're the source of truth for look and motion:

| File | Covers |
|---|---|
| `button-system.html` | Tokens, tabs, buttons, segmented controls, key hints, the notch |
| `card-system.html` | Mode card (banner card): rod, banner, states, motion |
| `kingdom-card-skins.html` | Kingdom card, Human/Computer toggle, Change skin flip, skin grid |
| `turn-track.html` | Turn track, "You" tag, local and online versions, turn-change motion |
| `notification-system.html` | Herald band (main events) and tab toasts (secondary), routing rules |
| `loading-thornwald.html` | Loading screen |
| `leave-match.html` | Leave dialog |
| `name-screen.html` | Name entry |

### Tokens to port into 3D

| Token | Hex | Use |
|---|---|---|
| `--screen` | `#050608` | Panel backgrounds (at 85–95% opacity in MR) |
| `--iron` | `#14181E` | Notch core, dark fills |
| `--leather` / `--leather-2` | `#2C333C` / `#3E4854` | Slate fill gradient (selected states) |
| `--gold` | `#9AABBC` | Steel: borders, rules, the rod |
| `--gold-bright` | `#E6EDF4` | Steel bright: titles, edges, focus, notch |
| `--parch` / `--parch-dim` | `#E8EEF4` / `#A9B6C4` | Body text |
| `--bone` | `#E4E7EC` | Emblems on banners |
| `--pip` | `#7A1A14` | "New" badge only |
| Mode colors | Crucible `#DC742A`, Gauntlet `#3BAC98`, Classic `#7D5E9E` | Mode banners only |
| Kingdom cloth | Emberhold `#D43F3C`, Thornwald `#7B9953`, Solmere `#DD9E40`, Tidereach `#508FC7` | Kingdom banners, glows, troop pips |

Rules that carry over:
- Mode and kingdom colors appear only on banners, kingdom glows and kingdom-specific highlights. Everything else is steel.
- Motion: `120ms` (press), `200ms` (color/border), `380ms` (sweeps), `280ms` with an overshoot ease (notch pop). Ease-out `cubic-bezier(.3, .8, .4, 1)`, pop `cubic-bezier(.3, 1.6, .5, 1)`.
- Respect a **reduced motion** setting: no sway, no spins, instant state changes.

### Shapes in 3D

| 2D element | 3D version |
|---|---|
| Rod | A thin metal bar (steel material, slight bevel) with diamond end caps |
| Notch | A small diamond prism, emissive core in Steel bright |
| Banner | A cloth plane with a ragged hem (alpha texture or mesh cut), slight vertex sway |
| Slate fill sweep | A panel quad whose fill grows via a shader uniform or scale |
| Glow | Emissive plus an additive soft sprite behind the object, not a post-processing bloom |

---

## 3. Platform notes (verify before relying on them)

- **Passthrough:** request the session in `"immersive-ar"` mode. The renderer must clear to a **transparent** background, or the room won't show through.
- **Room features:** request as **optional** features: `"plane-detection"`, `"anchors"`, `"hit-test"`, `"mesh-detection"`, `"local-floor"`. Never make them required, or the session fails on devices or browsers without them.
- **Detected planes** come from the player's Space Setup. They may take a couple of seconds to appear after the session starts. If none appear, the Quest browser offers a way to launch Space Setup from inside the session (`session.initiateRoomCapture()` in Meta's documentation). Confirm the exact name and the once-per-session limit.
- **Mesh detection** can return labeled objects such as tables, which is useful for suggesting a surface.
- **Persistent anchors** keep a real-world position across sessions. Store their IDs so the board can return to the same table.
- **Development tools:** Meta's Immersive Web Emulator browser extension (desktop testing with emulated room planes and anchors) and the Reality Accelerator Toolkit (helpers for planes, anchors and hit tests in three.js). Check whether they fit the existing stack before adding them.
- **Quest 3S controllers** have trigger, grip, thumbstick, A/B (right) and X/Y (left), plus a menu button on the left. The Meta button on the right is reserved by the system.

---

## 4. Phase 0: Audit the existing WebXR code (no code changes)

**Goal:** understand what's there before changing anything. Produce `docs/vr/AUDIT.md` and stop.

### 4.1 Questions to answer

Engine and rendering:
1. Which 3D engine and version renders the board (three.js, Babylon.js, other)? Where is the renderer created?
2. How is the HTML UI combined with the 3D scene today? Is any of it visible inside an XR session?
3. What units does the scene use? How big is the board in those units, and where does it sit relative to the origin?

XR session:
4. Where is the session requested? Which mode (`immersive-vr` or `immersive-ar`) and which features (required vs optional)?
5. Which reference space is used (`local`, `local-floor`, `bounded-floor`)?
6. What's the clear color, background or skybox? Would it hide passthrough?
7. What happens on session end, and on returning to flat screen?

Input:
8. How are controllers read (engine helpers or raw `XRInputSource`/`gamepad`)? Which buttons do what?
9. Is there a ray or pointer? How does it hit UI or the board?
10. Are haptics used?

Game integration:
11. How are dice rolled today: random number, animation, physics? Where is the result decided, on the client or the server?
12. How does game state flow? Is there a single store or event bus the XR layer can subscribe to?
13. How do the turn track and notifications get their data? Can the 3D versions reuse it?
14. In online play, who is authoritative for dice and moves?

Performance:
15. Draw calls, triangle count and texture sizes for the board. Current frame rate on the Quest 3S, if measurable.

### 4.2 Classify every XR-related piece

For each file or feature found, add a row to this table in `AUDIT.md`:

| Piece | Where (file:lines) | What it does now | Verdict | Why |
|---|---|---|---|---|
| e.g. session request | `src/xr/session.js:12–40` | Requests `immersive-vr` with `local-floor` | **Rework** | Needs `immersive-ar` and optional room features |

Verdicts:
- **Keep:** works and fits the plan as is.
- **Rework:** right idea, needs changes. Say which.
- **Replace:** doesn't fit the plan. Say what replaces it, and in which phase.
- **Remove:** no longer needed.

### 4.3 Likely suspects

Check these in particular. They are the most common gaps when moving from basic VR support to mixed reality:

- [ ] Session is `immersive-vr`, not `immersive-ar` (no passthrough).
- [ ] Opaque clear color, skybox or room environment hides the real room.
- [ ] Board is placed at a fixed position in the virtual world instead of on a real surface.
- [ ] Menus are HTML (invisible in an immersive session) or a single flat screen-locked quad.
- [ ] HUD elements are parented to the camera (rigid head-lock), which is uncomfortable.
- [ ] Dice are a random number with an animation, not physical.
- [ ] No controller button hints. Hints are keyboard-based.
- [ ] Text is rendered as canvas textures (blurry at distance) instead of signed-distance-field text.
- [ ] No reduced-motion handling in the 3D scene.

### 4.4 Output

`docs/vr/AUDIT.md`, containing:
1. Answers to the questions in 4.1.
2. The classification table from 4.2.
3. The checklist from 4.3, ticked or unticked, with notes.
4. A **recommended library list** for the engine found, for: 3D UI panels, SDF text, physics, and WebXR room features. Say which ones are already installed.
5. **Risks and questions** for the human.

**Acceptance:** the human has read `AUDIT.md` and confirmed the verdicts and library choices.

---

## 5. Architecture

Build these as separate modules under `src/xr/`, so the flat-screen game never imports them.

```
src/xr/
  session/        Start/end the session, feature detection, fallbacks
  room/           Planes, meshes, hit tests, anchors, surface picking
  spaces/         The four placement behaviors (section 5.1)
  input/          Action mapping, laser pointer, haptics, button hints
  ui/             3D design system: panel, text, button, segmented, card, banner, rod, notch, toast, herald
  screens/        3D versions of each screen, driven by existing game state
  dice/           Physical dice: grab, throw, physics, result
  hud/            Turn track and notifications in 3D
  settings/       XR-only settings (seated mode, handedness, comfort)
```

### 5.1 Placement behaviors

Write each as a reusable component that any object can use:

| Behavior | Contract |
|---|---|
| `WorldLocked` | `placeInFrontOfViewer({ distance, heightOffset, pitch })` once when shown. After that, never moves unless `recenter()` is called. |
| `SurfaceAnchored` | Holds a WebXR anchor. Updates its pose from the anchor every frame. Supports `save()` to a persistent anchor and `restore(id)`. |
| `LazyFollow` | Holds a target offset in head space (distance, yaw, pitch). Each frame, if the angle between the current and target direction exceeds `deadzoneDeg`, move toward the target with smoothing (time constant `followSeconds`). Always face the viewer (billboard around the vertical axis only). |
| `ControllerAttached` | Parents to a controller's grip or ray space with a local offset. Hides when the controller is lost. |

Defaults (tune on device):

| Setting | Default |
|---|---|
| World-locked menu distance | 1.6 m |
| World-locked menu height | Eye height minus 0.1 m, tilted up 5° toward the viewer |
| Lazy-follow deadzone | 25° horizontal, 15° vertical |
| Lazy-follow time constant | 0.35 s |
| Herald band distance | 2.0 m |
| Toast position | 1.6 m, 28° to the right, 8° above eye line |
| Turn track | 1.6 m, centered, 18° above eye line, or above the board's far edge (setting) |

### 5.2 State

The XR layer **subscribes** to existing game state. It doesn't own game logic. If no single store or event bus exists, propose the smallest adapter in `AUDIT.md` before building one.

### 5.3 Input actions

Map raw controller input to named actions once, in `input/actions`. Everything else listens for actions, never raw buttons:

| Action | Default binding (right-handed) |
|---|---|
| `point` | Laser ray from the dominant controller |
| `select` | Trigger on the dominant controller |
| `grab` | Grip (either controller) |
| `confirm` | A |
| `back` | B |
| `navigate` | Thumbstick (left/right/up/down, with a repeat delay) |
| `settings` | Menu button (left controller) |
| `recenter` | Hold B for 1 second |
| `secondary` | X / Y (context-dependent, e.g. "Change skin") |

Left-handed mode swaps the dominant controller and mirrors A/B with X/Y.

---

## 6. Phases

### Phase 1: Mixed reality session foundation

**Goal:** enter passthrough, see the real room, see one steel panel floating in it.

Tasks:
1. Request `immersive-ar` with optional `plane-detection`, `anchors`, `hit-test`, `mesh-detection`, and the `local-floor` reference space.
2. If `immersive-ar` isn't supported, fall back to `immersive-vr` with a simple dark room and a virtual table, and tell the player in a world-locked panel.
3. Set the renderer to clear transparent while in AR. Disable or hide skyboxes and environment geometry.
4. Add an **"Enter mixed reality"** button to the flat-screen UI, using the existing secondary button style. Show it only when XR is supported.
5. Build the first two 3D design system pieces: **Panel** (rounded slate rectangle, 1 px steel edge) and **Text** (SDF text in the display and UI fonts). Show one world-locked panel reading "Corhaven" at 1.6 m.
6. After about 3 seconds, if no planes were detected, show a world-locked prompt: "Set up your space so Corhaven can find a table", with a button that starts Space Setup if the browser offers it.

Acceptance:
- [ ] On the Quest 3S, entering shows the real room in color with the panel floating in it.
- [ ] Turning the head: the panel stays put.
- [ ] Exiting returns to the flat-screen game unchanged.
- [ ] On a desktop browser with the emulator, the same flow works.
- [ ] Flat-screen play is unchanged with `XR_ENABLED` off.

### Phase 2: Board on a real surface

**Goal:** the player puts the board on their table, and it's there next time.

Tasks:
1. **Surface picker.** Show detected horizontal planes between 0.5 m and 1.2 m high as soft steel outlines. If mesh detection labels something as a table, highlight it first.
2. **Placement reticle.** A ring with a notch in the center follows the hit test along the pointed surface. Trigger places a ghost board. The thumbstick rotates it, and grip-drag slides it. A confirm button (A) locks it.
3. **Scale.** The board should be about 0.7 m across at real size. Offer a scale toggle (70%, 100%, 130%) in XR settings for small tables.
4. **Anchor.** On confirm, create an anchor at the board's pose and save it as a persistent anchor. Store its ID with a "room fingerprint" (the count and rough sizes of detected planes) in local storage.
5. **Restore.** On the next session, try the stored anchor. If it resolves, place the board there and show "Board placed on your table. Move it?" with a Move button. If it fails, return to the picker.
6. **Fallback.** If there are no planes or the player chooses it, place a virtual pedestal at waist height (0.9 m) 0.6 m in front of the player.
7. **Grounding.** Add a shadow-catcher material under the board, so it looks like it rests on the table. Keep it subtle.
8. **Loading screen hook.** The board placement step happens during loading. Begin only appears once the board is placed and the match has loaded.

Acceptance:
- [ ] The board sits on the table and stays there when walking around it.
- [ ] Leaving and re-entering puts it back on the same table.
- [ ] Pedestal fallback works with Space Setup cleared.
- [ ] No visible drift after 5 minutes of play.

### Phase 3: Input, pointer and button hints

**Goal:** everything can be pointed at and used, and the controllers say what their buttons do.

Tasks:
1. Implement the action map from section 5.3, including left-handed mode.
2. **Laser pointer.** A thin steel line from the dominant controller, ending in a small notch-shaped reticle on whatever it hits. Hide the ray while holding dice.
3. **Hover and press.** Pointing at a 3D button gives it the hover state from the button system. The trigger gives the pressed state. Add a short haptic tick on hover enter and a stronger one on select (if haptics are available).
4. **Button hint labels.** Small steel labels float about 2 cm above each relevant physical button, using the key-hint style: a keycap-like letter plus a word, e.g. `A  Select`, `B  Back`, `☰  Settings`.
   - Position them from the controller model's button nodes (input profile models) if available, otherwise from fixed offsets per button.
   - Labels face the viewer and fade in when the controller is raised toward the face.
   - Each screen declares its **hint set**. Only the buttons that do something on the current screen are labeled.
5. Remove the keyboard key hints from 3D screens. The controller labels replace them.

Acceptance:
- [ ] Every interactive element on every ported screen can be used with pointer and trigger.
- [ ] Labels match what the buttons actually do on each screen.
- [ ] Left-handed mode works end to end.

### Phase 4: Physical dice

**Goal:** the player grabs the dice, throws them onto the board, and the result counts.

Tasks:
1. **Physics.** Add a physics engine (propose one in `AUDIT.md`). Colliders: the board's surface and rim, the table plane (from plane detection or the pedestal), and invisible walls 10 cm outside the board so dice can't leave.
2. **Grab.** When it's the player's turn to roll, the dice float above the player's side of the board with a soft glow in their kingdom color. Grip picks them up and they follow the controller.
3. **Throw.** On release, apply the controller's linear and angular velocity, clamped to sensible limits. Add a haptic pulse on release and small ones on each bounce.
4. **Settle.** The roll ends when both dice are still for 300 ms. Read the result from the face pointing most upward. If a die lands tilted (no face within 20° of up), re-throw it automatically with a small nudge.
5. **Result.** Feed the result into the existing game flow, so notifications and the turn track react as they do today.
6. **Fair online rolls (decide with the human first, see section 9).** Recommended approach:
   - The server decides the values, as it presumably does today.
   - When the player releases, run the throw's physics **ahead of time** in a quick offline simulation, using the release velocity, to find which face of each die lands up.
   - Rotate each die's starting orientation so that face becomes the server's value, then play back the recorded motion.
   - Send the release velocity and the recording to the other players, so everyone sees the same throw.
   - This keeps throws physical and fair without needing identical physics on every device.
7. **Flat-screen players** in the same online match see the throw played back on their board.
8. **Reduced motion:** dice drop into place with a short settle instead of a full throw.

Acceptance:
- [ ] Throws feel physical: soft throws roll a little, hard throws tumble and bounce off the walls.
- [ ] Dice never fall through the table or leave the board area.
- [ ] Online, every client sees the same throw and the same result, and it matches the server.

### Phase 5: Turn track and notifications (lazy-follow HUD)

**Goal:** the turn track and both notification channels stay in view without being glued to the head.

Tasks:
1. Build `LazyFollow` (section 5.1) and expose its settings for tuning.
2. **Turn track in 3D.** Port `turn-track.html`: the steel line, diamond portraits, "Next", the "You" tag, local vs online text, and the turn-change motion (slide, spin, bursts, shards). Default position from section 5.1, with a setting to place it above the board instead.
3. **Herald band.** Port the main notification: a wide translucent dark band with steel lines and the notch, title letters rising, about 2 m out and centered. Approximate the dim-the-board effect with a translucent dark overlay sphere at 30–40% opacity. Passthrough pixels can't be darkened directly.
4. **Tab toasts.** Port secondary notifications to the right of view, stacking downward, with the slide, sweep, diamond spin and timer line.
5. **Routing.** Keep the same rules as `notification-system.html`: main events queue, toasts stack up to three, and toasts wait for a landing herald's title.
6. **Spatial audio.** Add a short sound on each notification, positioned at the notification.
7. **Never block the dice.** While dice are held or rolling, push toasts further to the side and delay heralds until the dice settle.

Acceptance:
- [ ] Looking around the board, the HUD stays readable and catches up smoothly without jitter.
- [ ] No notification covers the board or the dice during a roll.
- [ ] A sample round matches the timing of the flat-screen notification system.

### Phase 6: Menus and screens (world-locked)

**Goal:** every pre-match screen exists in 3D, floating in the room.

Port in this order, reusing the 3D design system:
1. **Title screen.** The Corhaven logo and the four kingdom banners as cloth, with Play, Redeem (hidden in XR, phone-only) and About.
2. **Play tabs and mode cards.** The tab row as 3D tabs (fill sweep, notch). The three mode cards on a gentle arc (radius about 1.8 m), each turned to face the viewer, with real banner cloth, the hover lift and the Create room button sliding up on hover.
3. **Kingdom select (local and online).** Four kingdom cards on the arc. The Human/Computer segmented control, the player count picker, Start match and Leave room.
4. **Change skin.** A real 3D flip to the skin grid, selection glow, and the new skin arriving.
5. **Loading screen.** A large curved panel (about 2.4 m wide at 2 m) with the splash art, kingdom pennant, mode banner, players and progress. The board placement step from Phase 2 happens here.
6. **Settings.** Opened with the menu button, as a world-locked panel in front of the player. It includes the XR settings (section 6, Phase 7).
7. **Leave dialog.** The herald-band style dialog, with Stay as primary.

For each screen:
- Place it with `WorldLocked` when it opens. The recenter action moves it in front of the player.
- **Text size:** body text at least 2 cm tall per meter of distance (about 3.2 cm at 1.6 m), titles at least double. Avoid thin italic text below that size; switch to the regular weight in XR if needed.
- Every interactive element needs a hit area at least 4 cm across.
- Keep the same motion timings as the flat-screen version.

Acceptance:
- [ ] The full flow works in mixed reality without taking the headset off: title, mode, kingdom, loading, board placement, match, leave.
- [ ] All text is readable at the default distance.
- [ ] Recenter works on every screen.

### Phase 7: Comfort, accessibility and performance

Tasks:
1. **XR settings:** seated mode (lowers all placements by the seated eye height difference), handedness, HUD follow speed, turn track position, board scale, reduced motion, haptics on/off, notification sound volume.
2. **Performance budget on Quest 3S:** a steady 72 fps minimum (90 if achievable). Measure, then reduce: compress textures (KTX2), merge static board meshes, limit transparent overdraw (banners, bands, glows), enable fixed foveation, and use dynamic resolution if the engine supports it.
3. **Comfort:** no forced camera movement; fades rather than flashes; no rigidly head-locked content.
4. **Accessibility:** captions for any spoken audio, colorblind-safe kingdom indicators (emblem plus color, never color alone), and every controller action reachable with one hand in a later pass.

Acceptance:
- [ ] Frame rate holds through a full 4-player match, including rolls and heralds.
- [ ] A seated player can complete a match comfortably.

### Phase 8 (later): Hand tracking

Pinch to select, grab dice with the hand, and button hints shown as gesture hints. Plan it after Phase 7 ships.

---

## 7. Testing

- **Desktop:** use the Immersive Web Emulator for the session flow, plane picking and anchors.
- **On device:** serve over HTTPS on the local network and debug remotely from a desktop browser with the headset connected by USB.
- **Every phase:** re-run the flat-screen flow (title → match → leave) on desktop to catch regressions.
- **Write down a manual test script** per phase in `docs/vr/TESTING.md`, so the human can repeat it on the headset.

---

## 8. Definition of done

- A player can put on a Quest 3S, open Corhaven in the browser, enter mixed reality, and play a full match: menus floating in their room, the board on their table, the HUD following comfortably, and dice thrown by hand.
- The flat-screen game on PC and tablet is unchanged.
- `docs/vr/` contains `AUDIT.md`, `TESTING.md`, and a short `ARCHITECTURE.md` describing the modules in section 5.

---

## 9. Open questions for the human

Raise these in `AUDIT.md`. Don't decide them yourself:

1. **Online dice fairness:** approve the approach in Phase 4, task 6, or choose another.
2. **Mixed matches:** can flat-screen and mixed reality players join the same online match? (The plan assumes yes.)
3. **Redeem in XR:** keep it hidden (phone-only), or show an "open on your phone" note?
4. **Hand tracking:** confirm it's a later phase, not needed at launch.
5. **Board scale:** is about 0.7 m across right for your table, or should the default be smaller?
6. **Libraries:** approve the libraries proposed in the audit before installing any.
