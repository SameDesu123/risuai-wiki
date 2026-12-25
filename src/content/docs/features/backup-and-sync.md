---
title: Backup, sync, and storage
description: Back up Risuai locally or to Google Drive, use Risu Account sync and Cold Storage, and inspect browser storage usage.
verifiedVersion: "2026.12.242"
---

Backup, sync, and storage tools are grouped under **Settings → Account & Files**, with storage behavior toggles under **Settings → Advanced Settings**. For initial setup options, see [Install](/getting-started/install/).

## Local backups

| Button | What it does |
| --- | --- |
| **Save Backup Locally** | Exports a `.bin` archive containing your database, referenced cold storage data, and all assets (including non-PNG assets). |
| **Save Partial Backup Locally (Excluding Character Assets)** | Exports a smaller `.bin` archive with your database, cold storage data, and main icons, excluding emotion images, additional character assets, VITS voice files, and bulk media. Partial backups are not encrypted. |
| **Load Backup Locally** | Restores a `.bin` backup, overwriting your current data after confirmation. |
| **Load Internal Backup** | Shown when not using Risu Account sync. Restores an automatic local `dbbackup-*` snapshot. |
| **Load Auto Server Backup** | Shown when using Risu Account sync. Restores an automatic server-side backup. |
| **Export Save as Dataset** | Exports non-group characters (`name`, `description`, `chats`, `lorebook`) to `dataset.json`. |

On `risuai.xyz`, full local backups are encrypted by default using a key from `sv.risuai.xyz`. When **not** using Risu Account sync, you can toggle this under **Settings → Advanced Settings → Show Unrecommended Settings → Encrypt Local Backup**. Restoring an encrypted backup requires internet access to retrieve the decryption key.

## Google Drive backups

In **Settings → Account & Files**, use **Save Backup to google** and **Load Backup from google**:

- On the web version, Risuai redirects to Google OAuth and returns automatically.
- On the desktop app (Tauri) and Node server, Risuai opens Google OAuth in your browser and prompts you to paste back the auth code shown on the callback page.
- Uploads and restores are incremental: already-uploaded or already-local assets and cold storage items are skipped, so interrupted transfers can resume on retry.
- Restoring lets you choose **Load Latest Backup** or **Load Other Backups** (up to 8 recent backups).

## Risu Account and cloud sync

- **Login**: Signs in to a Risu Account for cloud storage and Realm features.
- **Save Data in Account** (web/non-Tauri builds only): Migrates local data to cloud storage. When enabled on a device that already has cloud data, Risuai asks whether to load from the account, overwrite the account (requires typing `RISUAI`), or cancel. Only one tab can stay active for a synced account at a time; disabling **Save Data in Account** or logging out downloads cloud data back to local browser storage.
- **Sionyw Account**: Newer OAuth/DPoP sign-in used for migrated accounts and cross-device restores (uses a popup window on web and a `risuailocal://` deep link on the desktop app).

## Cold Storage

**Settings → Advanced Settings → Cold Storage** reduces main database size by gzip-compressing inactive data into separate storage (OPFS on web, AppData on Tauri, `coldstorage/` on Node, or cloud cold storage on Risu Account). It defaults **on** when no plugins are installed; plugin custom storage is always cold-storage-backed even if the toggle is off.

- **Inactive characters** (no interaction for over 10 days) are moved to cold storage, leaving a lightweight skeleton (name, icon, ID, type, and timestamps) until you open the character.
- **Inactive chats** (at least 4 messages and no activity for over 10 days) offload messages, memory data, script state, and chat-local lorebook entries until you open the chat.

Run **Clean Unused Cold Storage** in **Settings → Account & Files** to remove orphaned files no longer referenced by your database or plugins. Full, partial, and Google Drive backups automatically include referenced cold storage items and warn if any are missing.

## Inspect browser storage

Open the **Browser Storage** card inside **Settings → Account & Files** and click **Measure Usage** to scan IndexedDB, OPFS, and Cache Storage across 12 categories:

- **Main Database**, **Assets**, **Asset Cache**, **Automatic Backups**, **Cold Storage**, **Inlay Assets**, **Embedding Cache**, **Local AI Models**, **Plugin Data**, **Save Cache**, **Translation Cache**, and **Other**.

Numbers are estimates based on stored data size. This tool measures **browser storage only**—it does not include Tauri AppData files or data stored on a Node or Risu Account server.

## Experimental per-chat saves and Node auth

### Save Chats Separately

Under **Settings → Advanced Settings → Enable Experimental Features**, **Save Chats Separately** stores each chat as its own save block instead of re-encoding all of a character's chats together on every update.

:::caution[Not backward-compatible]
Older versions of Risuai cannot read saves written with **Save Chats Separately** enabled. Disable it and wait for a save to complete before downgrading. It is not used with Risu Account storage and has no effect while **Enable Remote Saving** is on.
:::

### Node server authentication

Self-hosted Node servers store a per-device keypair in browser storage and authenticate requests using the Web Crypto API:

- On a fresh server, open the one-time `#setup=` URL printed in the server log to set the initial password.
- Open the server over **HTTPS** or `http://localhost` (plain `http://<LAN-IP>` addresses are blocked by browsers because they are not secure contexts).
- If you forget the password, delete `save/__password.txt` on the server and restart.
