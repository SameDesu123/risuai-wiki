---
title: Image generation
description: Configure Risuai image generation providers such as NovelAI, ComfyUI, and WebUI, and generate portraits or inline chat images.
verifiedVersion: "2026.12.242"
---

Choose and configure a global image generation backend under **Settings → Other Bots → Image Generation → Image Generation Provider**.

## Configure a provider

| Provider | Key settings and notes |
| --- | --- |
| **Stable Diffusion WebUI** | Automatic1111 `/sdapi/v1/txt2img` (start WebUI with `--api`). Supports **Enable Hires** upscaling. On the web version, you need a tunnel to reach a local instance. |
| **Novel AI** | **Novel AI Request URL**, **API Key**, and models from v3 through v5 (`nai-diffusion-3`, `4`, `4-5`, `5`). Supports **Image Reference** (**Vibe Trasfer** `.naiv4vibe` and v4.5 **Character Reference**), **Enable I2I**, and automatic `(emphasis)` to `{emphasis}` conversion. |
| **ComfyUI** | **ComfyUI Request URL**, **Workflow (API)** JSON textarea or `.json` upload, and **Timeout (sec)**. Replaces `{{risu_prompt}}` and `{{risu_neg}}` across workflow node inputs and randomizes numeric `seed` fields. |
| **Dall-E** | OpenAI `dall-e-3` with **Standard** or **HD** quality. |
| **Stability API** | **SD Ultra**, **SD Core** (with style presets), **SD3 Large**, and **SD3 Medium**. |
| **Fal.ai** | **Flux[Dev]**, **Flux[Dev] with Lora** (supports direct URLs or CivitAI AIR identifiers), **Flux[Pro]**, and **Flux[Schnell]**. |
| **Imagen** | Google **Imagen 4** / **4 Ultra** / **4 Fast** and **Imagen 3.0**, with size (Imagen 4 / Ultra), aspect ratio, and person generation options. |
| **OpenAI Compatible** | Custom **API URL**, **API Key**, **Model**, **Image Size**, and **Quality**. |
| **WaveSpeedAI** | Fetches text-to-image and image-to-image models dynamically, supports up to 3 LoRAs, and accepts image references for image-to-image models. |

**Dall-E**, **Stability SD Core**, **Fal.ai**, **Imagen**, **OpenAI Compatible**, and **WaveSpeedAI** do not send negative prompts to their APIs.

:::caution[NovelAI settings notes]
Disable **Force Plain Fetch** when using NovelAI to avoid CORS errors. Also note that while `nai-diffusion-5-*` models appear in the model dropdown, **Character Reference**, **Variety+**, and **Vibe Transfer** model checks currently target v3/v4/v4.5 model IDs.
:::

## Generate images in chat

1. **Additional Character Screen (portrait mode)**: In the character sidebar, open **Character Display → Additional Character Screen**, choose **Image Generation**, and leave **Inlay Screen** off. After each reply, Risuai asks your **Auxiliary Model** to produce keywords using **Image Generation Instructions**, replaces `{{slot}}` in **Image Generation Prompt**, and updates the character screen image.
2. **Inlay Screen (inline chat images)**: In the same section, check **Inlay Screen**. Risuai instructs the main model to output `<ImgGen="keywords">` (also matches `{{ImgGen="keywords"}}`), generates an inlay image, and replaces the tag with `{{inlay::ID}}`. See [Assets and emotion images](/features/assets/#use-inlay-screen).
3. **Lua scripting**: Call `generateImage(id, prompt, negativePrompt, options)` with **Low Level Access** enabled. NovelAI v4/v4.5 also supports per-character prompts via `characters` and `use_coords`; see [Lua scripting](/features/lua/#ai-requests-and-image-generation).
4. **Trigger scripts**: Use V1 **Run Image Generation** or the V2 image generation block (requires **Low Level Access**); see [Trigger scripts](/features/triggers/).
5. **Playground**: Test prompts directly in **Playground → Image Generation**; see [Playground](/features/playground/).

In this version, **Imagen** returns a data URI directly rather than updating the separate character screen, so use **Inlay Screen**, triggers, Lua, or Playground with **Imagen**.

## Group chat limitations

The **Additional Character Screen** does not offer **Image Generation** in [group chats](/features/group-chats/), and character-screen Stable Diffusion is unsupported there.
