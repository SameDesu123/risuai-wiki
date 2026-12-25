---
title: Translation
description: Translate Risuai chat messages and input with Google, DeepL, Firefox local models, or an auxiliary LLM.
verifiedVersion: "2026.12.242"
---

Configure language and chat translation under **Settings → Language**.

## UI language vs. chat translation

- **UI Language**: Changes Risuai's interface text (**Deutsch**, **English**, **한국어**, **中文**, **中文(繁體)**, **Tiếng Việt**, plus a template download option). Close Settings for the change to take effect.
- **Translator Language**: Chooses the target language for translating chat messages. Selecting any language other than **Disabled** unlocks the rest of the translation settings and in-chat translation controls. **Chinese (Traditional)** and **Persian (Farsi)** are supported by **Google** only.

## Choose a translation provider

Set **Translator Type** under **Settings → Language**:

| Provider | How it works and key settings |
| --- | --- |
| **Google** | Free Google Translate endpoint. Includes **Source Language** (`Auto`, `English`, `Chinese`, `Japanese`, `Korean`, `French`, `Spanish`, `German`, `Russian`). Experimental **New Google Translate Experimental** in **Advanced Settings** works on Tauri, Node, and userscript environments. |
| **DeepL** | Requires **deepL API Key**. Toggle **deepL Free API Key** for free-tier keys. On the web version, direct requests may hit CORS errors. |
| **Ax. Model** | Uses your **Auxiliary Model** (or the separate **Translations** model when **Separate Models for Auxiliary Models** is enabled). Supports custom **Translator Presets** (`.risutl` import/export), **Translation Response Size**, and **Translation Prompt**. |
| **DeepL X** | Connects to a self-hosted endpoint via **deepLX URL** (default `http://localhost:1188`) and optional **deepLX Token**. Waits 3 seconds between requests unless **Settings → Advanced Settings → No Wait for Translate** is enabled. |
| **Firefox** | Runs local in-browser WASM models via Bergamot, downloaded from Mozilla's CDN on first use and cached locally. Includes **HTML Translate** to send raw HTML directly. |

### Ax. Model presets, notes, and cache

With **Ax. Model**, each **Translator Preset** stores **Translation Response Size** (`0`–`2048`, default `1000`) and **Translation Prompt**. Available placeholders are:

- `{{slot}}` — target language
- `{{slot::from}}` — source language
- `{{slot::content}}` — text to translate
- `{{slot::tnote}}` — per-character **Translator's Note** (set in the character sidebar under **Advanced Settings → Translator's Note**; not applied in group chats)

LLM translations are cached persistently in browser storage. Use **Export Translation Cache**, **Import Translation Cache**, and **Clear Translation Cache** under **Settings → Language** to manage the cache.

## Configure translation options

- **Auto Translation**: Automatically shows messages in translated view (also affects Auto Suggest translations).
- **Combine Translation**: Merges inline text inside `<p>` tags before translating so whole sentences stay together, then re-applies display regex and markdown formatting.
- **Legacy Translation**: Uses the older preprocessing pipeline before translation.
- **Translate Before HTML Formatting** (**Ax. Model** only): Translates raw text before regex scripts and HTML formatting (uses fewer tokens, though formatting can break).
- **Auto-translate Cached Messages Only** (**Ax. Model** only): When **Auto Translation** is on, automatically shows only translations already stored in the cache.

Related toggles elsewhere in Settings:

- **Settings → Display & Audio → Play Audio on Translate Completion**: Plays a chime when LLM translation completes.
- **Settings → Accessibility → Show Translation Loading**: Shows a spinner while translating.

## Translate messages and input in chat

- **Per-message button**: Click the **Translate** icon on any message to switch between original and translated text.
- **LLM translation controls**: When viewing an **Ax. Model** translation, **Retranslate** bypasses the cache to regenerate it, and **Edit Translation** / **Save Translation** edits the cached translation directly. Partial editing also updates cached LLM translations.
- **Auto Translate Input**: Enable it from the chat menu to show a secondary box that translates your outgoing text to English (or Japanese for NovelList models). **Ax. Model**, **DeepL**, and **DeepL X** use a 1.5-second debounce before translating.
- **Streaming behavior**: Translation waits until a streamed message finishes before running, and expensive providers (**Ax. Model**, **DeepL**, **DeepL X**) skip uncached requests while a generation is active.
- **Edit Translation Display** scripts: [Regex scripts](/features/regex-scripts/) with type **Edit Translation Display** run right after translation completes (preset, then enabled modules, then character).

Line-level CBS asset tags such as `{{img::...}}`, `{{raw::...}}`, `{{video::...}}`, and `{{audio::...}}` are preserved during Google, DeepL, DeepL X, and Firefox translation, and `<script>`, `<style>`, and `translate="no"` elements are skipped.

## Standalone translation tools

Open [Playground](/features/playground/) for three standalone tools:

- **Translator**: Translates arbitrary text using your configured provider, with **Bulk** mode (paragraph- or JSON-array-based) and **Keep Context** (reuses up to 10 recent chunks).
- **Image Translation**: Detects and translates text inside images onto a canvas (`auto` or `manual` selection).
- **Subtitles**: Transcribes and translates audio/video files to WebVTT or SRT.
