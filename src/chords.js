// Chord definitions & curated per-section chord progressions for all 31 pieces.
// Each chord has ABC pitches (around middle C for clear reading) and note names.
const CHORDS = {
  C: { abc: ["C", "E", "G"], en: "C major", hu: "C-dúr", notes: "C–E–G" },
  Cm: { abc: ["C", "_E", "G"], en: "C minor", hu: "C-moll", notes: "C–E♭–G" },
  C7: { abc: ["C", "E", "G", "_B"], en: "C7", hu: "C7", notes: "C–E–G–B♭" },
  Cmaj7: { abc: ["C", "E", "G", "B"], en: "C major 7", hu: "C-dúr7", notes: "C–E–G–B" },
  "C#": { abc: ["^C", "^E", "^G"], en: "C♯ major", hu: "C♯-dúr", notes: "C♯–F–G♯" },
  "C#m": { abc: ["^C", "E", "^G"], en: "C♯ minor", hu: "C♯-moll", notes: "C♯–E–G♯" },
  "C#7": { abc: ["^C", "^E", "^G", "B"], en: "C♯7", hu: "C♯7", notes: "C♯–F–G♯–B" },
  "C#dim": { abc: ["^C", "E", "G"], en: "C♯ diminished", hu: "C♯ szűkített", notes: "C♯–E–G" },
  Db: { abc: ["_D", "F", "_A"], en: "D♭ major", hu: "D♭-dúr", notes: "D♭–F–A♭" },
  Dbmaj7: { abc: ["_D", "F", "_A", "c"], en: "D♭ major 7", hu: "D♭-dúr7", notes: "D♭–F–A♭–C" },
  Db7: { abc: ["_D", "F", "_A", "_c"], en: "D♭7", hu: "D♭7", notes: "D♭–F–A♭–B" },
  D: { abc: ["D", "^F", "A"], en: "D major", hu: "D-dúr", notes: "D–F♯–A" },
  Dm: { abc: ["D", "F", "A"], en: "D minor", hu: "D-moll", notes: "D–F–A" },
  D7: { abc: ["D", "^F", "A", "c"], en: "D7", hu: "D7", notes: "D–F♯–A–C" },
  Dm7: { abc: ["D", "F", "A", "c"], en: "D minor 7", hu: "D-moll7", notes: "D–F–A–C" },
  Dmaj7: { abc: ["D", "^F", "A", "^c"], en: "D major 7", hu: "D-dúr7", notes: "D–F♯–A–C♯" },
  "D#7": { abc: ["^D", "^F", "^A", "^c"], en: "D♯7", hu: "D♯7", notes: "D♯–G–A♯–C♯" },
  "D#dim": { abc: ["^D", "^F", "A"], en: "D♯ diminished", hu: "D♯ szűkített", notes: "D♯–F♯–A" },
  Eb: { abc: ["_E", "G", "_B"], en: "E♭ major", hu: "E♭-dúr", notes: "E♭–G–B♭" },
  Ebm: { abc: ["_E", "_G", "_B"], en: "E♭ minor", hu: "E♭-moll", notes: "E♭–G♭–B♭" },
  Ebm7: { abc: ["_E", "_G", "_B", "_d"], en: "E♭ minor 7", hu: "E♭-moll7", notes: "E♭–G♭–B♭–D♭" },
  Eb7: { abc: ["_E", "G", "_B", "_d"], en: "E♭7", hu: "E♭7", notes: "E♭–G–B♭–D♭" },
  E: { abc: ["E", "^G", "B"], en: "E major", hu: "E-dúr", notes: "E–G♯–B" },
  Em: { abc: ["E", "G", "B"], en: "E minor", hu: "E-moll", notes: "E–G–B" },
  E7: { abc: ["E", "^G", "B", "d"], en: "E7", hu: "E7", notes: "E–G♯–B–D" },
  Em7: { abc: ["E", "G", "B", "d"], en: "E minor 7", hu: "E-moll7", notes: "E–G–B–D" },
  F: { abc: ["F", "A", "c"], en: "F major", hu: "F-dúr", notes: "F–A–C" },
  Fm: { abc: ["F", "_A", "c"], en: "F minor", hu: "F-moll", notes: "F–A♭–C" },
  F7: { abc: ["F", "A", "c", "_e"], en: "F7", hu: "F7", notes: "F–A–C–E♭" },
  Fmaj7: { abc: ["F", "A", "c", "e"], en: "F major 7", hu: "F-dúr7", notes: "F–A–C–E" },
  Fm7: { abc: ["F", "_A", "c", "_e"], en: "F minor 7", hu: "F-moll7", notes: "F–A♭–C–E♭" },
  "F#m": { abc: ["^F", "A", "^c"], en: "F♯ minor", hu: "F♯-moll", notes: "F♯–A–C♯" },
  "F#m7": { abc: ["^F", "A", "^c", "e"], en: "F♯ minor 7", hu: "F♯-moll7", notes: "F♯–A–C♯–E" },
  "F#7": { abc: ["^F", "^A", "^c", "e"], en: "F♯7", hu: "F♯7", notes: "F♯–A♯–C♯–E" },
  "F#dim": { abc: ["^F", "A", "c"], en: "F♯ diminished", hu: "F♯ szűkített", notes: "F♯–A–C" },
  Gb: { abc: ["_G", "_B", "_d"], en: "G♭ major", hu: "G♭-dúr", notes: "G♭–B♭–D♭" },
  Gbm: { abc: ["_G", "A", "_d"], en: "G♭ minor", hu: "G♭-moll", notes: "G♭–A–D♭" },
  Gbmaj7: { abc: ["_G", "_B", "_d", "f"], en: "G♭ major 7", hu: "G♭-dúr7", notes: "G♭–B♭–D♭–F" },
  G: { abc: ["G", "B", "d"], en: "G major", hu: "G-dúr", notes: "G–B–D" },
  Gm: { abc: ["G", "_B", "d"], en: "G minor", hu: "G-moll", notes: "G–B♭–D" },
  G7: { abc: ["G", "B", "d", "f"], en: "G7", hu: "G7", notes: "G–B–D–F" },
  Gmaj7: { abc: ["G", "B", "d", "^f"], en: "G major 7", hu: "G-dúr7", notes: "G–B–D–F♯" },
  "G#7": { abc: ["^G", "c", "^d", "^f"], en: "G♯7", hu: "G♯7", notes: "G♯–B♯–D♯–F♯" },
  "G#m": { abc: ["^G", "B", "^d"], en: "G♯ minor", hu: "G♯-moll", notes: "G♯–B–D♯" },
  "G#dim": { abc: ["^G", "B", "d"], en: "G♯ diminished", hu: "G♯ szűkített", notes: "G♯–B–D" },
  Ab: { abc: ["_A", "c", "_e"], en: "A♭ major", hu: "A♭-dúr", notes: "A♭–C–E♭" },
  Ab7: { abc: ["_A", "c", "_e", "_g"], en: "A♭7", hu: "A♭7", notes: "A♭–C–E♭–G♭" },
  A: { abc: ["A", "^c", "e"], en: "A major", hu: "A-dúr", notes: "A–C♯–E" },
  Am: { abc: ["A", "c", "e"], en: "A minor", hu: "A-moll", notes: "A–C–E" },
  A7: { abc: ["A", "^c", "e", "g"], en: "A7", hu: "A7", notes: "A–C♯–E–G" },
  Am7: { abc: ["A", "c", "e", "g"], en: "A minor 7", hu: "A-moll7", notes: "A–C–E–G" },
  Amaj7: { abc: ["A", "^c", "e", "^g"], en: "A major 7", hu: "A-dúr7", notes: "A–C♯–E–G♯" },
  Bb: { abc: ["_B", "d", "f"], en: "B♭ major", hu: "B-dúr", notes: "B♭–D–F" },
  Bbm: { abc: ["_B", "_d", "f"], en: "B♭ minor", hu: "B-moll", notes: "B♭–D♭–F" },
  Bbm7: { abc: ["_B", "_d", "f", "_a"], en: "B♭ minor 7", hu: "B-moll7", notes: "B♭–D♭–F–A♭" },
  B: { abc: ["B", "^d", "^f"], en: "B major", hu: "H-dúr", notes: "B–D♯–F♯" },
  Bm: { abc: ["B", "d", "^f"], en: "B minor", hu: "H-moll", notes: "B–D–F♯" },
  B7: { abc: ["B", "^d", "^f", "a"], en: "B7", hu: "H7", notes: "B–D♯–F♯–A" },
  Bm7: { abc: ["B", "d", "^f", "a"], en: "B minor 7", hu: "H-moll7", notes: "B–D–F♯–A" },
  Bdim: { abc: ["B", "d", "f"], en: "B diminished", hu: "H szűkített", notes: "B–D–F" },
};

