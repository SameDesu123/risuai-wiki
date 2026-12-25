---
title: Text-to-speech (TTS)
description: Set up Risuai text-to-speech providers per character, play or stop voices automatically, and filter quoted dialogue.
verifiedVersion: "2026.12.242"
---

TTS configuration is split between global API keys and per-character voice settings:

- **Global**: **Settings → Other Bots → TTS** holds **Auto Speech** and shared API keys / URLs.
- **Per-character**: Open the character sidebar and select **TTS** to pick a **Provider**, configure voice parameters, and enable **Read Only Quoted**.

## Supported providers

| Provider | Key settings and behavior |
| --- | --- |
| **ElevenLabs** | Global **ElevenLabs API key**. Uses `eleven_multilingual_v2` and fetches your voice list into **Speech**. |
| **Web Speech** | Uses browser/OS speech synthesis. Leaving **Speech** on **Auto** is recommended when sharing characters across OSes or browsers. |
| **VOICEVOX** | Global **VOICEVOX URL**. Per-character **Speaker**, **Style**, **Speed scale**, **Pitch scale**, **Volume scale**, and **Intonation scale**. Automatically translates input text from English to Japanese using your active [translator](/features/translation/) before synthesis. |
| **OpenAI** | Global **OpenAI Key** with built-in voices (`alloy`, `echo`, `fable`, `onyx`, `nova`, `shimmer`). Enable **Advanced (OpenAI-compatible endpoint)** for custom **Base URL**, **API Key**, **Model**, free-text **Voice**, and **Response Format**. |
| **NovelAI** | Global **NovelAI API key**. Built-in voices or **Custom Voice Seed**, with **Version** `v1` or `v2`. |
| **Huggingface** | Global **Huggingface Key**, calling `router.huggingface.co/hf-inference`. Set **Model** and **Language** (non-`en` runs your active translator first). Retries automatically after HTTP `503` cold-start waits. |
| **VITS** | Local in-browser ONNX TTS. Upload a `.zip` model with **Select Model** (voice files are excluded from partial local backups). |
| **GPT-SoVITS** | Self-hosted **URL**, **Volume**, **Use Auto Path** / **Reference Audio Path**, **Use Long Audio**, 3–10 s **Reference Audio Data**, language, sampling, and **Text Split Method**. |
| **fish-speech** | Global **fish-speech API Key**. Fetches your Fish Audio models into **Model**, with **Chunk Length** (default `200`) and **Normalize**. |

## Play, stop, and filter speech

- **Auto Speech**: Enable under **Settings → Other Bots → TTS** to speak new character replies automatically.
- **Per-message button**: Click **TTS** on any character message after the greeting.
- **Slash command**: Run `/speak <text>` in chat (see [Chat tools and slash commands](/features/chat-tools/#run-slash-commands)).
- **Stop TTS**: Appears in the chat menu to halt playback. In this version, the **Stop TTS** button is shown only when the character's provider is **Web Speech** or **ElevenLabs**.

Before synthesis, Risuai strips `*` characters. Enabling **Read Only Quoted** extracts only text enclosed in `"..."` or `「...」`; if a message has no quoted segments, nothing is spoken.

API v3 plugins can also register TTS preprocessor and postprocessor hooks to transform text or audio before playback (postprocessors do not apply to **Web Speech** or **VITS**).

## Group chat limitations

In [group chats](/features/group-chats/), the character **TTS** tab, the per-message **TTS** button, and `/speak` are unavailable. However, **Auto Speech** still runs after each generated reply using the speaking member's configured voice.
