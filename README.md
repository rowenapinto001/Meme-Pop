# MemePop

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Chrome MV3](https://img.shields.io/badge/Chrome-MV3-ffcf33.svg)](manifest.json)
[![Tech Stack](https://img.shields.io/badge/Tech-TypeScript%20%2B%20CSS-3178c6.svg)](#tech-stack)
[![Status](https://img.shields.io/badge/Status-v1.0.0-f06292.svg)](CHANGELOG.md)


<!-- media:start -->

<p align="center">
  <img src="docs/media/logo.png" width="96" alt="MemePop logo">
</p>

<h3 align="center">Focus timers that are actually fun.</h3>

<p align="center">
  <a href="assets/demo/memepop-demo.mp4">
    <img src="docs/media/demo-thumbnail.webp" width="640" alt="Watch the MemePop demo">
  </a>
  <br>
  <a href="assets/demo/memepop-demo.mp4"><b>Watch the demo</b></a>
</p>

## Screenshots

![A focus timer you will actually keep.](docs/media/1-companion.webp)

<sub>A focus timer you will actually keep.</sub>

<details>
<summary><b>See 4 more</b></summary>

### Settings

![Your timings, not someone else’s.](docs/media/2-settings.webp)

<sub>Your timings, not someone else’s.</sub>

### Modes

![Thirteen moods, not one timer.](docs/media/3-modes.webp)

<sub>Thirteen moods (plus Random, Chill, Believe, and Party styles), not one timer.</sub>

### Moment

![Turn it into something shareable.](docs/media/4-moment.webp)

<sub>Turn it into something shareable.</sub>

### Local

![Nothing leaves your browser.](docs/media/5-local.webp)

<sub>Nothing leaves your browser.</sub>

</details>

<sub>Every screenshot is captured from the real extension running in Chrome, not
mocked up, so they cannot drift from what the product actually does. Regenerate
them with the tooling in the store-publishing workspace.</sub>

<!-- media:end -->

MemePop is a cute, privacy-friendly Chrome extension that brings animated meme reactions, focus nudges, break reminders, streaks, and Meme Coins directly into your browser. It runs locally with no backend, no login, and no data collection.


## What it does

MemePop adds a playful browser companion that can pop up on webpages with jokes, motivational messages, focus reminders, hydration breaks, deadline nudges, and themed animations. Users can choose modes, set custom timings, earn Meme Coins, track streaks, unlock visual styles, and create Meme Moment PNGs.

## Why I built this

I wanted to make productivity feel less cold and more fun. MemePop turns small reminders into playful moments while keeping everything local and privacy-friendly.

## Features

- Chrome Extension Manifest V3
- TypeScript, HTML, CSS, and JavaScript
- Side panel dashboard with settings, coins, streaks, and mode controls
- Centered MemePop popup with character art, speech bubble, timer, and controls
- Multi-mode timing with custom durations per mode
- Focus Mode, Break Time, Motivation, Procrastination, Late-Night, Social Media, Deadline Mode, Exercise / Movement Break, Hydration, Studying, Gaming, Office, and Coding modes, plus Chill, Believe, and Party styles
- Party Mode with gradient background, disco ball, balloons, and confetti
- Chill Mode beach scene and Believe Mode motivational sunrise scene
- Local settings stored with `chrome.storage.local`
- No backend, no account, no tracking

## Tech Stack

- Chrome Extension Manifest V3
- TypeScript
- HTML and CSS
- Chrome Side Panel API
- `chrome.storage.local`
- Local image and animation assets

## Setup

```bash
npm install
npm run build
```

Then load it in Chrome:

1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Click Load unpacked.
4. Select the repository root.
5. Open a normal webpage and click Show MemePop Now.

## Notes

- MemePop stores settings locally in the browser.
- It does not use a backend, login system, analytics, or tracking.
- The extension is designed as a playful companion, not a strict productivity blocker.

## Privacy

No accounts, no analytics, and nothing about you is collected.
Full policy: <https://privacy.signalizeai.org/meme-pop>

## License

MIT
