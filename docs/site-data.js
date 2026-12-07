window.PRODUCT_SITE = {
  name: "Fox MD",
  mark: "FM",
  product: "markdown",
  kicker: "Markdown reading for AI-heavy work · v1.0",
  headline: "A Markdown reader that lets the document use your whole screen.",
  subhead: "Fox MD opens the .md files your AI tools write and keeps them current as they change. Widen or narrow the page, zoom cleanly, work in tabs with a file pane, see what changed since you last looked, leave highlights and comments, and export a proper Word document.",
  insight: "The core job is reading, not ceremony. Open the file, make the text comfortable, keep multiple docs in tabs, and let Fox MD tell you what moved while you were away.",
  repoUrl: "https://github.com/kumaradarsh1993/md-reader",
  scene: "markdown",
  theme: {
    bg: "#f8f1e7",
    ink: "#2d1b14",
    accent: "#c94f16",
    accent2: "#8b4728",
    accent3: "#e69245"
  },
  assets: {
    logo: "images/fox-md-icon.png"
  },
  downloads: [
    {
      label: "Download for Windows",
      note: "Stable v1.0.0 installer",
      href: "https://github.com/kumaradarsh1993/md-reader/releases/download/v1.0.0/Fox.MD_1.0.0_x64-setup.exe"
    },
    {
      label: "Download for macOS",
      note: "Universal DMG, Apple silicon and Intel",
      href: "https://github.com/kumaradarsh1993/md-reader/releases/download/v1.0.0/Fox.MD_1.0.0_universal.dmg"
    },
    {
      label: "Download for Linux",
      note: "AppImage",
      href: "https://github.com/kumaradarsh1993/md-reader/releases/download/v1.0.0/Fox.MD_1.0.0_amd64.AppImage"
    },
    {
      label: "All releases &amp; nightlies",
      note: "Every build, full notes",
      href: "https://github.com/kumaradarsh1993/md-reader/releases"
    }
  ],
  secondary: [
    { label: "View source", href: "https://github.com/kumaradarsh1993/md-reader" },
    { label: "All releases", href: "https://github.com/kumaradarsh1993/md-reader/releases" }
  ],
  proof: [
    "Open plain Markdown files directly",
    "Shows what changed while you were away, passage by passage",
    "Highlights and comment threads your AI assistant can read",
    "Exports a real Word document that matches the Page preview"
  ],
  hero: {
    title: "Reading surface",
    status: "Stable v1.0",
    files: ["project-brief.md", "release-notes.md", "agent-plan.md", "meeting-notes.md"],
    tabs: ["brief.md", "notes.md", "diff.md"],
    headings: ["What changed", "Why this exists", "Next steps"],
    widthStates: ["Narrow", "Comfort", "Full width"],
    paragraphs: [
      "Most AI output arrives as Markdown. The reading app should get out of the way and use the space you give it.",
      "Open a file, resize the column, zoom the text, and keep the file browser beside you when you are comparing notes.",
      "When an agent edits the file, a small badge marks each changed passage. Click it to see before and after, without opening a diff tool."
    ]
  },
  storyTitle: "Built around the reading problem",
  storyIntro: "The headline is not live reload for its own sake. It is comfortable Markdown reading while Claude, Codex, Cursor, or another tool keeps writing and editing files nearby.",
  beats: [
    {
      title: "Open the Markdown you already have",
      body: "No vault, import step, or workspace trust prompt. Double-click a .md file or open several into tabs.",
      tag: "Open",
      visual: "open"
    },
    {
      title: "Use the horizontal space properly",
      body: "Switch between narrow, comfortable, and full-window reading widths. Zoom in or out without trapping the document in a fixed center strip.",
      tag: "Width",
      visual: "width"
    },
    {
      title: "Work across files without losing place",
      body: "Every tab keeps its own scroll position, and reopening a file drops you back where you stopped. Keep the file pane and outline on the left, collapse them out of the way, or tear a tab into its own native window when comparison needs more room.",
      tag: "Tabs",
      visual: "tabs"
    },
    {
      title: "Know what changed while you were away",
      body: "When an agent, another editor or a sync changes a file you have read, Fox MD records it. A count on the toolbar, a dot on the tab, and a badge beside each changed passage. Click for before and after. Nothing is marked read until you look.",
      tag: "Changes",
      visual: "diff"
    }
  ],
  downloadTitle: "Download Fox MD 1.0",
  downloadIntro: "Fox MD v1.0.0 is the current stable release. It shows what changed in your files since you last read them, lets you highlight and comment in a form your AI assistant can read, and exports a real Word document that matches the Page preview — A4, numbered sections, true page breaks. It keeps itself up to date from inside Settings.",
  panels: [
    {
      title: "Reader first",
      body: "Clean typography, adjustable width, zoom, themes, tabs, find, and a file pane. The boring parts matter because reading is the job."
    },
    {
      title: "AI-aware, not AI-dependent",
      body: "The app works as a normal Markdown reader with no account and no AI required. Change tracking and comments simply make it easier to work alongside AI-written files."
    },
    {
      title: "Plain files stay plain",
      body: "No database lock-in. Edits save back to Markdown that still opens in VS Code, Obsidian, GitHub, or any other Markdown tool."
    }
  ],
  setupTitle: "A short path to a better reader",
  setupIntro: "Install it, open a Markdown file, then tune the page width and zoom until the document fits the screen you actually have.",
  setup: [
    { title: "Install Fox MD", body: "Use the stable build for your operating system." },
    { title: "Open one or many .md files", body: "Use tabs and the file pane when you are moving through a folder of AI-generated notes." },
    { title: "Set the width", body: "Choose narrow, comfortable, or full-window reading. This is the point of the app." },
    { title: "Leave notes, export to Word", body: "Select text to highlight or comment, then press Ctrl+Shift+E (Cmd on a Mac) for a Word document in the house format." }
  ],
  footer: "Open-source Markdown reading and editing for AI-heavy writing workflows."
};
