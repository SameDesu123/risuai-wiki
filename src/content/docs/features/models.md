---
title: AI models and providers
description: Connect AI providers in Risuai, configure auxiliary models and thinking parameters, use prompt caching, and inspect request logs.
verifiedVersion: "2026.12.242"
---

Open **Settings → Chat Bot** to choose your AI provider, model, and generation parameters. Unless **Display & Audio → Use Legacy GUI** is enabled, the page is split into four tabs: **Model**, **Parameters**, **Prompt**, and **Others**.

These settings are stored with your active bot preset. See [Prompt template](/features/prompt-template/) for how prompts and context items are assembled.

## Choose a model and provider

Open the **Model** dropdown in **Settings → Chat Bot → Model**. By default, the picker lists only recommended models; check **Show Unrecommended Settings** at the bottom of the picker to show older, specialized, or alternative endpoints.

With **Settings → Advanced Settings → Dynamic Model Registry** enabled (default on), Risuai also queries OpenAI, Anthropic, and Google Gemini model endpoints to list newly released model IDs automatically.

| Provider | Credentials and key options |
| --- | --- |
| **OpenAI** | **OpenAI API Key**. Includes Chat Completions models and non-recommended **`(Response API)`** variants (`/v1/responses`). **Settings → Advanced Settings → OpenAI Flex Processing** sets `service_tier: "flex"` on official Chat Completions requests. |
| **Anthropic** | **Claude API Key**. **Settings → Advanced Settings** adds **Claude 1 Hour Caching**, experimental **Claude Batching** (uses `/v1/messages/batches`), and experimental **Claude Caching Retrival** (4-minute keep-warm ping). |
| **Google Cloud** & **Vertex AI** | **GoogleAI API Key** for Gemini API; **Project ID**, **Vertex Client Email**, **Vertex Private Key**, and **Region** for Vertex AI (requires HTTPS for Web Crypto JWT signing). **Stream Gemini Thoughts** streams thoughts live instead of buffering `<Thoughts>` blocks. |
| **OpenRouter** | **OpenRouter API Key**. Uses the shared **Select from List** / **Manual Input** model picker with **Free Auto** (`risu/free`) and **OpenRouter Auto** pinned at the top, plus **Tokenizer** selection and **OpenRouter Settings** (fallback, middle-out, instruction prompt, and provider routing). |
| **NanoGPT** | **NanoGPT API Key**. Uses the shared model picker with a live balance and quota dashboard, a subscription-endpoint toggle when your subscription is active or in grace, and a provider picker. |
| **Ollama Cloud** | **Ollama API Key**. Uses the shared model picker plus **Ollama Format** (**Ollama SDK**, **OpenAI Compatible**, **OpenAI Response API**, **Anthropic Claude**), its own **Response Streaming** toggle, and **Ollama Thinking** (for **Ollama SDK**). |
| **Custom API** | **URL**, **Key/Password**, **Request Model**, **Format**, **Tokenizer**, and optional **Ooba Mode**. **Settings → Advanced Settings → Autofill Request URL** appends standard API paths automatically. Prefixing the URL with `risu::` strips the prefix and sends `X-Proxy-Risu: RisuAI`. |
| **DeepSeek** | DeepSeek API key. Supports V4 Pro/Flash thinking toggles and assistant prefill. |
| **DeepInfra** | DeepInfra API key for OpenAI-compatible open-weight models. |
| **AWS** (Bedrock) | Enter credentials in **Claude API Key** as `accessKeyId:secretAccessKey:region`. Requests are signed with SigV4. Bedrock Claude requests do not stream in this version. |
| **MistralAI** & **Cohere** | Dedicated API key fields for Mistral and Cohere models. |
| **NovelAI** & **NovelList** | **NovelAI Bearer Token** (**Run as Text Adventure**, **Append Name on NAI**) and **NovelList API Key** with provider-specific sampling sliders. |
| **Horde** | **Horde API Key**. Fetches active AI Horde models dynamically, plus **Auto Model**. |
| **Kobold**, **Ooba**, **Ollama Local**, **WebLLM** | Local and self-hosted backends. Legacy **TextGen WebUI** and **Mancer** remain available for older setups; Ooba 1.7+ should use **Ooba**. |
| **Plugins** & **Echo** | API v3 plugin providers appear under **Plugins**. **For Developer → Echo** returns a configured **Echo Message** after **Echo Delay (Seconds)** without calling an API. |

