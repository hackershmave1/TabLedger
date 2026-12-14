# TabLedger

> Capture every open tab, organize it with AI when you want, and turn your browser history into a structured personal library.

---

## What it does

TabLedger is a Chrome extension for turning messy browsing sessions into reusable knowledge.

- Capture tabs from every open browser window in one click
- Review and edit categories, tags, descriptions, and summaries before saving
- Save sessions into a personal **Library** backed by Chrome bookmarks + extension storage
- Reopen, filter, edit, enrich, or delete saved sessions later
- Import bookmark folders as library sessions
- Sync saved sessions across devices
- Generate a project kit from saved web sources in the **Workspace** view
- Export generated workspace output to Obsidian

---

## Core workflow

### 1. Capture

Use **Capture & Review** from the popup or **Capture All Windows** from the dashboard.

TabLedger scans all open windows, skips unsupported browser pages, and creates a capture you can review before saving.

### 2. Review

Tabs are grouped into editable categories so you can clean them up before saving.

![Review phase](media/review.png)

![Tab detail](media/tab-detail.png)

During review you can:

- Edit `Category`, `Tags`, `Description`, and `Summary`
- Use **Fill with AI** for one tab
- Use **Enrich with AI** for the whole capture
- Expand or collapse large groups
- Rename or delete capture categories

### 3. Save

Click **Name & Save →**, enter a session name, then **Save to Library →**.

Saved sessions are stored in both:

- Chrome bookmarks, under your Library
- `chrome.storage.local`, for richer metadata and app state

---

## Library

The Library is where saved sessions live after capture.

![Library](media/library.png)

![Library filter](media/library-filter.png)

You can:

- Search by title, URL, category, tag, description, or summary
- Filter by category and tag
- Reopen all tabs in a saved session
- Edit or delete individual saved tabs
- Bulk delete selected sessions
- Run AI enrichment on existing saved items
- Open the library directly from the popup with **Open Library**

---

## Import and sync

TabLedger can also build your library from existing browser bookmarks.

### Bookmark import

From the Library view, click **Import** and choose:

- **All bookmark folders**
- **A specific folder**

Each bookmark folder becomes a saved session in the Library.

You can optionally enable **Enrich with AI**, which imports immediately and then continues AI enrichment in the background. That background enrichment can be paused or stopped from the UI.

### Device sync

From the Library view, click **Sync** to push and pull lightweight saved-session data across devices using Chrome sync storage.

---

## Workspace

The **Workspace** view helps you turn saved research into an execution-ready project kit.

Open it from:

- The popup via **Open Workspace**
- The dashboard view toggle

Workflow:

1. Enter a focus area
2. Search your saved library for relevant sources
3. Deselect any sources you do not want to include
4. Review or edit the AI prompt
5. Generate a project kit

The generated output includes:

- A project name
- An execution blueprint
- A technical glossary
- A definition-of-done checklist
- Key insights from the sources used

### Obsidian export

Workspace results can be exported to Obsidian.

To use it:

1. Open **Settings**
2. Enter your Obsidian vault name
3. Generate a project kit
4. Click **Export to Obsidian**

TabLedger copies the generated markdown to your clipboard and opens an `obsidian://` link to create the note.

### Current Workspace limits

Workspace currently works best with public web pages already saved in your library, such as:

- Documentation
- Articles
- Blog posts
- GitHub pages
- Public PDFs

Some source types are intentionally hidden or skipped for now, including:

- Social media pages
- Local files
- DRM-protected streaming pages

The UI currently treats YouTube and social-media support as in progress, so README guidance follows the current shipped behavior rather than the groundwork already present in code.

---

## AI features

AI is optional and uses **your own Gemini API key**.

You can configure:

- Gemini API key
- Gemini model name

AI runs only after an explicit user action such as:

- **Fill with AI**
- **Enrich with AI**
- **Generate Project Kit**

The default model is `gemini-2.5-flash`.

---

## Install

### Load unpacked

1. Clone or download this repo
2. Open `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked**
5. Select this project folder

---

## Project files

| File | Purpose |
| --- | --- |
| `manifest.json` | Extension manifest and permissions |
| `popup.html` / `popup.js` | Popup launcher for capture, library, and workspace |
| `dashboard.html` / `dashboard.js` | Main UI for capture, library, import, sync, and workspace |
| `background.js` | Persistence, bookmark operations, import, sync, AI queueing, and workspace generation |
| `styles.css` | Extension styles |
| `icon-*.png` | Extension icons |
| `media/` | README screenshots |

---

## Privacy

TabLedger does not use a TabLedger backend. Data stays in your browser unless you explicitly use external services.

### Stored locally

- Captures
- Saved sessions
- Bookmark metadata
- Settings

### Stored in Chrome sync

- Lightweight synced session data used by the **Sync** feature

### Sent externally only when you choose AI features

- Gemini requests are sent directly from your browser to Google using your own API key
- Workspace export copies generated markdown to your clipboard and opens an Obsidian URI when requested

There is no TabLedger-hosted server collecting your browsing data.

---

## Permissions

TabLedger currently requests:

- `tabs` — capture open tabs across windows
- `bookmarks` — save, edit, delete, and import bookmark-backed sessions
- `storage` — persist captures, settings, library metadata, and sync state
- `clipboardWrite` — support Workspace export to Obsidian

Host permissions:

- `https://generativelanguage.googleapis.com/*` — Gemini API requests
- `https://www.youtube.com/*`
- `https://*.youtube.com/*`

The YouTube host permissions exist because the codebase contains groundwork for richer source handling, even though the current Workspace UI still treats YouTube support as not fully available yet.

---

## Tech

Vanilla JavaScript  
Chrome Extension Manifest V3  
Chrome Tabs API  
Chrome Bookmarks API  
`chrome.storage.local` + `chrome.storage.sync`  
Gemini API  
Obsidian URI export
