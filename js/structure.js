// "Write a song from a structure": reads the Song Structure text copied from GP Blueprint
// (format spec: docs/structure-format.md in gp-songtools/gp-blueprint), builds the AI
// request, and assembles the answer into lyrics with the section tags. No DOM code here.

import { WRITER_STYLE } from "./writer.js?v=89b5162c";

// One value per lyric line. A shorter syllable pattern repeats as-is; each repeat of a shorter
// rhyme pattern gets fresh letters (ABAB over 8 lines -> ABABCDCD), matching GP Blueprint.
function fitSyllables(list, n) {
  return list.length && n > 0 ? Array.from({ length: n }, (_, i) => list[i % list.length]) : [];
}
function fitRhyme(letters, n) {
  if (!letters.length || !(n > 0)) return "";
  const span = Math.max(...[...letters].map((c) => c.charCodeAt(0) - 65)) + 1;
  return Array.from({ length: n }, (_, i) => {
    const idx = letters.charCodeAt(i % letters.length) - 65 + Math.floor(i / letters.length) * span;
    return String.fromCharCode(65 + (idx % 26));
  }).join("");
}

/**
 * Parse the copied structure. Returns { bpm, key, sections: [{ tag, name, lines, rhyme, syllables, description }] }.
 * `lines` is 0 for instrumental sections. Also reads the older format
 * ("16 bars (43 secs / 8 lines). ABAB 8.7.8.7 - description").
 */
export function parseStructure(text) {
  const blocks = String(text || "").replace(/\r/g, "").trim().split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  let bpm = "", key = "";
  if (blocks.length && !blocks[0].startsWith("[")) {
    const m = /^(?:(\d+(?:\.\d+)?)\s*BPM)?(?:,?\s*(.+))?$/i.exec(blocks.shift().split("\n")[0].trim());
    bpm = m?.[1] || "";
    key = m?.[2] || "";
  }
  const sections = [];
  for (const block of blocks) {
    const [first, ...rest] = block.split("\n");
    const tag = first.trim();
    if (!/^\[[^\]]+\]$/.test(tag)) continue;
    const details = rest.join(" ").trim();
    const name = tag.slice(1, -1).split(/[|:]/)[0].trim(); // "[CHORUS|hint|hint]" or older "[CHORUS: hints]"
    let lines = Number(/(\d+)\s+lines\b/i.exec(details)?.[1] || 0);
    let rhyme = /Rhyme:\s*([A-Za-z]+)/.exec(details)?.[1] || "";
    let syl = /Syllables:\s*(\d+(?:\.\d+)*)/.exec(details)?.[1] || "";
    let description;
    const old = /^\d+\s+bars\s*\(\d+\s+secs(?:\s*\/\s*\d+\s+lines\)\.\s*([A-Za-z]+)?\s*(\d+(?:\.\d+)*)?|,\s*instrumental\))\s*(?:-\s*(.*))?$/i.exec(details);
    if (old) { // older format
      rhyme = old[1] || "";
      syl = old[2] || "";
      description = old[3] || "";
    } else {
      description = details
        .replace(/^\d+\s+bars,\s*\d+\s+secs,\s*(?:\d+\s+lines|instrumental)\.\s*/i, "")
        .replace(/^Rhyme:\s*[A-Za-z]+\.\s*/, "")
        .replace(/^Syllables:\s*\d+(?:\.\d+)*\.\s*/, "");
    }
    description = description.trim();
    if (/instrumental/i.test(details) && !/\d+\s+lines\b/i.test(details)) lines = 0;
    const syllables = fitSyllables(syl.split(".").filter(Boolean).map(Number), lines);
    sections.push({ tag, name, lines, rhyme: fitRhyme(rhyme.toUpperCase(), lines), syllables, description });
  }
  return { bpm, key, sections };
}

const SONG_INTRO = `You are a lyricist writing complete, original song lyrics that fit a structure a songwriter gives you: the sections in order, how many lines each has, the syllables of every line, and which lines rhyme.`;

// Lyricpad's own style. A writer file takes its place.
const SONG_STYLE = `Above everything, the song must make sense. Someone hearing it once should be able to follow who is singing, to whom, where they are, what is happening and what the singer wants. Every line should be something a real person could say or think in that moment, and each line should follow from the one before it. The song is about the Topic / feel; tell that story.

Write the way people talk:
- Use common parlance: plain, everyday words and contractions, in clear sentences that often run across two lines. Not "poetic", not "deep", not a string of images. If the Topic / feel or a section description points to an era, a place or a way of talking, use that slang and speech; otherwise keep it present-day.
- Say what's going on and how the singer feels, plainly. Add a few specific details (one or two per section) that belong to the story and earn their place: "Your coffee cup's still on the sink" beats "memories of you remain". Don't pile up unconnected objects, and don't invent odd descriptions (a frozen branch, a carving blade in grease) just to sound vivid.
- Never use a word only because it rhymes or fills the count. If a rhyme forces a strange word or a line that doesn't make sense, rephrase the line, use a near rhyme, or pick a different rhyme sound.
- Avoid the stock words AI lyrics lean on: neon, echo, echoes, whispers, shadows, tapestry, symphony, embrace, journey, ignite, soar, electric, shattered, fading light, heart of gold, rise above, set me free, testament, resonate, destiny, eternity, endless, infinite. Avoid tired rhyme pairs such as fire/desire, heart/apart, night/light, pain/rain, love/above, soul/whole, eyes/skies, forever/together.
- No forced contrasts ("not just X, it's Y"), no rhetorical question answered in the next line, no lists of three abstract nouns, no tacked-on "-ing" phrases.
- Feelings can stay mixed or unresolved; don't end on a tidy moral unless the topic asks for it. Choruses carry the hook; repeat the hook on purpose rather than swapping in synonyms.`;

