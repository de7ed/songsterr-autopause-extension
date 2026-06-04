# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Manifest V3 Chrome extension. No build step, no dependencies, no package.json — all files are plain JavaScript loaded directly by Chrome.

## Structure

- `manifest.json` — MV3 manifest; declares `storage` permission and `host_permissions` for `*.songsterr.com`
- `content.js` — injected at `document_idle` into every Songsterr page; starts/stops the watcher based on `chrome.storage.local` `enabled` flag
- `popup.html` / `popup.js` — toolbar popup; reads and writes the `enabled` flag via `chrome.storage.local`

## How the watcher works

`content.js` uses two mechanisms together for reliability:
1. `MutationObserver` on `document.body` (`childList`, `subtree`, `characterData`) — catches the button when it's newly added or its text changes
2. `setInterval` at 50ms — fallback for cases where the element is already present or toggled visible without a DOM mutation

The click target is any leaf element (`children.length === 0`) whose `innerText` (trimmed, lowercased) equals `"continue with sync pauses"`.

## Loading / testing

No build needed. Load unpacked from `chrome://extensions` with Developer mode on. After editing any file, click the reload icon on the extension card; then refresh the Songsterr tab.

`chrome.storage.local` persists the `enabled` flag across sessions. Default is `true` (enabled) when the key is absent.