On **Vertex AI**, `gemini-3-*-preview` and `gemini-3.[5678]-flash*` models are automatically routed to the `global` endpoint regardless of your selected **Region**.

### Shared model picker

**OpenRouter**, **NanoGPT**, and **Ollama Cloud** share the same searchable model picker:

- Switch between **Select from List** and **Manual Input** when you need an unlisted model ID.
- Search matches display name, provider name, and model ID, and results can be sorted by **Name**, **Price**, or **Provider**.
- Cards show per-million-token pricing and context length. Lists are cached in memory for 10 minutes.

### Reusable custom models and additional parameters

To keep several custom endpoints without overwriting **Custom API**, add entries under **Settings → Advanced Settings → Custom Models**. Each entry defines its own **Name**, **Request Model**, **URL**, **Tokenizer**, **Format**, **Key/Password**, **Additional Parameters**, and **Flags**, and appears in the picker under **Custom Models**.

**Additional Parameters** (under **Settings → Chat Bot → Others**) applies to **Custom API** by default, or to all built-in models when **Settings → Accessibility → Apply Additional Parameters to All Models** is enabled. It supports nested dot-notation keys, `header::<Name>` for custom headers, `json::<value>` for raw JSON values, and `{{none}}` to delete a body key or header.

## Set auxiliary and fallback models

- **Model** handles main chat generation.
- **Auxiliary Model** handles helper tasks such as [long-term memory](/features/memory/) summarization, [emotion image](/features/assets/) detection, LLM [translation](/features/translation/), and Auto Suggest.

Enable **Separate Models for Auxiliary Models** to assign distinct models to **Memory**, **Translations**, **Emotion**, and **OtherAx** (blank fields fall back to **Auxiliary Model**). By default this section lives in **Settings → Chat Bot → Others → Prompt Template** (under **Settings**). Enable **Settings → Advanced Settings → Show Separate Aux Models in Model Settings** to place it directly in **Chat Bot → Model** instead.

Turn on **Do Not Change Separate Models on Preset Change** to keep those assignments when switching presets.

In **Prompt Template → Settings → Fallback Model**, you can also configure ordered fallback model lists for **Model**, **Memory**, **Translations**, **Emotion**, and **OtherAx**, along with **Fallback When Blank Response** and **Do Not Change Fallback Models on Preset Change**.

## Adjust generation parameters

Open **Settings → Chat Bot → Parameters** to adjust **Max Context Size** and **Max Response Size**, plus provider-supported options such as **Seed** (sent when greater than `0`), **Temperature**, **Top P**, **Top K**, **Min P**, **Top A**, **Repetition penalty**, **Frequency Penalty**, **Presense Penalty**, and **Verbosity**.

### Thinking and reasoning controls

- **OpenAI and Gemini 3+/4**: **Reasoning Effort** offers levels supported by the selected model (`Minimal` or `None`, `Low`, `Medium`, `High`, `XHigh`, and `Max`). On Gemini 3+/4 models that do not allow minimal effort, `Minimal` is automatically mapped to `Low`. Gemini 2.5 models expose **Thinking Tokens**.
- **Anthropic Claude**: **Thinking Mode** offers **Off**, **Budget (Manual Tokens)** (with a **Thinking Tokens** slider), and **Adaptive** (with **Adaptive Thinking Effort**). Newer models without manual budget support automatically upgrade **Budget** to **Adaptive**, and **Claude 5 Opus** sends an explicit disabled flag when set to **Off**.
- **DeepSeek V4**: **Thinking Mode** and **Reasoning Effort** (`Low`, `High`, `Max`). When thinking is enabled, **Temperature**, **Top P**, **Frequency Penalty**, and **Presence Penalty** are stripped automatically from the request body.
- **Kimi K3 Preserved Thinking**: A custom flag available in **Settings → Chat Bot → Others → Custom Flags** and **Settings → Advanced Settings → Custom Models → Flags**. Unlike standard DeepSeek thinking input (which attaches `reasoning_content` only to the latest assistant turn), it preserves extracted `<Thoughts>` as `reasoning_content` on every assistant message and across multi-turn tool calls.

