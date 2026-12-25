---
title: Display, themes, and hotkeys
description: Customize Risuai themes including Aurora, color schemes, corner roundness, message buttons, sidebar widgets, and hotkeys.
verifiedVersion: "2026.12.242"
---

Most visual settings live under **Settings → Display & Audio**, split into **Theme**, **Size and Speed**, and **Others** (unless **Use Legacy GUI** is enabled, which stacks them on one page). Interaction and layout controls live under **Settings → Accessibility**, and keyboard shortcuts live under **Settings → Hotkey**.

## Choose a UI theme

Select a theme under **Settings → Display & Audio → Theme → Theme**:

| Theme | What it looks like |
| --- | --- |
| **Standard Risu** | Default desktop and responsive chat layout. |
| **Waifulike** | Visual-novel-style view with background wallpaper, character portrait beside the chat column, and **Waifu Chat Width** / **Waifu Character Size** sliders. |
| **Mobile Chat** | Messenger-style chat bubbles with circular avatars and per-message timestamps. |
| **CardBoard** | Card-framed messages with a large sender portrait and floating action bar. |
| **Aurora** | Inset rounded cards on a flat shell, procedural halftone sky backdrop (starry aurora in dark schemes, pink dawn clouds in light schemes), centered chat column, floating composer, and Pretendard/Inter default typography. |
| **Custom HTML** | Lets you write **Chat HTML** with [CBS](/cbs/basics/) and placeholders: `<risutextbox>`, `<risuicon>`, `<risubuttons>`, and `<risugeninfo>`. |

Under **Settings → Display & Audio → Others**, **Beta Mobile GUI** switches narrow screens (`<= 800px`) to the mobile shell (reload required), and **Use Legacy GUI** turns off tabbed settings submenus.

## Colors, fonts, roundness, and custom CSS

- **Color Scheme** (**Theme**): Choose from 17 built-in palettes or **Custom** (9 color pickers mapped to app theme colors). Exporting **Custom** saves `colorScheme.json` along with your **Corner Roundness** setting; importing restores both.
- **Text Color** (**Theme**): **Classic Risu**, **High-Contrast**, or **Custom** (normal, italic, bold, italic bold, and optional single/double quote colors).
- **Font** (**Theme**): **Default**, **Times New Roman**, or **Custom** (CSS `font-family` string).
- **Corner Roundness** (**Size and Speed**): Scales UI corner radii from `0.00` (sharp) to `1.50` (extra rounded) via `--risu-radius-scale` without affecting circular avatars or pills.
- **Custom CSS** (**Others**): Freeform CSS applied globally. If broken CSS hides your controls, press the **Toggle CSS** hotkey (default **Ctrl+.** or **⌘+.** on macOS) to toggle CSS off and recover.

## Layout and visual toggles

Notable options across **Size and Speed** and **Others**:

- **Size and Speed**: **Chat Text Size**, **Line Height**, **Icon Size**, **Input Area Size**, **Input Area Text Size**, **Sidebar Size**, **Asset Images Max Width** (`-1` unlimited, `0` hidden), **Animation Speed**, and **Memory Limit Thickness** (shown when **Show Memory Limit** is on).
- **Others**: **Show Memory Limit**, **Show First Message Pages**, **Hide RisuRealm**, **Hide Related Links**, **Hide All Images** (replaces icons, assets, inlays, RisuRealm covers, and CSS image URLs with a themed placeholder), **Menu Side Bar** (expands left-rail menu buttons), **Custom Background**, **Round Icons**, **Disable Quote Formatting**, **Blockquote Styling**, **Custom Quotes**, **Use Chat Message Copy**, **Hide API Keys**, and **Notification**.

## Customize message buttons and sidebar

### Message Buttons

Open **Settings → Accessibility → Message Buttons** to organize the 9 chat message actions (**Translate**, **Edit**, **Copy**, **TTS**, **Remove**, **Bookmark**, **Branch**, **Disable Message**, **Cut Messages for AI**) across four groups:

1. **Always Visible**: Shown on the message toolbar on every screen size.
2. **Wide Screens Only**: Shown on the toolbar on wide screens; moved into the overflow menu on narrow screens.
3. **Menu**: Always placed inside the overflow menu.
4. **Hidden**: Hidden from both toolbar and menu.

Drag chips between groups, or click one to lift it and click a target (or `+`) to place it. **Reset Message Buttons** restores defaults. While a message is actively being edited, **Edit** stays visible so you can finish saving.

### Custom Sidebar Configuration

Open **Settings → Accessibility → Custom Sidebar Configuration** to add quick-access widgets to the character sidebar's **Toggles** panel: **Model**, **Presets**, **Loadouts**, **Persona** (with a pin button to bind/unbind the chat persona), or individual searchable **Settings** controls. Items can be added and removed, though there is no drag-to-reorder UI yet.

On web and self-hosted builds, **Settings → Accessibility** also offers **Confirm Before Leaving the Page (Including Back Button)** to prompt before navigating away or pressing the browser/Android back button.

## Configure hotkeys

Edit shortcuts under **Settings → Hotkey**. On macOS, **Ctrl** in hotkey labels maps to **Command (⌘)** and **Alt** maps to **Option (⌥)** by default; turn on **Settings → Accessibility → Use legacy Ctrl hotkeys on macOS** to use physical Control instead.

| Action | Default (Win/Linux) | Default (macOS) |
| --- | --- | --- |
| **Reroll** / **Undo Reroll** | `Ctrl+Alt+R` / `Ctrl+Alt+F` | `⌘+⌥+R` / `⌘+⌥+F` |
| **Translate** / **Remove** / **Edit** / **Copy** | `Ctrl+Alt+T` / `D` / `E` / `C` | `⌘+⌥+T` / `D` / `E` / `C` |
| **Send** | `Ctrl+Alt+Enter` | `⌘+⌥+Enter` |
| **Settings** / **Home** | `Ctrl+S` / `Ctrl+H` | `⌘+S` / `⌘+H` |
| **Quick Presets Select** / **Quick Persona Select** | `Ctrl+P` / `Ctrl+E` | `⌘+P` / `⌘+E` |
| **Loadout** / **Popup Editor** | `Ctrl+O` / `Ctrl+X` | `⌘+O` / `⌘+X` |
| **Toggle CSS** / **Toggle Log** / **Preview Request** | `Ctrl+.` / `Ctrl+L` / `Ctrl+U` | `⌘+.` / `⌘+L` / `⌘+U` |
| **Quick Menu** / **Quick Settings** | `` Ctrl+` `` / `Ctrl+Q` | `` ⌘+` `` / `⌘+Q` |
| **Scroll to Active Character** / **Focus Input** | `Ctrl+G` / `Space` | `⌘+G` / `Space` |

Built-in non-configurable shortcuts include **Primary + 1–9** (switch bot presets 1–9), **Escape** (close active alert/settings), **Enter** (confirm active alert), and triple-tapping touchscreens (open Quick Menu).

:::note[Hotkey quirks in this version]
**Quick Model Select**, **Toggle Voice**, and **Toggle Webcam** appear in **Settings → Hotkey** but do not yet have active handlers. **Previous Character** and **Next Character** also stop when already on the first or last character alphabetically.
:::

## Character onboarding HTML

Character-specific onboarding overlays are separate from Display themes. In a character's **Onboarding** editor (**HTML** mode), **Custom Layout** removes the default popup frame so creator HTML controls the viewport, and **Floating Button HTML** (when **Show Floating Button** is on) replaces the default compass button. Onboarding HTML supports live [CBS](/cbs/basics/) updates when chat variables change, variable toggles (`risu-change-var-mode="toggle"`), and `risu-onboarding-action` (`done`, `skip`, `close`).
