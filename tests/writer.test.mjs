// Writer files: reading them, and how they change the AI's instructions. Run: node --test tests/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseWriter, writerContext, WRITER_STYLE } from "../js/writer.js";
import { songSystemPrompt } from "../js/structure.js";

const FILE = "---\nwriter: Dana\n---\n\n# Style\nPlain words.\n\n---\n\n# Songs\n";

test("reads the name and everything after the settings", () => {
  assert.deepEqual(parseWriter(FILE), { name: "Dana", text: "# Style\nPlain words.\n\n---\n\n# Songs" });
  assert.equal(parseWriter("\uFEFF" + FILE.replace(/\n/g, "\r\n")).name, "Dana");
});

test("refuses other files, empty ones and huge ones", () => {
  for (const bad of ["", null, "just lyrics", "---\nbpm: 89\n---\n# Song spec", "---\nwriter:\nbpm: 89\n---\ntext", "---\nwriter: Dana\n---\n"]) {
    assert.throws(() => parseWriter(bad), /isn't a writer file/);
  }
  assert.throws(() => parseWriter(FILE + "x".repeat(200001)), /too big/);
});

test("a writer file replaces Lyricpad's style and keeps the rules about form", () => {
  const own = songSystemPrompt(null), theirs = songSystemPrompt(parseWriter(FILE));
  assert.match(own, /Not "poetic"/);
  assert.doesNotMatch(theirs, /Not "poetic"|neon/);
  assert.ok(theirs.includes(WRITER_STYLE));
  for (const s of [own, theirs]) assert.match(s, /syllable counts are targets[\s\S]*Return only the lyric lines/);
  assert.match(own, /read the section back as plain speech/);
  assert.doesNotMatch(theirs, /plain speech/);
  assert.match(writerContext(parseWriter(FILE)), /Plain words/);
});