### Separate Parameters

Expand **Separate Parameters** and enable **Enable Separate Parameters** to override sampling settings separately for **Long Term Memory**, **Emotion Images**, **Translator**, and **Others**. When **Enable Risuai Pro Tools** is on, **Easy Panel** also unlocks **Separate Parameters by Model**. Use **Settings → Advanced Settings → Disable Separate Parameter Change on Preset Change** to preserve them across preset switches.

:::caution[Thinking mode overrides in Separate Parameters]
In this version, only manual **Thinking Tokens** is applied from **Separate Parameters**. Claude and DeepSeek **Thinking Mode**, **Adaptive Thinking Effort**, and **DeepSeek Reasoning Effort** still read the global preset setting.
:::

## Use prompt caching

Add a **Cache Point** item in your [prompt template](/features/prompt-template/) with **Depth** (how many matching prior messages to mark, default `1`) and **Role** (`all`, `user`, `assistant`, or `system`). You can also enable **Settings → Advanced Settings → Enable Experimental Features → Automatic Cache Point** to mark up to the last 3 user messages automatically when no manual **Cache Point** exists.

- **Anthropic Claude**: Converts cache points into `cache_control: { type: "ephemeral" }` (or adds `ttl: "1h"` when **Claude 1 Hour Caching** is enabled).
- **OpenAI GPT-5.6**: Attaches explicit `prompt_cache_breakpoint: { mode: "explicit" }` markers on cache-pointed messages and sets `prompt_cache_key` automatically from the chat session ID whenever at least one breakpoint is present. You can override or remove `prompt_cache_key` through **Additional Parameters**.

## Streaming and local network access

Toggle **Response Streaming** in **Settings → Chat Bot → Model** (or inside the **Ollama Cloud** section) for supported models.

- On the browser web version, direct streaming to `localhost`, `172.0.0.1`, or `0.0.0.0` is blocked. For self-hosted Node or Tauri LAN endpoints, enable **Settings → Advanced Settings → Local Network Mode (Experimental)** and adjust **Local Network Timeout (sec)** (`30`–`3600`).
- Under **Settings → Advanced Settings → Enable Experimental Features**, **Streaming Display Optimization** offers **Off** (post-process every chunk), **Balanced** (coalesce display updates about every 0.125 s), and **Strong** (render raw text during streaming and post-process once at the end).

## Inspect tokens, truncation, and logs

### Input token breakdown

With **Settings → Accessibility → Show Request Info Inside Chat** enabled, click the model badge under a message, open the **Tokens** tab, and click **Input Tokens** to expand an estimated token breakdown by prompt source:

- **Prompt**, **Character Description**, **Persona Prompt**, **Lorebook**, **Author's Note**, **Supa/HypaMemory**, **Chat**, **End-Injected Prompts**, and **Other** (fallback and messages added or rewritten by Lua `editRequest`).

Treat these numbers as an estimate rather than exact provider billing.

### Truncated generation indicator

When a provider reports a token-limit stop reason (`length`, `max_tokens`, or `MAX_TOKENS`), Risuai shows a red **Truncated** indicator with a scissors icon beside the message's model badge so you can tell the reply was cut off.

In this version, truncation detection is populated for **OpenAI Chat Completions** (including OpenRouter, DeepSeek, DeepInfra, NanoGPT Chat Completions, and OpenAI-compatible Custom API) and **Mistral**. Successful Anthropic, Gemini, and OpenAI Responses API replies do not yet attach this flag.

### Request logs

Request logs stay **in memory only** and clear when you reload the app. Streamed responses are captured up to 2 MiB before truncating.

1. **Per-message Request Info**: Click a message's model badge to inspect **Tokens**, **Meta Data**, **Log**, and **Prompt** (the **Prompt** tab requires Node or Tauri plus **Settings → Advanced Settings → Add Prompt Info to Chat**, and optionally **Add Prompt Text to Chat**).
2. **Interactive Request Logs modal**: Press your **Toggle Log** hotkey (**Settings → Hotkey**) to browse recent requests with status badges, **Expand All** / **Collapse All**, and copy buttons.
3. **Markdown dump**: Click **Settings → Advanced Settings → Show Request Logs**.
