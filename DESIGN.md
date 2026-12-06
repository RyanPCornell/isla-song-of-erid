# Isla and the Song of Erid: design notes (game 5)

An original sequel to *Isla and the Equation*: 12 chapters with 40 challenges. The engine is copied from the Equation (kit, kit2, cast, cinema, spell, game, audio). Port 7871. localStorage prefix `isla9-`.

## Files
- `js/story.js`: chapters (`WORLDS`), speakers, helpers, side quests (`QUESTS`), cutscene captions (`CINE`).
- Playable worlds: `w_yard.js` (backyard; the `yard` and `fair` sets), `w_gold.js` (Goldstone in the Mojave), `w_train.js` (astronaut school), `w_ship.js` (the Thimble; the `ship` and `return` sets, and the comet ride), `w_erid.js` (the `land`, `city` and `council` zones), `w_caves.js`, `w_sea.js` (the `sea` set with the storm ride, and the `tower` set). `w_space.js` is used only in cutscenes.
- `js/cast4.js`: dish, starship, lander, song towers, sound-sail boat, Eridians, the Hushwing, suits (`CAST.eridMode`) and Rocky's bubble.
- `js/echo.js`: echo-vision rings (`ECHO.pulse`, `ECHO.on`).
- `js/wormhole.js`: `WORMHOLE.sphere(r)` (shader lensing; `setSide(0)` shows Erid's side, `setSide(1)` Earth's), `WORMHOLE.tunnel()` (built far away at x 4000 in the space world) and `WORMHOLE.beacon()`.
- `js/scenes.js`: the 14 cutscenes and the FX kit (`FX.puff/flash/shake`), plus the space props.
- The other `w_*.js` files are leftovers from the Equation and are not loaded.

## Rules
- Every significant story moment has a word challenge, and the challenges together cover the full 450-word bee list.
- No em dashes in player-facing text.
- Bump `?v=` in `index.html` on every change.
- Every world's `enter()` sets echo-vision and suits on or off for that world. Cutscenes that change worlds call `suits()` themselves.
- Cutscene characters must stand on `W.heightAt(x, z)` wherever the ground isn't flat (the tower set, for example).
