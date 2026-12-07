# Fox MD 1.0.0

**The first stable release since 0.9.0. Fox MD reads the Markdown your AI tools write, tells you what changed since you last looked, and turns it into a proper Word document.**

Fox MD is a free reader and editor for `.md` files on Windows, macOS and Linux. Double-click a file and it opens, rendered. It refreshes on its own when Claude, ChatGPT, Cursor or any other tool edits the file. Edit it like a Word page without seeing `##` or `**`, and it saves clean Markdown back to disk.

## What's new since 0.9.0

- **See what changed while you were away.** When something other than Fox MD edits a file you have read, Fox MD records it. A count on the toolbar shows unread changes, a dot marks the tab and the file, and a small badge sits beside each changed passage. Click the badge to see before and after side by side. Nothing is marked read until you look.
- **Highlight and comment.** Select text to highlight it in one of five colours, or leave a comment. Comments are threads you can reply to, edit and resolve. They are saved next to the document in a form your AI assistant can read, so it can act on your feedback.
- **Export to Word.** `Ctrl/Cmd+Shift+E` writes a real `.docx`. The same file gives the same document every time, and no words are rewritten.
- **A Page preview that matches the export.** A4 page, numbered sections, the title in the header, page numbers and line numbers, and tables and figures that never split across a page. Text size and margins are set on the preview bar.
- **Tabs that behave like a browser's.** Drag to reorder, drag out to open a new window, and drag the strip's edge down to wrap long names.
- **Edits save themselves** 30 seconds after you stop typing. `Ctrl/Cmd+S` still saves at once.
- **Right-click a file path in a document** to show it in Finder or Explorer, or copy it.
- **A start page** with your recent files, instead of an empty window.

## Fixed

- On macOS, opening a file from Finder left the window empty. It now opens the file.
- Pinch to zoom now works smoothly on a Mac trackpad.
- The app could stop responding after a document changed under an open highlight.
- Commenting no longer paints a highlight you did not choose.

## Also in this release

- **Handover (beta):** sign in with Google in Settings to carry your open documents to the Fox MD phone app. The phone app is not public yet.
- **Live Edit Theatre** stays off by default and lives under Settings > Advanced.

---

**Download**

- **Windows:** `Fox.MD_1.0.0_x64_en-US.msi` (recommended) or `Fox.MD_1.0.0_x64-setup.exe`
- **macOS (Apple silicon and Intel):** `Fox.MD_1.0.0_universal.dmg`
- **Linux:** `Fox.MD_1.0.0_amd64.AppImage` (portable), `.deb` or `.rpm`

Installing over an older Fox MD keeps your settings, tabs and reading positions. Apps on 0.9.0 or a 0.13 nightly offer this update in Settings.

**First launch**

- **Windows:** SmartScreen warns once because the app isn't code-signed. Click **More info**, then **Run anyway**.
- **macOS:** click **Done** on "Apple could not verify...", then open **System Settings → Privacy & Security** and click **Open Anyway**. Right-click → Open no longer works on macOS 15 and later. Terminal equivalent: `xattr -dr com.apple.quarantine "/Applications/Fox MD.app"`

Every change, nightly by nightly, is in the [changelog](https://github.com/kumaradarsh1993/md-reader/blob/master/CHANGELOG.md).