// Curated chords for every section of all 31 pieces.
// arp: true means the section breaks these chords into arpeggios / rolling patterns.
export const sectionChords = {
  1: [
    { chords: ["C", "G", "C"], arp: false },
    { chords: ["C", "G7", "C"], arp: false },
    { chords: ["G", "C", "G7"], arp: false },
    { chords: ["C", "G7", "C"], arp: false },
  ],
  2: [
    { chords: ["C", "F", "G", "C"], arp: false },
    { chords: ["C", "F", "C", "G"], arp: false },
    { chords: ["C", "F", "G", "C"], arp: false },
  ],
  3: [
    { chords: ["C", "F", "G7", "C"], arp: true },
    { chords: ["Am", "G7", "C", "F"], arp: true },
    { chords: ["Dm", "G7", "C"], arp: true },
  ],
  4: [
    { chords: ["Am", "G", "F", "E"], arp: false },
    { chords: ["Am", "G", "E", "Am"], arp: false },
    { chords: ["C", "G", "Am", "E"], arp: false },
    { chords: ["C", "G", "E", "Am"], arp: false },
  ],
  5: [
    { chords: ["G", "C", "D7", "G"], arp: false },
    { chords: ["G", "C", "Am", "D7"], arp: false },
    { chords: ["G", "D", "A7", "D", "G"], arp: false },
  ],
  6: [
    { chords: ["F", "Bb", "C", "F"], arp: false },
    { chords: ["Gm", "D7", "C", "F"], arp: false },
    { chords: ["Bb", "C7", "F"], arp: false },
  ],
  7: [
    { chords: ["D", "A7", "D"], arp: false },
    { chords: ["A", "E7", "A"], arp: false },
    { chords: ["D", "A7", "D"], arp: false },
  ],
  8: [
    { chords: ["Gm", "Eb", "D7", "Gm"], arp: false },
    { chords: ["Gm", "Cm", "D7", "Gm"], arp: false },
    { chords: ["Bb", "F7", "Cm", "D7", "Gm"], arp: false },
  ],
  9: [
    { chords: ["C", "F", "G7", "C"], arp: false },
    { chords: ["G", "G7", "C", "Am"], arp: false },
    { chords: ["C", "F", "G7", "C"], arp: false },
  ],
  10: [
    { chords: ["Am", "E", "Am"], arp: false },
    { chords: ["F", "C", "F", "E"], arp: false },
    { chords: ["Am", "E", "Am"], arp: false },
  ],
  11: [
    { chords: ["Am", "Dm", "C", "G7"], arp: false },
    { chords: ["E7", "Am", "Dm", "E7"], arp: false },
    { chords: ["Am", "Dm", "E7", "Am"], arp: false },
  ],
  12: [
    { chords: ["C", "Dm7", "G7", "C", "Am", "D7", "G"], arp: true },
    { chords: ["Dm", "C", "Fmaj7", "Dm7", "G7", "C"], arp: true },
    { chords: ["C7", "Fmaj7", "F#dim", "G7", "C"], arp: true },
    { chords: ["C7", "Dm7", "G7", "C"], arp: true },
  ],
  13: [
    { chords: ["C", "G7", "D7", "G"], arp: true },
    { chords: ["Cm", "G7", "C"], arp: true },
    { chords: ["C", "F", "G7", "C"], arp: true },
  ],
  14: [
    { chords: ["G", "C", "D7", "G"], arp: true },
    { chords: ["D", "D7", "G", "C"], arp: true },
    { chords: ["G", "C", "D7", "G"], arp: true },
  ],
  15: [
    { chords: ["Cm", "G7", "Cm"], arp: false },
    { chords: ["C", "G7", "Dm", "C"], arp: false },
    { chords: ["Cm", "G7", "Cm"], arp: false },
  ],
  16: [
    { chords: ["Gmaj7", "Dmaj7"], arp: true },
    { chords: ["F#m", "Bm", "Em7", "Dm", "Am"], arp: true },
    { chords: ["Gmaj7", "Dmaj7"], arp: true },
    { chords: ["F#m", "Bm", "Em7", "Dm"], arp: true },
  ],
  17: [
    { chords: ["Am", "E"], arp: true },
    { chords: ["E", "Am"], arp: true },
    { chords: ["Am", "E", "Am"], arp: true },
  ],
  18: [
    { chords: ["A", "E7", "A"], arp: true },
    { chords: ["A", "D", "E7", "A"], arp: true },
  ],
  19: [
    { chords: ["E", "A", "B7", "E"], arp: false },
    { chords: ["F#m", "B7", "E"], arp: false },
  ],
  20: [
    { chords: ["F#m", "D", "C#7", "Bm"], arp: false },
    { chords: ["F#m", "D", "C#7", "F#m"], arp: false },
  ],
  21: [
    { chords: ["Am", "Dm", "G7", "C"], arp: false },
    { chords: ["E7", "Am", "Dm", "G7", "C"], arp: true },
    { chords: ["E7", "Am"], arp: false },
    { chords: ["Am", "Dm", "E7", "Am"], arp: false },
  ],
  22: [
    { chords: ["Em", "B7", "Am", "F#dim"], arp: false },
    { chords: ["Em", "E7", "Am", "B7"], arp: false },
    { chords: ["Am", "B7", "Em"], arp: false },
  ],
  23: [
    { chords: ["E7", "A"], arp: false },
    { chords: ["F#7", "Bm", "E7", "A"], arp: false },
  ],
  24: [
    { chords: ["Cm", "Fm", "G7", "Ab", "Eb"], arp: false },
    { chords: ["Cm", "Ab", "G7", "Cm"], arp: false },
    { chords: ["Cm", "Ab", "G7", "Cm"], arp: false },
  ],
  25: [
    { chords: ["Bm", "G", "C#dim", "F#7"], arp: true },
    { chords: ["Bm", "C", "Em", "F#7"], arp: true },
    { chords: ["G", "Em", "F#7", "Bm"], arp: true },
  ],
  26: [
    { chords: ["C#m", "F#m", "E7"], arp: false },
    { chords: ["F#m", "G#7", "C#m"], arp: false },
  ],
  27: [
    { chords: ["C#m", "A", "D", "G#7"], arp: true },
    { chords: ["C#m", "G#7", "F#m", "B7", "E"], arp: true },
    { chords: ["E", "Em", "B", "G#m", "C#7"], arp: true },
    { chords: ["F#m", "C#m", "G#7"], arp: true },
    { chords: ["C#m", "G#7", "F#m", "B7", "E"], arp: true },
    { chords: ["C#m", "G#7", "C#m"], arp: true },
  ],
  28: [
    { chords: ["Am", "E", "C", "G"], arp: true },
    { chords: ["F", "C", "G7", "Am"], arp: true },
    { chords: ["Dm", "A7", "Am", "E7"], arp: true },
    { chords: ["Am", "E", "Am"], arp: true },
  ],
  29: [
    { chords: ["C#m", "F#m", "G#7"], arp: false },
    { chords: ["C#m", "C#7", "F#m", "G#7"], arp: false },
    { chords: ["A", "F#m", "C#m", "D#7", "G#7"], arp: false },
    { chords: ["C#m", "F#m", "G#7", "C#m"], arp: false },
    { chords: ["C#m", "G#7", "C#"], arp: false },
  ],
  30: [
    { chords: ["C#m", "F#m", "G#7"], arp: false },
    { chords: ["C#m", "C#7", "F#m", "G#7"], arp: true },
    { chords: ["A", "F#m", "G#7", "C#m"], arp: true },
    { chords: ["G#7", "D#7", "A7", "G#7"], arp: true },
    { chords: ["C#m", "F#m", "G#7", "C#m"], arp: true },
    { chords: ["C#m", "G#7", "C#"], arp: true },
  ],
  31: [
    { chords: ["Db", "Fm", "Bbm7", "Ab7"], arp: false },
    { chords: ["Ebm7", "Bbm7", "Fm7", "Db", "Gb"], arp: false },
    { chords: ["Ebm7", "Gb", "Ab7", "Bbm7"], arp: false },
    { chords: ["Db", "Gbmaj7", "Ebm7", "Ab7"], arp: true },
    { chords: ["Ebm7", "Ab7", "Db", "Gbm"], arp: true },
    { chords: ["Fm", "Bbm", "Ebm7", "Ab7"], arp: true },
    { chords: ["Db", "Bbm7", "Ebm7", "Ab7"], arp: true },
    { chords: ["Dbmaj7", "Db"], arp: true },
  ],
};

