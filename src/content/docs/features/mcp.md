---
title: MCP (Model Context Protocol)
description: Connect remote and built-in MCP tool servers in Risuai, understand model support, and test tools in Playground.
verifiedVersion: "2026.12.242"
---

MCP (Model Context Protocol) lets supported AI models call external or built-in tools during a chat. In Risuai, MCP servers are added and enabled as [modules](/features/modules/).

## Add and enable an MCP server

1. Open **Settings → Modules**.
2. Click the **Waypoints** icon in the bottom bar.
3. Enter the server URL or pick one of the built-in or example presets.

Accepted URL prefixes are:

- `https://`, `http://localhost`, and `http://127` for remote or local HTTP/SSE MCP servers.
- `internal:` for built-in Risuai MCP modules.
- `plugin:` for MCP modules registered by plugins.

When imported, Risuai runs a handshake and creates a module with an always-active **MCP Info** lorebook entry describing the server's name, version, and instructions. Enable the module globally in **Settings → Modules** (globe icon), or per-chat / per-character from the chat menu under **Modules**.

`stdio:` MCP URLs pass URL validation but are blocked at runtime in both web and desktop builds.

## Built-in MCP modules

| URL | Name | What it provides |
| --- | --- | --- |
| `internal:googlesearch` | Google Search Client | Prompts for a Google Custom Search API key, Engine ID (`cx`), and optional Custom Search API URL (default `https://customsearch.googleapis.com/customsearch/v1`). Provides `google_search` and `google_search_images`. |
| `internal:fs` | File System Client | Uses Chromium/Edge's `showDirectoryPicker()` to grant access to a chosen folder. Provides read, write, list, create, delete, search, copy, move, info, duplicate-check, and tree-view tools. (`fs_watch_directory` is listed but not implemented.) |
| `internal:risuai` | Risu Access Client | Read and edit characters, chat history, lorebooks, regex scripts, additional assets, Lua scripts, and modules inside Risuai. |
| `internal:aiaccess` | LLM Call Client | Provides `runLLM`, letting a model call either `normal` (main model) or `lite` (`otherAx`). |
| `internal:dice` | Dice Tool Client | Provides `rollDice` using standard dice notation such as `2d6+3` or `d20`. |
| `internal:graphmem` | Graph Memory Client | Provides `writeMemory` and `readMemory`, storing graph nodes in the chat variable `graphmem_graph` and searching with embeddings. |

## Remote transports and OAuth

- **Streamable HTTP** (default, protocol `2025-03-26`): sends JSON-RPC `POST` requests with `Accept: application/json, text/event-stream`, tracks `Mcp-Session-Id`, and handles JSON or inline SSE responses.
- **Legacy SSE fallback** (protocol `2024-11-05`): if the initial `initialize` request returns HTTP `404`, Risuai falls back to a `GET` SSE stream and discovers the message endpoint from `event: endpoint`.
- **OAuth 2.0 + PKCE**: if a server responds with HTTP `401`, Risuai discovers OAuth metadata, registers a client dynamically using the `https://account.sionyw.com/oauthhelper` redirect, opens the authorization URL in your browser, prompts you to paste the authorization code, and stores the refresh token.

## How tool calling works in chat

| Model format | MCP tool calls |
| --- | --- |
| **OpenAI Chat Completions** (`OpenAICompatible`, `Mistral`, `NanoGPT`) | Streaming and non-streaming |
| **OpenAI Responses API** (`OpenAIResponseAPI`, `NanoGPTResponses`) | Streaming and non-streaming |
| **Google Gemini / Vertex AI** | Streaming and non-streaming |
| **Anthropic Claude** (`Anthropic`, `AWSBedrockClaude`, `NanoGPTMessages`) | **Non-streaming only** (turn off **Response Streaming** and **Claude Batching**) |
| NovelAI, Ooba, Kobold, Ollama, Cohere, AI Horde, WebLLM, plugin providers | Not supported |

:::caution[Tools run automatically]
Risuai does **not** show a per-call confirmation dialog during generation. When a model calls an enabled MCP tool, Risuai executes it automatically and sends the result back to the model. Only enable MCP servers you trust.
:::

Key options under **Settings → Advanced Settings**:

- **Remember tool usage** (default on): saves call/response records in browser storage, shows a `Tool '<name>' Called` badge in the message, and replays `<tool_call>` history back to the provider on later turns.
- **Simplified tool usage** (default off): drops intermediate assistant text emitted alongside tool calls before sending the continuation back to the model (implemented for OpenAI Chat Completions, OpenAI Responses, and Gemini).

Additional limits:

- OpenAI Chat Completions rejects tool calling while MultiGen mode (`Generation Choices > 1`) is active.
- OpenAI Chat Completions, OpenAI Responses, and Gemini forward only text tool outputs; Anthropic also supports base64 image blocks.
- Post-tool continuation requests follow your retry limit on OpenAI and Gemini; Anthropic calls directly without an inner retry loop.

## Test tools in Playground

Open **Playground → MCP** and click **Refresh** to initialize enabled MCP modules. You can inspect server metadata, browse every tool's description and JSON `inputSchema`, enter a JSON argument object, and click **Execute `<tool>`** to view the raw response. Empty or invalid JSON arguments fail silently in the browser console.

## Security limits

- MCP modules cannot be edited or exported from **Settings → Modules** (the edit and download buttons are disabled).
- Importing `.risum` or JSON modules automatically strips any `mcp` field so shared modules cannot silently attach an MCP server.
- Exporting settings excludes `mcpURLs` and OAuth refresh tokens.
