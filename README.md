# Songsterr Auto-Continue

A Chrome extension that automatically dismisses the "Continue with sync pauses" prompt on [Songsterr](https://www.songsterr.com), so playback keeps going without interruption.

## What it does

Songsterr periodically shows a "Continue with sync pauses" button that pauses playback until clicked. This extension watches for that button and clicks it immediately using a MutationObserver + 50ms polling fallback.

## Installation (unpacked)

1. Clone or download this repo
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode** (top right)
4. Click **Load unpacked** and select this folder

## Usage

The extension is enabled by default on all `songsterr.com` pages. Click the toolbar icon to toggle it on or off.

## Files

| File | Purpose |
|---|---|
| `manifest.json` | Extension manifest (MV3) |
| `content.js` | Injected into Songsterr pages; watches for and clicks the prompt |
| `popup.html` / `popup.js` | Toolbar popup with on/off toggle |
| `icons/` | Extension icons at 16×, 48×, and 128× |