export function chordAbc(spec) {
  return spec.chords
    .map((sym) => {
      const c = CHORDS[sym];
      if (!c) return "";
      const block = `"${sym}"[${c.abc.join("")}]2`;
      return spec.arp ? `${block} ${c.abc.join(" ")}` : block;
    })
    .filter(Boolean)
    .join(" | ");
}

export function chordText(spec, lang = "en") {
  const list = spec.chords
    .map((sym) => {
      const c = CHORDS[sym];
      return c ? `${lang === "hu" ? c.hu : c.en} (${c.notes})` : sym;
    })
    .join(", ");
  if (lang === "hu") {
    return spec.arp
      ? `Ez a szakasz ezeket az akkordokat bontja fel arpeggiókká (egyenként megszólaltatott akkordhangokká): ${list}. Először üsd le egyszerre a teljes akkordot, hogy a kezed megjegyezze a formát, majd játszd le egyenletesen a bontott hangokat.`
      : `A következő szakasz ezekre az akkordokra épül: ${list}. Nyomd le együtt az akkord hangjait, hallgasd meg a hangzásukat, és figyeld meg, hogyan segítenek gyorsabban felismerni a kottát.`;
  }
  return spec.arp
    ? `This section turns these chords into arpeggios (playing the chord notes one by one): ${list}. Press each blocked chord first so your hand learns the shape, then roll the notes smoothly one after another.`
    : `The next section is built on these chords: ${list}. Press all notes of each chord together, listen to its color, and notice how recognizing the chord shape makes the upcoming passage easier to read.`;
}
