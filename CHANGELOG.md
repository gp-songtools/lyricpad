# Changelog

All notable changes to Lyricpad, newest first. Lyricpad has no version numbers, so entries are grouped by date. The version shown in the page footer is a content hash, not a release number.

## 2026-12-16

### Changed

- **Write a whole song from a structure** now gives each section its job: verses set the scene and each one adds something new, the pre-chorus builds pressure, the chorus says the heart of the song simply and leads with the hook, and the bridge brings a new angle that changes how the chorus reads. A section's own description still comes first, and it works with writer files too.

## 2026-12-15

### Fixed

- **Copy › Add to song spec** now also fills **Mozart AI lyrics** (plain section tags like [VERSE]) and **ACE-Step lyrics** (tags like [Chorus - big, loud]) from your lyrics. Before, they kept GP Blueprint's draft lyrics.

## 2026-12-03

### Added

- **Writer file** (Suggest lines tab): open a file that describes how one songwriter thinks and writes, and **Suggest lines** and **Write lyrics** follow their style instead of Lyricpad's. Make the file with [Penprint](https://gp-songtools.github.io/toolsmenu/penprint/), a skill for Claude, or fill in a template; [Help](./help.html#writer) has the steps. Without one, nothing changes.

## 2026-12-01

### Changed

- The Song spec panel now lists the **Mozart AI style** section, where GP Blueprint saves its Mozart AI (Hans 2.0) prompt.

## 2026-11-28 — Less AI-sounding lyrics

### Changed

- **Write a whole song from a structure** now asks the AI to write like a person talks: concrete details instead of named feelings, everyday words (or the slang of an era or place if your Topic / feel or a section description mentions one), no stock AI words like *neon* or *echoes*, no predictable rhymes like *fire / desire*, and no forced contrasts or question-and-answer lines. It may use *...* for a breath and *!* for a shout, which don't change the syllable count.

### Fixed

- **Write a whole song from a structure** could come out as a string of odd, unconnected images, with words picked only to rhyme. The AI is now told the song must make sense first: a clear story about your Topic / feel, lines a real person could say, a few details that belong to the story, and no strange words just to land a rhyme. Sound notes in section tags (like *drum machine* or *drenched in delay*) set the mood but are no longer written into the lyrics. Syllable counts and rhymes are now targets rather than strict rules: a line may be a syllable or two off when it reads better (shown as, e.g., *7 of 8*), and near rhymes like *time / mine* are as welcome as perfect ones.

## 2026-11-24 — Songs in GP Song Tools folders

### Added

- **Songs now save in `GP Song Tools / <title> / lyrics /`** on your Google Drive, in the same song folders the other GP Song Tools use, so one song's lyrics, audio, images and video sit together.
- **Move old songs**: after you connect, Lyricpad offers once to move the songs from the old **Lyricpad** folder into their own song folders. Songs you leave behind appear in the Songs window under “In the old Lyricpad folder”, with a **Move old songs (N)** button. Moved songs keep their link, so the one you have open keeps saving.
- **The Song spec panel has Save to Drive, Open from Drive… and Sign out of Drive**, using the same Google sign-in as Lyricpad's own Save, so there is no second sign-in. Signing out in either place signs you out of both.

### Changed

- **Save asks for a title** when a song has none yet, because the song's folder is named after it. Cancel and nothing is saved.
- **Renaming a song renames its folder** too. If another folder in GP Song Tools already has that name, the folder keeps its name, only the file is renamed, and Lyricpad tells you. Files other tools saved in the folder stay where they are.
- The Songs window lists songs from all your song folders, shows the folder name when it differs from the title, and marks the song you have open.

## 2026-11-20 — A new look

### Changed

- **Redesign**: a cleaner, easier-to-read look in light and dark. Your lyrics are on a white sheet, the line you're on is marked with a highlighter band, and the main button in each tab is amber.
- **Syllable counts are bigger and bolder** in the left margin, and no text in the app is smaller than 13px.
- **Rhyme this word** now shows on phones too. On a phone the tabs stay at the top of the screen while you scroll the results, and rhyme results scroll into view.
- Syllable counts that miss the target now read **7 of 8** instead of 7/8.
- Help, Changelog, Privacy and Terms share the app's look and a menu to move between them; Privacy and Terms now follow your Light/Dark theme.
- Keyboard: a **Skip to content** link, and the arrow keys move between the Rhymes, Thesaurus and Suggest lines tabs.

### Fixed

- The browser tab uses a feather in Lyricpad’s colors.
- Syllable counts could sit beside the wrong line after reloading a long song in a narrow window.

## 2026-11-18 — Song spec

### Added

- **Song spec**: the song file shared by the GP Song Tools in this browser. A panel under the editor shows which tool filled each part and when, and lets you clear a part, start a new song, open a `.songspec.md` file or download one to hand to Claude.
- **Copy ▾ › Add to song spec** saves your lyrics exactly as written, [tags] included, plus the title. It warns if the lyrics have no section tags (Suno reads the structure from them) and asks before replacing lyrics you edited in the file by hand. Saving to Google Drive is unchanged: still just the lyrics.
- **From the song spec** (Suggest lines tab): when GP Blueprint or Idea Wizard saved a structure, choose which one to use and fill the structure box with one click. The newest one that isn't out of date is picked by default, and a note says when one was built from an older structure. Idea Wizard's idea can fill **Topic / feel** and the title. All optional: with nothing in the song spec, everything works as before.

