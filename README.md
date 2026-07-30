# MemePop

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Chrome MV3](https://img.shields.io/badge/Chrome-MV3-ffcf33.svg)](manifest.json)
[![Tech Stack](https://img.shields.io/badge/Tech-TypeScript%20%2B%20CSS-3178c6.svg)](#tech-stack)
[![Status](https://img.shields.io/badge/Status-v0.1.0-f06292.svg)](https://github.com/rowenapinto001/Meme-Pop/releases/tag/v0.1.0)

MemePop is a cute, privacy-friendly Chrome extension that brings animated meme reactions, focus nudges, break reminders, streaks, and Meme Coins directly into your browser. It runs locally with no backend, no login, and no data collection.

## Demo

[![Watch the MemePop demo video](assets/demo/memepop-thumbnail.png)](assets/demo/memepop-demo.mp4)

[Watch the demo video](assets/demo/memepop-demo.mp4)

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
- Focus Mode, Deadline Mode, Break Time, Hydration, Studying, Gaming, Office, Coding, Chill, Believe, and Party styles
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
4. Select `/home/rowena001/Meme-Pop`.
5. Open a normal webpage and click Show MemePop Now.

## Notes

- MemePop stores settings locally in the browser.
- It does not use a backend, login system, analytics, or tracking.
- The extension is designed as a playful companion, not a strict productivity blocker.

## License

MIT
