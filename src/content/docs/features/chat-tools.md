---
title: Chat tools and slash commands
description: Manage messages, branches, bookmarks, auto-suggest, folders, and slash commands in Risuai chats.
verifiedVersion: "2026.12.242"
---

Beyond sending messages, Risuai includes message editing and rerolling, conversation branching, bookmarks, reply suggestions, chat folders, and slash commands.

## Edit, reroll, and manage messages

Most per-message buttons sit in the message toolbar or overflow menu. You can rearrange them across **Always Visible**, **Wide Screens Only**, **Menu**, and **Hidden** under **Settings → Accessibility → Message Buttons**; see [Display, themes, and hotkeys](/features/display-and-themes/#customize-message-buttons-and-sidebar).

### Edit and partial edit

- **Edit**: Click the edit (pencil) icon on a message, make your changes, and click it again (or long-press the text area) to save.
- **Settings → Accessibility** adds **Click Text to Edit**, **Long press to open Popup Editor**, **Enable Block Partial Edit (Hover to edit individual blocks)**, and **Enable Drag Partial Edit (Select text to edit)**.
- Partial edit also updates cached LLM translations directly. Press **Ctrl+Enter** (or **⌘+Enter** on macOS) to save a partial edit and **Esc** to cancel.

### Reroll and swipe

- Turn on **Settings → Accessibility → Use Swipe for Regeneration** to show left/right arrows on the latest character reply instead of a single refresh button. You can also turn on **Side Menu Reroll Button** to put **Regenerate** in the chat menu.
- With **Settings → Advanced Settings → Generation Choices** set above `1` on supported OpenAI GPT models, Risuai fetches multiple responses in one call and lets you swipe between them without extra requests.
- On the first message, characters with alternate greetings always show `<` / `>` arrows. Enable **Settings → Display & Audio → Show First Message Pages** to display the page count between them.

:::note[Reroll history is temporary]
Reroll versions kept for **Undo Reroll** (`<`) and forward swipe (`>`) are stored only in memory. Switching characters or reloading the app clears that history.
:::

### Delete, disable, and cut

- **Remove**: Honors **Settings → Accessibility → Ask Removal**. `Shift+Click` the trash icon to immediately delete that message and every message after it. Long-pressing (or enabling **Remove subsequent when message remove**) prompts whether to delete just one message or also following ones.
- **Disable Message**: Excludes that single message from future AI requests without deleting it.
- **Cut Messages for AI**: Excludes that message and everything above it from future AI requests.

### Continue and rich copy

- **Continue Response** in the chat menu appends directly to the latest character message. It is enabled only when the chat has at least two messages and the last message is from the character.
- **Settings → Advanced Settings** also includes **Anti-Incomplete Response (Auto Continue)** (with **Target Tokens (Auto Continue)**) and **Remove Incomplete Sentences**. Avoid auto-continue for languages that do not end sentences with standard punctuation.
- Enable **Settings → Display & Audio → Use Chat Message Copy** to copy a styled HTML card alongside plain text when using **Copy**.

## Branch conversations

Click **Branch** on any message to clone the conversation up to and including that message into a new chat.

- The new chat begins with a clickable notice linking back to the original chat and message.
- With **Settings → Accessibility → Create Folder on Branch** enabled, branching a chat that is not yet in a folder creates a `Branches of <chatName>` folder and places both chats inside it.
- Click the **Branches** (split) icon at the bottom of the right chat list to open a visual branch tree comparing divergence points across the character's chats.

## Bookmark messages

1. Turn on **Settings → Advanced Settings → Bookmark**.
2. Click **Bookmark** on any message and optionally enter a label (leaving it blank generates one from the message text).
3. Click the **Bookmarks** icon at the bottom of the right chat list to open the modal.

In the modal, toggle **Sort by Message Order** (default on) versus **Sort by Added Order**, use **Expand All** / **Collapse All**, jump straight to the message with **Go to Chat**, or edit and remove bookmarks from each row's menu.

## Use Auto Suggest

Toggle **Auto Suggest** from the chat menu to generate reply suggestions using your **Auxiliary Model** (up to the last 10 messages are sent).

- The default prompt asks the model to reply in the conversation's language. You can customize it under **Settings → Chat Bot → Others → Prompt Template** (in **Settings → Auto Suggest**).
- Click a suggestion to insert and **send immediately**, or click the **Insert into input** arrow beside it to edit it before sending.
- Use the refresh button to regenerate suggestions, or the translate toggle if a translator is configured.

## Organize, export, and import chats

### Chat list and chat folders

Use the right sidebar to create **New Chat**, drag chats to reorder them, and group conversations into color-coded **chat folders** (deleting a folder leaves its chats intact at the root). Each chat's menu offers **Create a Copy**, **Bind Persona**, and **Create Multiuser Room**. Risuai prevents deleting a character's last remaining chat.

### Export and import chats

Click the download icon on a chat row for four export formats:

- **Export as JSON**: Risuai `risuChat` v2 JSON including folder metadata.
- **Export as TXT**: Plain text transcript.
- **Export as HTML File**: Standalone styled HTML page that embeds re-importable chat JSON inside the file, with options to translate content or hide persona and character names.
- **Export as HTML Embed**: Copies an HTML `<table>` to your clipboard with the same translate and hide-name prompts.

Use **Export All Chats** in the bottom toolbar to save every chat and folder for the character in one JSON file.

**Import Chat** accepts Risuai `.json`, SillyTavern `.jsonl`, and Risuai `.html` exports. Although `.txt` appears in the file picker, Risuai does not currently import `.txt` transcripts.

### Sidebar character folders

Drag one character avatar onto another in the left sidebar to create a character folder containing both, or drag characters into and out of existing folders. Folders cannot be nested.

Click a folder's settings control to open **Folder Settings**, where you can edit its **Folder Name**, **Folder Color**, choose one of 16 built-in icons, or upload a custom image. Enable **Settings → Display & Audio → Show Folder Name in Icon** to show folder names directly on the icon tiles.

## Run slash commands

Starting a chat message with `/` runs a slash command instead of sending the text to the AI (unless the command returns `false`, such as an unknown command or `/setinput`, which falls through and sends your text as a normal message).

- **Chaining**: Separate commands with `|` (pipes inside double quotes `"..."` are ignored). Each command passes its return value as `pipe` to the next command.
- **Substitution**: Omitting positional arguments uses `pipe` automatically. Inside positional arguments, the first occurrence of `{{slot}}` or `{{pipe}}` is replaced with `pipe`.
- **Named arguments**: Space-separated `key=value` tokens are parsed as named arguments (values cannot contain spaces or extra `=` characters).
- **CBS**: Arguments are evaluated with [CBS](/cbs/basics/) before the command runs.

| Command | Syntax | What it does |
| --- | --- | --- |
| `/?` | `/?` | Opens a command help dialog (some examples inside it are outdated—use this table). |
| `/input` | `/input [prompt]` | Opens an input dialog and passes the entered text to `pipe`. |
| `/echo` | `/echo [text]` | Shows a message dialog and passes the previous `pipe` through unchanged. |
| `/popup` | `/popup [text]` | Alias of `/echo`. |
| `/pass` | `/pass [text]` | Sets `pipe` to `text` (handy to start a chain, e.g. `/pass hello \| /echo`). |
| `/buttons` | `/buttons labels=[jsonArray]` | Shows a selection dialog and passes the selected 0-based index string to `pipe`. |
| `/speak` | `/speak [text]` | Speaks `text` using the current character's [TTS](/features/tts/) voice (no-op in groups). |
| `/send` | `/send [text]` | Appends a user message to the chat without triggering an AI reply. |
| `/sendas` | `/sendas [text]` | Appends a character message to the chat without triggering an AI reply (`name` is not implemented). |
| `/comment` | `/comment [text]` | Appends `<Comment>...</Comment>` to the last message in the chat. |
| `/cut` | `/cut [start-end \| index \| chatId]` | Slices or filters messages (see caution below). |
| `/del` | `/del [size]` | Modifies message list length (see caution below). |
| `/len` | `/len [jsonArray]` | Parses a JSON array and sets `pipe` to its length string. |
| `/multisend` | `/multisend [clear\|\|\|]msg1\|\|\|msg2` | Sends each `\|\|\|`-separated message as a user turn sequentially (`clear` empties history before each send). |
| `/setvar` | `/setvar key=[name] [value]` | Sets chat variable `name` to `value`. |
| `/addvar` | `/addvar key=[name] [number]` | Adds `number` to numeric chat variable `name`. |
| `/getvar` | `/getvar key=[name]` | Reads chat variable `name` into `pipe`. |
| `/test_lorebook` | `/test_lorebook` | Evaluates Lorebook V3 prompts and alerts the activated entries. |
| `/trigger` | `/trigger [name]` | Runs a manual trigger by name (no-op in groups). |
| `/setinput` | `/setinput ...` | Not implemented; returns `false` and sends the raw text as a normal message. |

:::caution[Command quirks to watch out for]
In Risuai `2026.12.242`:

- `/cut <index>` keeps **only** the removed message instead of deleting it, and `/cut start-end` keeps the `[start, end)` slice. `/del <size>` keeps only the **last** `size` messages instead of deleting them. Use `/cut <chatId>` or the UI delete buttons to remove messages safely.
- `/buttons labels=["Yes","No"]` and `/len ["a","b"]` require valid JSON arrays (with no spaces inside `/buttons` labels), even though `/?` still shows `§` examples.
- `/getvar` throws an error when reading an unset variable, `/comment` throws an error on an empty chat, and `/addvar` stores `NaN` if the existing variable is unset or non-numeric.
:::