## 2026-11-16 — Longer Topic / feel

### Changed

- **Write a whole song from a structure** also takes the structure from Idea Wizard's **Copy song structure**, and the AI now follows each section's description: its story, images and any line-by-line directions.
- **Topic / feel** (Suggest lines tab) is now a multi-line box that grows to fit, so a whole paragraph is easy to read. Press Enter for a new line.

### Fixed

- Stray characters (`✎ ">`) no longer show at the top left of the page.

## 2026-11-14 — New GP Blueprint section tags

### Fixed

- **Song from structure** now reads GP Blueprint's new section tags, like `[CHORUS|euphoric|soaring vocals]`. Before, a repeated chorus with different style hints was not always recognised as a repeat. Older copies like `[CHORUS: soaring vocals]` still work.

## 2026-11-13 — Rhyme colours

### Added

- **Rhyme colours**: as you type, rhyming words in the editor are highlighted, one colour per rhyme sound. Pick **Line endings** (the default), **All words** (to see internal rhymes too) or **Off** in the bar under the editor.

## 2026-11-09 — Visit statistics and credits

### Added

- **Credits** link in the footer, listing the dictionaries, word lists and libraries Lyricpad uses.

### Changed

- The browser tab now shows Lyricpad's own icon, ✍️, the same one as on the GP Song Tools menu, on every page.
- Suno Style Creator is now called **GP Blueprint**. Links, the Write a whole song help and its messages use the new name; copying a Song Structure from it works as before.
- Lyricpad now counts visits with Cloudflare Web Analytics: anonymous totals only, with no cookies. It never sees your lyrics, songs or keys. The **Privacy** page explains what it reports.

## 2026-11-08 — Copy menu

### Added

- **Copy ▾** button beside Export .txt with two choices: **Copy lyrics** (exactly as written) and **Copy without [tags]** (bracketed text removed, tag-only lines dropped, extra spaces and blank lines tidied). An **Include the song title at the top** checkbox is remembered per browser. The editor text is never changed.
- A **Changelog page** (`changelog.html`) that shows this changelog in a readable layout, with the newest changes first.

### Changed

- On phones, the song title gets its own row with the buttons below it, and the Copy menu stays on screen.

## 2026-11-06 — Write a whole song from a structure; Drive stays connected

### Added

- **Write a whole song from a structure** in the Suggest lines tab. Paste a Song Structure copied from Suno Style Creator, and the AI writes lyrics about the Topic / feel that fit each section's line count, per-line syllables and rhyme scheme. Section tags are kept, repeated sections such as a second chorus reuse the earlier lines, and each line's syllables are checked. The result can replace the song (undoable), go at the end, or be copied.

### Changed

- **Google Drive stays connected** when you close and reopen the tab, or open a second tab.
- When the one-hour Drive sign-in is nearly up, the next button click renews it quietly. Typing never triggers it, and auto-save resumes after renewal.

## 2026-11-02 — Line-start and line-end words, rewording, version check

### Added

- **Line starts with** and **Line ends with** options in Suggest lines, each with a checkbox. Suggestions that don't actually start or end with the requested words are flagged.
- **Try to reword this line to fit the rhyme** in "Rewrite this line" mode: keeps the line's meaning and changes only its wording so it ends on the rhyme.
- The footer shows the site **version and date**. Click it to check whether a newer version has been published.

### Changed

- Suggest lines now rhymes with the **selected line's last word by default** in both modes, and a caption names the word in use. "Override the selected rhyme with" lets you type your own word, or leave it blank for no rhyme.

### Fixed

- The reword option's suggested rhyme word now follows the selected line instead of sticking to the first line you picked.

## 2026-11-01 — Theme, Help, Privacy and Terms

### Added

- **Theme** button in the header: Light / Dark / Auto (follow the device), remembered per device. Light is the default on every device.
- **Help** page covering every feature, keyboard shortcuts and a short FAQ, linked from the header and footer.
- **Privacy Policy** and **Terms** pages, linked from the footer.

### Fixed

- Lyrics text was black on the dark background in dark mode.

## 2026-10-31 — First release

### Added

- Lyric editor with **live syllable counts** per line. Words with more than one pronunciation show a range, and unknown words are estimated and marked `?`. `[Bracketed]` tags are never counted, wherever they appear in a line.
- **Rhyme finder**: perfect, near and vowel-match rhymes, filtered by syllable count. Double-click a word or press Alt+R to look it up.
- **Thesaurus** tab: synonyms grouped by meaning plus related words, with an optional **Must rhyme with** filter. Double-click a word or press Alt+T; click a synonym to swap it in.
- **Suggest lines** tab: Claude or Gemini (your own key) suggests a rewrite of the selected line or the next line, guided by a topic, a syllable count (number stepper) and a rhyme. Fast mode is on by default.
- **Save songs to Google Drive** as `Title.txt` in a Lyricpad folder, with auto-save after the first save and a warning before overwriting changes made on another device. **Songs** lists saved songs; **Export .txt** downloads the song.

### Fixed

- After an update, a browser could mix new and old cached files, which broke syllable counts and some buttons. Every file now carries a version stamp so an update always loads a matching set.
- The Google sign-in popup was silently blocked on Safari and iOS. It now opens directly from the click.
