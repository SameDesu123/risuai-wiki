---
title: Playground
description: Test Risuai tokenizers, CBS syntax, Jinja templates, embeddings, translation, image generation, MCP tools, and inlays in Playground.
verifiedVersion: "2026.12.242"
---

Playground collects standalone testing and utility tools that run outside regular character chats.

## Open Playground

Open the left rail menu button and click the shell icon (**Playground**). If **Settings → Display & Audio → Others → Menu Side Bar** is enabled, the **Playground** button appears directly in the left rail. Inside any tool, click the top-left back arrow to return to the Playground grid.

## Prompt and text tools

| Tool | What it does |
| --- | --- |
| **Chat** | Opens a utility assistant chat (`assistant`) without roleplay character cards or prompts. |
| **CBS Doc** | Searchable reference browser built from the app's registered [CBS](/cbs/reference/) functions. |
| **Syntax** | Live [CBS](/cbs/basics/) evaluator with syntax highlighting. |
| **Parser** | Live Markdown and HTML sanitizer showing the resulting **Output HTML**. |
| **Jinja** | Live Jinja template tester with an editable **Data (JSON)** input and live **Result** output. |
| **Tokenizer** | Shows raw token IDs, total count, and timing across 13 tokenizers (Tiktoken, Mistral, NovelAI, Claude, Llama, Llama3, Novellist, Gemma, Cohere, DeepSeek, DeepSeek V4, GLM4, GLM5). |
| **Embedding** | Compares a **Query** against a list of **Data** entries and prints similarity scores. Editing the OpenAI or Custom fields updates your main app settings directly. |

## Media and translation tools

| Tool | What it does |
| --- | --- |
| **Image Generation** | Tests **Prompt** and **Neg. Prompt** against your globally configured [image generation](/features/image-generation/) provider. |
| **Inlay Assets Explorer** | Browses saved [inlay](/features/assets/#manage-saved-inlays) images, videos, and audio with previews, dimensions, sizes, creation dates, and single/bulk deletion. |
| **Translator** | Translates text with your configured [translator](/features/translation/), with **Bulk** mode (blank-line paragraphs or JSON `{ text }` arrays), **Keep Context** (last 10 chunks), and **Clear Cache**. |
| **Image Translation** | Detects and translates text inside images onto a canvas (`auto` detection or `manual` drag selection) with editable JSON and font controls. Requires a non-streaming, vision-capable translation model. |
| **Subtitles** | Transcribes and translates audio/video files to **WebVTT** or **SRT** in `LLM`, `Whisper` (OpenAI API), or `Whisper Local` (in-browser Whisper, WebGPU recommended) mode. Requires a streaming-enabled main model. |

In this version, **Whisper Local**'s **Source Language** dropdown stays on auto-detect regardless of the selected value.

## Integration and conversion tools

- **MCP**: Click **Refresh** to initialize enabled [MCP](/features/mcp/) modules, inspect server metadata and tool `inputSchema` JSON, and run tools with JSON arguments. Invalid or empty JSON fails silently in the browser console.
- **Prompt Convertion**: Converts SillyTavern JSON presets (**Chat Completion**, **Parameters**, **Context**, and **Instruct**) into Risuai bot presets. (The per-file delete button in the list is currently inactive.)
- **Join MultiUser Room**: Enters a multi-user room code hosted by another Risuai user.
