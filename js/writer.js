// Writer files: how one songwriter thinks and writes, plus their songs. Penprint (a Claude skill)
// makes them. A loaded file is kept in this browser and goes to the AI with each request. No DOM code here.
//
//   ---
//   writer: Dana
//   ---
//   (their style and songs, as Markdown)

const STORE_KEY = "gpsongtools.writer.v1";
const MAX_CHARS = 200000;

/** Read a writer file. Returns { name, text }, or throws with a message for the user. */
export function parseWriter(source) {
  const src = String(source || "").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(src);
  const name = /^writer:[ \t]*(\S.*)$/m.exec(m?.[1] || "")?.[1].trim().slice(0, 60);
  const text = m?.[2].trim();
  if (!name || !text) throw new Error("This isn't a writer file. Choose the .writer.md file that Penprint made.");
  if (src.length > MAX_CHARS) throw new Error("This writer file is too big. Make one with fewer songs.");
  return { name, text };
}

/** The part of the request that carries the writer file. The instructions that follow refer to it. */
export const writerContext = (writer) => `<writer_file>\n${writer.text}\n</writer_file>`;

export const WRITER_STYLE = `Write as the songwriter described in the writer file above. Think it through the way they do, then say it the way they would. The writer file decides the style; this request decides the topic, the form and the answer's format. Never reuse or lightly reword a line from their songs.`;

export function loadWriter() {
  try { return parseWriter(localStorage.getItem(STORE_KEY)); } catch { return null; }
}
/** Keep the file in this browser (null removes it). Returns false if the browser wouldn't store it. */
export function saveWriter(source) {
  try {
    source == null ? localStorage.removeItem(STORE_KEY) : localStorage.setItem(STORE_KEY, source);
    return true;
  } catch { return false; }
}
