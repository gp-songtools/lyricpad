# Lyricpad

A small, fast lyric-writing app that runs entirely in the browser.

- **Live syllable counts** — every line of your lyrics shows its syllable count in the left gutter, updating as you type. Words with more than one common pronunciation show a range (`fire` → 1–2, so a line might read `8–9`). Words the dictionary doesn't know are estimated and marked with `?`. Hover a count to see the per-word breakdown. Anything in square brackets, like `[Chorus]` or `[Verse 2 – softer]`, is a meta tag and isn't counted, wherever it appears in the line.
- **Rhyme finder** — search a word or a short phrase (“phone me”) and pick what you want:
  - **Perfect** rhymes — identical sound from the stressed vowel on (*heart / start*)
  - **Near** rhymes — slant rhymes that are close but not exact (*heart / hard*, *time / mine*)
  - **Vowel match** — assonance: same vowel sounds, any consonants (*love / jump*)
  - filter by syllable count, and optionally include rare words
- **Rhyme colours** — as you type, rhyming words (perfect or near) in the editor are highlighted, one colour per rhyme sound. The **Rhyme colours** picker under the editor chooses **Line endings** (default: the last word of each line, within 4 lines of each other), **All words** (internal rhymes too, within 2 lines; small words like *the* skipped unless they end a line) or **Off**. A word repeated isn't a rhyme by itself; `[tags]` are ignored. Logic in `js/rhymemap.js`.
- Double-click any word in your lyrics (or press **Alt+R** / “Rhyme this word”) to look up its rhymes. On a blank line, it uses the last word of the line above.
- Click a result to copy it.
- **Songs on Google Drive** — **Save** (or Ctrl/Cmd+S) stores the song as `Title.txt` in `GP Song Tools / <title> / lyrics` on your Google Drive (the song folder the other GP Song Tools share; the first Save asks for a title if there is none, and renaming a song renames its folder unless that name is taken); after that, changes save automatically a few seconds after you stop typing. **Songs** lists the songs in all your song folders to open, or starts a new one. Songs saved by older versions in a flat **Lyricpad** folder are offered a one-time move into song folders; any left show under “In the old Lyricpad folder” with a **Move old songs (N)** button. The Song spec panel has **Save to Drive** / **Open from Drive…** (the song spec file) on the same sign-in. **Export .txt** downloads the song as a text file to your computer or phone. **Copy ▾** copies the song to the clipboard, either exactly as written or **without [tags]** (everything in square brackets removed, tag-only lines dropped), optionally with the title at the top. If a song was changed on another device since you opened it, Lyricpad stops auto-saving and asks before overwriting. Lyricpad can only see files it created itself — not the rest of your Drive. Google grants that access an hour at a time; it's kept in the browser (so closing the tab doesn't sign you out), and when the hour is nearly up the next button click quietly renews it (Google's window opens and closes by itself). Typing never triggers it, since browsers only allow the popup from a click. Needs a one-time setup (below).
- The song you're working on is also kept in your browser, so nothing is lost if you close the tab.

- **Thesaurus** — synonyms for a word, grouped by meaning, plus a wider list of related words. Double-click a word in your lyrics while the tab is open (or press **Alt+T**) to look it up, then click a synonym to swap it in (capitalisation is kept; Ctrl/Cmd+Z undoes). Fill in **Must rhyme with** to see only synonyms that rhyme (perfect and/or near) with another word; this also searches synonyms-of-synonyms, shown separately as “further afield”. Small numbers show each word's syllable count.
- **Suggest lines** (optional, uses AI with your own API key) — pick a line in the editor, give a topic or feel, and ask for alternatives to that line or options for the next one. You can set how many syllables each suggestion should have (it starts at the selected line's count; type a number or use −/+ or the arrow keys) and a word to rhyme with: by default the last word of the selected line (the caption always shows which), or tick **Override the selected rhyme with** to type your own, or leave it blank for no rhyme. In “Rewrite this line” mode, **Try to reword this line to fit the rhyme** keeps the line's meaning and changes only the wording so it ends on a different word that rhymes with the rhyme word (available only while the Topic box is blank). You can also ask for lines that **start with** and/or **end with** words you type (e.g. “give me a line that starts with *I never knew*”); lines that don't keep to them are flagged. **Fast mode** (on by default) tells the model to think less before answering, which is much quicker. Each suggestion shows its syllable count (checked locally); “Replace line” / “Insert below” drop it into the song, and Ctrl/Cmd+Z undoes.

- **Write a whole song from a structure** (optional, same AI settings) — paste a Song Structure copied from [GP Blueprint](https://gp-songtools.github.io/gp-blueprint/) (or from [Idea Wizard](https://gp-songtools.github.io/ideawizard/)'s Copy song structure, same format, with each section's story in its description) and the AI writes lyrics about the Topic that fit each section's line count, per-line syllables and rhyme scheme. Its instructions put sense first (a followable story about the Topic, each line something a person could say, a few telling details rather than strings of images, never a word chosen only for the rhyme or count; syllable counts are targets a line may miss by one or two, and near rhymes are as good as perfect ones) and steer it away from AI-sounding lyrics: common parlance (or the era, place or slang the Topic or a section names), no stock AI words or tired rhyme pairs, no forced contrasts or question-and-answer setups. Each section also gets its job in the song (verse: scene and new information each time; pre-chorus: rising pressure; chorus: the core feeling, simply, hook first; bridge: a new angle that reframes the chorus; intro, outro, post-chorus, hook: short), unless its description says otherwise; this applies with writer files too. Sound and production notes in section tags set the mood but are not written into the lines. `...` and `!` are allowed for delivery. Section tags are kept, each line's syllables are checked locally, and the result can replace the song, go at the end, or be copied. The parser (`js/structure.js`) follows the format in GP Blueprint's `docs/structure-format.md`, and also reads its older format.

- **Writer file** (optional) — a Markdown file that starts with `writer: <name>` between `---` lines, followed by how one songwriter writes and their songs. [Penprint](https://gp-songtools.github.io/toolsmenu/penprint/), a Claude skill, makes it, or fill in the template on its page. While one is open, the AI follows it instead of Lyricpad's own style. It's kept in this browser and sent with each AI request. Code: `js/writer.js`.

- **Song spec** — Lyricpad reads and writes the GP Song Tools [song spec](https://github.com/gp-songtools/toolsmenu/blob/main/songspec/SPEC.md), one file per song that every tool fills in its own part of, shared in this browser. **Copy ▾ › Add to song spec** saves the lyrics (with [tags]) and title. **From the song spec** (Suggest lines tab) offers GP Blueprint's or Idea Wizard's structure (newest by default), and Idea Wizard's topic and title. All optional. Code: `js/spec.js`, `js/specui.js`; `js/songspec.js` is a copy of the toolsmenu library; tests: `node --test tests/*.test.mjs`.

A **Help** page (`help.html`, linked from the app's header and footer) explains every feature for users.

Everything except line suggestions runs offline in the browser, with no server and no API keys.

## Google Drive setup (one time, ~10 minutes)

Google only lets a website use Drive after the site is registered with Google Cloud. Registration is free.

1. Go to [console.cloud.google.com](https://console.cloud.google.com/) and create a project (e.g. “Lyricpad”).
2. **APIs & Services → Library**: find **Google Drive API** and click **Enable**.
3. **Google Auth Platform** (called **OAuth consent screen** in some versions of the console) → **Get started**: app name “Lyricpad”, your email as support and contact email, audience **External**.
4. **Audience → Test users**: add your own Google account (and anyone else who'll use your copy). Leave the app in **Testing**.
5. **Data access → Add or remove scopes**: add `https://www.googleapis.com/auth/drive.file` (“See, edit, create, and delete only the specific Google Drive files you use with this app”).
6. **Clients → Create client**: type **Web application**. Under **Authorized JavaScript origins** add `https://gp-songtools.github.io` (and `http://localhost:8000` if you run it locally). No redirect URIs are needed.
7. Copy the **Client ID** (ends in `.apps.googleusercontent.com`) and put it in `js/config.js`, or paste it into the **Songs** dialog in each browser you use.

The client ID isn't a secret: Google only accepts it from the origins listed in step 6. The first time you connect, Google may warn that the app isn't verified (it's your own app in Testing) — choose **Continue**.

## Line suggestions: providers and keys

Open the **Suggest lines** tab → **AI settings**, choose a provider, and paste a key:

| Provider | Get a key | Cost |
|---|---|---|
| Claude (Anthropic) | [console.anthropic.com](https://console.anthropic.com/settings/keys) | Pay per use from prepaid credit. Roughly 2¢ per request on Opus 5.5, 1¢ on Sonnet 5.5, 0.05¢ on Haiku 5.5. Set a monthly spend limit in the Console. |
| Gemini (Google) | [aistudio.google.com](https://aistudio.google.com/apikey) | Free tier available (rate-limited; Google may use free-tier prompts to improve its products). Defaults to Gemini 3.6 Flash. |

The key is stored only in your browser (localStorage, or sessionStorage if you untick “Remember key on this device”) and is sent only to the provider you chose. It is never part of this repository or the published site. Anyone with access to your browser profile could read it, so use “Forget key” on shared computers.

Claude requests go through the official Anthropic TypeScript SDK, bundled at `vendor/anthropic-sdk-1.3.0.js` (MIT license) so the site doesn't depend on a CDN. Gemini requests use Google's REST API directly; the model list is fetched from your account so new Gemini models show up automatically.

## Running it locally

It's a static site — any web server works:

```bash
python3 -m http.server 8000
```

then open http://localhost:8000. (Opening `index.html` straight from disk won't work: browsers block loading the dictionary file from `file://`.)

## Making changes

Every script and stylesheet the page loads carries a version stamp (`?v=…`) so browsers never mix new files with stale cached ones after an update. The same version (plus the date it last changed) is shown in the page footer; click it to check whether a newer version has been published. Before committing changes to any `.html` page, `js/`, `css/` or `data/`, run:

```bash
tools/stamp-version.sh
```

The look is defined in `design-system/lyricpad/MASTER.md` (colours with checked contrast, type sizes, spacing, components) with the reasoning in `PLAN.md`. `css/style.css` styles the app; `css/pages.css` styles Help, Changelog, Privacy and Terms. Both define the same colour tokens at the top.

## Publishing on GitHub Pages

1. Push this repository to GitHub.
2. In the repo, go to **Settings → Pages**, set **Source** to “Deploy from a branch”, branch `main`, folder `/ (root)`.
3. After a minute the app is live at `https://<your-username>.github.io/<repo-name>/`.

This copy lives at **https://gp-songtools.github.io/lyricpad/**.

## How it works

`data/dict.txt` is built from the [CMU Pronouncing Dictionary](https://github.com/cmusphinx/cmudict) (~126k words with phonetic spellings), ordered by how common each word is in film/TV subtitles ([FrequencyWords](https://github.com/hermitdave/FrequencyWords)). Entries missing from the [SCOWL](http://wordlist.aspell.net/) English word list (mostly names) are flagged so they still count syllables but never show up as rhymes. `tools/build_dict.py` rebuilds it.

`data/thesaurus.txt` combines [WordNet 3.1](https://wordnet.princeton.edu/) (synonyms grouped by meaning, with short definitions) and [Moby Thesaurus II](https://en.wikipedia.org/wiki/Moby_Project) (a much larger pool of related words, ranked by how many related words they share with the looked-up word). It's only downloaded the first time the Thesaurus tab is opened. `tools/build_thesaurus.py` rebuilds it.

- Syllables = number of vowel sounds in the word's pronunciation.
- A word's *rhyme* is its sounds from the last stressed vowel to the end. Perfect rhymes share it exactly.
- Near rhymes are scored by a weighted sound distance: similar vowels (*IH/IY*) and similar consonants (*M/N*, *D/T*) cost less than unrelated ones. The logic lives in `js/phonetics.js`.

## Credits

Pronunciations: CMU Pronouncing Dictionary (BSD-style license). Word frequencies: hermitdave/FrequencyWords (CC BY-SA 4.0). Word list: SCOWL (permissive license). Anthropic TypeScript SDK (MIT). Synonyms: WordNet 3.1 (Princeton WordNet license, permissive) and Moby Thesaurus II (public domain).
