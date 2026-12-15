# Headset checks

Run the flat-screen pass on every phase: title, start a local match, leave, back to the title. That path must look the same with `XR_ENABLED` off.

The new mixed-reality path stays off unless the page is opened with `?xr=1`, or `localStorage.XR_ENABLED` is `"1"`.

## Phase 1 — session and one panel

Flag off (normal address):

1. Open the game. The title shows Play, Redeem, and About. There is no "Enter mixed reality" button.
2. Start a local match and leave it. The board, menus, and dice match the build from before this phase.

Flag on (`?xr=1`), desktop without a headset:

1. If the browser has no WebXR session, the new button stays hidden and the title is otherwise unchanged.
2. With the Immersive Web Emulator installed, reload `?xr=1`. "Enter mixed reality" appears on the title, in the secondary button style.
3. Press it. You get a dark stand-in room, a small table in front of you, and a steel panel reading "Corhaven" plus a line that this browser has no passthrough. Turning your head leaves the panel where it was placed.
4. Exit the session (emulator stop, or the browser's exit). The flat title is back. The board is the normal one, not scaled or moved.

Flag on, Quest 3S in the Quest Browser, served over HTTPS:

1. The title shows "Enter mixed reality". Press it. You see your room in color, and a steel panel reading "Corhaven" about 1.6 m in front of you, slightly below eye level. It does not follow your head.
2. The game board is hidden during this session. Sky and the round table are hidden. Exit returns them.
3. Wait about 3 seconds. If Space Setup has no planes, a second panel asks you to set up your space, with "Set up space" when the browser offers room capture. Point a controller and pull the trigger on that label. Room capture starts once. A second press does nothing (the browser allows it once per session).
4. If planes already exist, that prompt does not appear.
5. Exit. Flat-screen play is unchanged: title, a local match, leave.

Phase 1 on a headset is still open. Phase 2 is in the build anyway: the placement step replaces the idle “Corhaven” panel once the session starts.

## Phase 2 — board on a surface

Flag off: same flat-screen pass as Phase 1. The board scale stays 1. Gravity stays the flat value.

Flag on, desktop without a headset:

1. Reload `?xr=1`. With no WebXR session, “Enter mixed reality” stays hidden. The title is unchanged.
2. In the console, `CorhavenXR.placement.boardMeters(1)` is `0.7` (100%). `boardMeters(0)` is `0.49` (70%). `boardMeters(2)` is `0.91` (130%).

Flag on, Immersive Web Emulator or Quest 3S:

1. Enter mixed reality. The real board stays hidden. A steel panel says to point at a table. Horizontal planes between 0.5 m and 1.2 m show as soft steel outlines. A labeled table, when the browser reports one, is the brighter outline.
2. The reticle is a ring with a notch. It follows the pointed surface only when that surface is mostly flat and in that height band.
3. Trigger places a ghost board about 0.7 m across. The thumbstick turns it. Grip slides it along the reticle. The panel button cycles 70%, 100%, 130%. A sets the real board down. B, or “Use a pedestal” when nothing is in reach, puts the ghost on a pedestal 0.9 m high and 0.6 m in front. A still confirms.
4. The board’s underside sits on that surface, with a soft contact shadow. It is not the 14 m unscaled board.
5. Leaving the session puts the board back at the origin, scale 1, and restores flat gravity.
6. Enter again. If the browser restored the saved anchor, the board is already on the table and the panel reads “Board placed on your table. Move it?” Move returns to the pointer. If the anchor fails, or this browser has no persistent anchors, the pointer starts over. The page keeps at most one saved handle, and deletes the previous one before saving another (the browser cap is 8).
7. `CorhavenXR.placement.ready` is true only after the board is set. The match loading screen that should wait on this is Phase 6. This phase does not add that screen.

Headset acceptance for Phase 1 and Phase 2 is still open. Phase 3 is in the build.

## Phase 3 — pointer and button labels

Flag off: the title, a local match, and leave are unchanged.

Flag on, desktop without a headset:

1. `CorhavenXR.actions.face('right','primary',false)` is `confirm`. `face('right','secondary',false)` is `back`. `face('left','primary',false)` is `secondary`.
2. `face('left','primary',true)` is `confirm` and `face('left','secondary',true)` is `back`. `face('right','trigger',true)` is null. `face('left','squeeze',true)` is `grab`.
3. `face('left','menu',false)` is `settings`.

Flag on, emulator or Quest 3S:

1. A thin steel line comes from the dominant controller and ends in a notched ring on the panel it hits. The old gold ray stays hidden.
2. Pointing at a panel button lightens it. Pulling the trigger presses it. A short haptic tick plays on hover, and a stronger one on the trigger, when the controller offers haptics.
3. While placing: the trigger label reads Place, and B reads Pedestal. After the ghost appears: A is Set, grip is Slide, the stick is Turn, B is Pedestal. Once the board is down: the trigger is Select and B is Move.
4. Those labels sit about 2 cm above the buttons. They fade in when the controller is raised toward your face, and they hide otherwise.
5. Hold B for about a second and the placement panel recenters in front of you. A short press of B does not recenter.
6. Left-handed mode: `localStorage.corhaven-xr-hand = "left"`, then enter again. The laser comes from the left controller. X sets the board, Y is the back button. The menu button stays on the left controller.

Phase 4 is in the build. Headset acceptance for Phases 1–3 is still open.

## Phase 4 — physical dice

Flag off: the title, a local match, and a roll are unchanged. The dice still use the same rails and the same toss.

Flag on, desktop without a headset:

1. `CorhavenXR.dice.audit(0.7/15.6, 15.6).clearance` is `0.1`. That is the gap from the board edge to the inner face of the walls.
2. `CorhavenXR.dice.cocked(Math.cos(21 * Math.PI / 180))` is true. `cocked(Math.cos(10 * Math.PI / 180))` is false. A die more than 20° off upright is rethrown.
3. `CorhavenXR.dice.selfCheck()` returns `ok: true`. It installs the table, the rim, and the outer walls, then puts the flat-screen ground and rails back.

Flag on, emulator or Quest 3S, after the board is set:

1. On your roll, both dice float above your side of the board with a soft glow in your kingdom color. The grip label reads Throw. The laser hides while you hold them.
2. Grip either controller to pick both dice up. They sit in that hand. Releasing applies the hand's speed, clamped, and a haptic tick. Bounces tick again when the controller offers haptics.
3. Both dice must sit still for 300 ms. The face most upward is the result. A die tilted more than 20° gets a small nudge, up to four times. The herald and the turn track update as they do for a button roll.
4. Dice stay on the board. Past the rim they drop to the table and stop at the walls, about 10 cm outside the board.
5. With reduced motion on, a release drops the dice a short distance instead of tumbling.
6. Online, the server still decides the faces. This headset plays your throw steered onto those faces. Other players still see the usual toss. Broadcasting the recording is waiting on a protocol decision, so it is not sent.

Phase 5 is in the build. Headset acceptance for Phases 1–4 is still open.

## Phase 5 — turn track and notifications

Flag off: the title, a local match, the turn track, a herald, and a toast are unchanged.

Flag on, desktop without a headset:

1. `CorhavenXR.hud.settings.followSeconds` is `0.35`. The deadzone is 25° across and 15° up. The track sits 18° above the eye line. Toasts sit 28° to the right. The herald is 2 m out.
2. `CorhavenXR.hud.settings.trackPlace = "board"` parks the track above the far edge of the board once it is placed. `"follow"` is the default.
3. A `LazyFollow` placed in front of a camera stays put through a 10° head turn and starts gliding after a 40° turn. Its face points at the viewer.

Flag on, emulator or Quest 3S, during a match:

1. The turn track hangs above your view: a steel line, diamond portraits, Next, and the You tag. Turning your head a little leaves it where it is. Turning further lets it glide over, upright, facing you.
2. A herald is a wide dark band about 2 m in front of you, with steel lines, a notch, and the title letters rising. The room dims slightly behind it. A toast stacks on the right, slides in, and shows a timer line. A short chime plays from the banner's place.
3. Main events wait in line. Toasts stack to three and wait until the herald's title has landed. While you hold or throw the dice, toasts sit further to the side and a herald waits until the dice settle.
4. Hold B for about a second and the track and banners recenter with the other panels.

Phase 6 is in the build. Headset acceptance for Phases 1–5 is still open.

## Phase 6 — menus and screens

Flag off: the title is still Play, Redeem, and About. A local match, the turn track, and leave are unchanged.

Flag on, desktop without a headset:

1. `CorhavenXR.screens` is present. With the session flag set only for the check, one tick in front of a camera at eye height shows the title. Play and About are hits at least 4 cm tall, and the smallest text is at least 3 cm. Redeem is not a hit.
2. The title sits about 1.6 m in front of that camera, a little below eye height, and its face points at the viewer.
3. Opening Play, then ticking again, puts the mode cards on an arc about 1.8 m out. Each card faces the viewer.
4. `CorhavenXR.settings.set({follow:0.2, hand:'left', scale:0})` updates the HUD follow time, the hand setting, and the board size index. Set them back to `0.35`, `right`, and `1` after the check.
5. `CorhavenXR.screens.claims('back')` is true on the title and false while a match is loading and the board is not placed yet.

Flag on, Quest 3S:

1. Enter mixed reality from the title. The logo, the four kingdom banners, Play, and About float in the room. Redeem is not there. Turning your head leaves the title where it is.
2. Play opens the tabs and the three mode cards on a gentle arc. A card's action slides up when the laser rests on it. Local continues into the kingdom cards, with Human or Computer on each, the player count, and Start match. Online creates the room and the same cards are the kingdom choice. Tidereach can flip to its skins.
3. Start match opens the wide loading band. If the board is not on a table yet, place it before the match begins. The band stays up until the board is down and the usual cue has finished.
4. The menu button opens Settings in front of you: hand, seated, follow, turn track, board size, motion, haptics, chime, and the same sound and language choices as the flat settings. Done closes it. During a match it also offers Leave the match.
5. Leave is a wide band. Stay is the primary action. Hold B to put the current screen back in front of you.
6. Flat play, with the flag off, never shows these panels.

Phase 7 is in the build. Headset acceptance for Phases 1–6 is still open.

## Phase 7 — comfort, accessibility, performance

Flag off: the title is still Play, Redeem, and About. Seated, foveation, and the framebuffer scale are not read by flat play.

Flag on, desktop without a headset:

1. `CorhavenXR.comfort.drop()` is `0` while seated is off and `0.35` while seated is on. A world-locked panel and a lazy-follow panel sit 0.35 m lower when seated is on. Set seated back to off after the check.
2. Turning seated on recenters the screens and snaps the HUD. A board already locked to a table does not move.
3. `CorhavenXR.comfort.prepare` leaves the framebuffer scale at `1` outside a Quest browser. three r128 cannot change that scale once a session is presenting, so Quest sets `0.85` before `setSession`. Fixed foveation is set on the layer only when the layer exposes it.
4. The turn track still draws the kingdom letter when a portrait is present. There is no spoken audio, so the heralds, toasts, and turn track are the captions.
5. Menu panels fade in over about 200 ms. Reduced motion snaps that fade.

Flag on, Quest 3S:

1. Sit down, turn Seated on, and play a match. Menus sit lower. The board stays on the table you placed it on.
2. The frame rate through a full match, including rolls and heralds, is still to be measured on the headset. This pass does not add KTX2 and does not merge the board meshes.
3. Nothing moves the headset camera. Banners fade. Nothing new is locked to the head.

One-hand reach for every controller action is still a later pass. A pinch covers select and grab.

## Phase 8 — hand tracking

Flag off: unchanged. The older hand outlines are still in the page for the previous session path.

Flag on, desktop without a headset:

1. `CorhavenXR.hands` is present. `using()` and `pinching()` are false when no hand input source is connected.
2. The new session asks for `hand-tracking` as an optional feature, including the VR fallback. It is not required.
3. A hand with no gamepad can still become the pointer. A pinch on the dominant hand selects. A pinch that is not on a button grabs the offered dice. The other hand's pinch opens settings.
4. While a hand is tracked, the button words for select, grab, and settings read as the pinch gesture. Controller keycaps stay when a controller is in use.

Flag on, Quest 3S:

1. With hands only, pinch a title button to press it. Pinch and hold the offered dice, then open the hand to throw.
2. The hint beside the hand says the pinch word, in the current language, instead of Trig or Grip.

Headset acceptance for Phases 1–8 is still open. Frame rate on a Quest 3S has not been measured.