// A writer file has its own way of checking a section, so the plain speech check is only for Lyricpad's own style.
const songRules = (writer) => `Section descriptions can mix story or mood with sound and production notes (instruments, vocal style, effects, mix, like "drum machine", "falsetto", "drenched in delay"). Use the mood and any story or line-by-line directions; never turn the sound notes into lyrics.

Give each section its job in the song. When a section has its own description, follow that first. A writer file, when there is one, decides how the song sounds; these jobs decide what each section is for.
- Verse: sets the scene and moves the story on, with specific detail. Each later verse adds something new (a new place, a later time, a turn of events) instead of restating the first. Good ways in: start in the middle of something happening, with an object that matters to the story, with a plain statement of where the singer is at, or with a real question that stays open. A verse can end on something unresolved that the chorus answers.
- Pre-chorus: builds pressure toward the chorus. It turns from what is happening to what it is doing to the singer: a feeling rising, an honest contradiction between what they say and what they feel, a push forward. Its words get a little more general, setting up the chorus.
- Chorus: the heart of the song, said simply. Lead with the main idea or the hook (the title, if there is one), in short phrases that are easy to sing back. It should make sense on its own and still fit each time it comes back after a verse.
- Bridge: something new that changes how the chorus reads: a different angle or time, a confession, a memory, or a "what if". It should feel like a fresh section, not another verse.
- Intro, outro, post-chorus and hook: keep them short. An intro can set the mood or hint at the hook. A post-chorus or hook repeats a short phrase from the chorus. An outro brings back the hook or leaves the story on a closing moment.

The syllable counts are targets, not strict rules: each line is being fitted to a melody, so aim for the count with natural word stress, but a line a syllable or two over or under is fine when it reads and sings better. Lines that share a rhyme letter within a section should end on words that rhyme or nearly rhyme: near rhymes and slant rhymes (same vowel sound, close consonants, like time/mine, home/alone, back/that) are just as good as perfect ones, and usually better than a forced perfect rhyme. A letter used only once doesn't need to rhyme. Rhyme letters start over in each section.

Work one section at a time, in order.${writer ? "" : " Before moving on, read the section back as plain speech: if any line would confuse a listener or sounds like random images, rewrite it."}

For delivery you may use "..." for a pause or breath and "!" for a shout, sparingly. Spell words normally (syllables are checked against a dictionary). No em dashes, emojis or quotation marks in the lines.

Do not reuse or paraphrase lines from existing songs. Return only the lyric lines, without section tags.`;

/** The instructions for writing a song, in Lyricpad's style or a writer file's. */
export const songSystemPrompt = (writer) => [SONG_INTRO, writer ? WRITER_STYLE : SONG_STYLE, songRules(writer)].join("\n\n");

/** The user message for a song: one numbered entry per sung section, with a template per line. */
export function buildSongPrompt({ title, topic, structure }) {
  const parts = [];
  if (title) parts.push(`Song title: ${title}`);
  parts.push(`Topic / feel: ${topic}`);
  const feel = [structure.bpm && `${structure.bpm} BPM`, structure.key].filter(Boolean).join(", ");
  if (feel) parts.push(`Tempo and key (for mood only): ${feel}`);
  const sung = structure.sections.filter((s) => s.lines > 0);
  const seen = new Map();
  const entries = sung.map((s, i) => {
    const head = `Section ${i + 1} ${s.tag}${s.description ? ` - ${s.description}` : ""}`;
    const prev = seen.get(s.name.toUpperCase());
    seen.set(s.name.toUpperCase(), { n: i + 1, lines: s.lines });
    const repeat = prev && prev.lines === s.lines
      ? `\n  (Same name as section ${prev.n}: repeat its lines, changing words only where it helps the song.)` : "";
    const rows = Array.from({ length: s.lines }, (_, k) => {
      const want = [s.syllables[k] && `${s.syllables[k]} syllables`, s.rhyme[k] && `rhyme ${s.rhyme[k]}`].filter(Boolean).join(", ");
      return `  line ${k + 1}: ${want || "free"}`;
    });
    return head + repeat + "\n" + rows.join("\n");
  });
  parts.push(`Write the lyrics for these ${sung.length} sung sections, in this order. Give each section exactly the number of lines listed.\n\n${entries.join("\n\n")}`);
  parts.push(`Answer with one entry in "sections" per section above, in the same order, each holding that section's lines.`);
  return parts.join("\n\n");
}

/** Put the AI's lines back between the tags (instrumental sections keep just their tag). */
export function assembleSong(structure, written) {
  let w = 0;
  return structure.sections.map((s) => {
    if (!(s.lines > 0)) return s.tag;
    const lines = written[w++] || [];
    return [s.tag, ...lines].join("\n");
  }).join("\n\n");
}

/** Read the AI's JSON answer: { sections: [{ lines: [string] }] } -> [[line, ...], ...]. */
export function parseSongAnswer(text) {
  let data;
  try { data = JSON.parse(text); } catch { throw new Error("The answer wasn't in the expected form. Try again."); }
  return (data.sections || []).map((s) => (s.lines || [])
    .map((l) => String(l).trim().replace(/^\[[^\]]*\]\s*/, "").trim())
    .filter(Boolean));
}
