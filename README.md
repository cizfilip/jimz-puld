# JIMZ pulD — HTML5 Canvas 2D Rewrite

Faithful, zero-dependency HTML5 / vanilla JavaScript rewrite of the original Visual Basic 6 + DirectX 7 game **JIMZ pulD** (*Josephova pouť krajem plným polovičního dobrodružství a záhad*, © 2007 Bob Fightmore & Val Rozmbar).

## How to Play

Open [index.html](index.html) directly in any modern browser (no build step or server required — works on both `file://` and `http://`).

- **Responsive viewport:** The original `1024×768` canvas scales cleanly to fit any window size or fullscreen mode while preserving aspect ratio.
- **Toolbar (top-left):** Mute/unmute audio, open quick controls help, toggle fullscreen, or return to the start screen.

## Controls

### Playthrough 1 (`JIMMY000.jmz` mode — default)
- **Walk right:** Type `C` → `H` → `O` → `D` in sequence (or hold `→`)
- **Jump:** Type `S` → `K` → `O` → `C` in sequence (or press `Space`)
- **Stop auto-walking:** Type `H` → `A` → `L` → `T`

### Playthrough 2 (`JIMMY.jmz` mode — unlocked after finishing once, or via the start-screen toggle)
- **Walk right:** Type `R` → `I` → `G` → `H` → `T` in sequence (or hold `→`)
- **Jump:** Type `S` → `P` → `A` → `C` → `E` in sequence (or press `Space`)
- **Stop auto-walking:** Type `H` → `A` → `L` → `T`

### Other Controls
- **Talk / advance dialogue:** `Enter` (when near Pán)
- **Inventory:** Hold `Left Shift`, pick book with `←`/`→`, open with `Enter`
- **Book reader:** Turn pages with `←`/`→`, close with `Esc`
- **Quiz ("Test ze všeho"):** `↑`/`↓` switch question, `←`/`→` choose answer, `Enter` submit
- **Duck easter eggs:** `P` + `→` or `P` + `Page Down`
- **Secret background:** Hold `F12`
- **Skip intro / Quit dialog:** `Esc`

## Project Structure

- `index.html`, `style.css` — Launcher screen, `frmOvladani` apology modal, responsive game stage
- `assets/images/` — 131 PNG sprites converted from `.jimmy` (GIF89a) with RGB(0,0,0) color-key converted to alpha transparency (backgrounds kept opaque)
- `assets/sounds/` — 11 original WAV files copied from `.jimzs` (enabled in both playthroughs)
- `assets/data/game-data.js` — Embedded sprite manifest, sound table, quiz questions (UTF-8), and apology modal text so no `fetch()` is needed
- `js/` — Modular port of the VB6 source (`state.js`, `assets.js`, `audio.js`, `renderer.js`, `input.js`, `bonusQuest.js`, `inventory.js`, `books.js`, `quiz.js`, `jump.js`, `dialogue.js`, `introEnding.js`, `game.js`)

## Playthrough 1 → 2 (`JIMMY.jmz`) Note

Reaching the final ending screen flips `localStorage['jimz_puld_playthrough2'] = '1'`, matching the original VB6 rename of `JIMMY000.jmz` → `JIMMY.jmz`. All 11 sounds stay enabled in both playthroughs (Option A), and you can toggle freely between Playthrough 1 and Playthrough 2 from the start screen.
