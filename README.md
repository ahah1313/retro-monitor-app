# VM-1401 RetroMemo

> English | [한국어](README.ko.md)

An always-on-top memo app with a retro CRT monitor design. A robot with attitude lives inside.

> Electron-based macOS / Windows app

---

## Screenshots

| Boot | Main (GREEN) | AMBER | ICE |
|---|---|---|---|
| ![boot](assets/boot.png) | ![main](assets/main.png) | ![amber](assets/amber.png) | ![ice](assets/ice.png) |

| Sleep mode | Pac-Man prank | Degauss prank |
|---|---|---|
| ![sleep](assets/sleep.png) | ![pacman](assets/pacman.png) | ![degauss](assets/Degauss.png) |

---

## Install & Run

```bash
git clone https://github.com/ahah1313/retro-monitor-app.git
cd retro-monitor-app
npm install
npm start
```

Build:

```bash
# macOS
npm run build:mac

# Windows
npm run build:win
```

The app will be generated in the `dist/` folder.

---

## Features

- **Boot sequence** — Retro terminal-style boot animation + Prank Mode selection
- **Phosphor color themes** — Switch between GREEN / AMBER / ICE with `Cmd+K` / `Ctrl+K`
- **Robot reactions** — Responds to typing, paste, idle, and character count milestones
- **Sleep mode** — After 1m 30s idle: EKG waveform → flatline sequence
- **Pac-Man prank** — In Prank Mode, the robot sneaks out and eats your text
- **Degauss prank** — An EMO robot character floats around the screen
- **Receipt print** — `Cmd+P` / `Ctrl+P` copies memo to clipboard with dot-matrix printer sound
- **Auto-save** — Saves 0.6s after you stop typing

For full keyboard shortcuts and feature details, see [FEATURES.md](FEATURES.md).

---

## Tech Stack

| | |
|---|---|
| Electron | Frameless always-on-top window |
| Web Audio API | Typing / printer / heartbeat sounds (generated in real-time) |
| Canvas API | Pixel robot, EMO character, EKG waveform |
| CSS Variables | Phosphor color theme system |

---

## Save Location

| OS | Path |
|---|---|
| macOS | `~/Library/Application Support/RetroMemo/memo.txt` |
| Windows | `%APPDATA%\RetroMemo\memo.txt` |
