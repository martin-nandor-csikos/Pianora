// Chord definitions & curated per-section chord progressions for all 46 pieces (31 classical + 15 jazz).
const CHORDS = {
  C: { abc: ["C", "E", "G"], en: "C major", hu: "C-dúr", notes: "C–E–G" },
  C6: { abc: ["C", "E", "G", "A"], en: "C6", hu: "C6", notes: "C–E–G–A" },
  Cm: { abc: ["C", "_E", "G"], en: "C minor", hu: "C-moll", notes: "C–E♭–G" },
  Cm7: { abc: ["C", "_E", "G", "_B"], en: "C minor 7", hu: "C-moll7", notes: "C–E♭–G–B♭" },
  C7: { abc: ["C", "E", "G", "_B"], en: "C7", hu: "C7", notes: "C–E–G–B♭" },
  Cmaj7: { abc: ["C", "E", "G", "B"], en: "C major 7", hu: "C-dúr7", notes: "C–E–G–B" },
  "C#": { abc: ["^C", "^E", "^G"], en: "C♯ major", hu: "C♯-dúr", notes: "C♯–F–G♯" },
  "C#m": { abc: ["^C", "E", "^G"], en: "C♯ minor", hu: "C♯-moll", notes: "C♯–E–G♯" },
  "C#7": { abc: ["^C", "^E", "^G", "B"], en: "C♯7", hu: "C♯7", notes: "C♯–F–G♯–B" },
  "C#dim": { abc: ["^C", "E", "G"], en: "C♯ diminished", hu: "C♯ szűkített", notes: "C♯–E–G" },
  Db: { abc: ["_D", "F", "_A"], en: "D♭ major", hu: "D♭-dúr", notes: "D♭–F–A♭" },
  Dbmaj7: { abc: ["_D", "F", "_A", "c"], en: "D♭ major 7", hu: "D♭-dúr7", notes: "D♭–F–A♭–C" },
  Db7: { abc: ["_D", "F", "_A", "B"], en: "D♭7", hu: "D♭7", notes: "D♭–F–A♭–C♭" },
  D: { abc: ["D", "^F", "A"], en: "D major", hu: "D-dúr", notes: "D–F♯–A" },
  Dm: { abc: ["D", "F", "A"], en: "D minor", hu: "D-moll", notes: "D–F–A" },
  D7: { abc: ["D", "^F", "A", "c"], en: "D7", hu: "D7", notes: "D–F♯–A–C" },
  "D7#11": { abc: ["D", "^F", "^G", "c"], en: "D7(♯11)", hu: "D7(♯11)", notes: "D–F♯–G♯–C" },
  Dm7: { abc: ["D", "F", "A", "c"], en: "D minor 7", hu: "D-moll7", notes: "D–F–A–C" },
  Dm11: { abc: ["D", "G", "c", "f"], en: "D minor 11 (So What)", hu: "D-moll11 (So What)", notes: "D–G–C–F" },
  Dm7b5: { abc: ["D", "F", "_A", "c"], en: "D half-diminished", hu: "D félszűkített", notes: "D–F–A♭–C" },
  Dmaj7: { abc: ["D", "^F", "A", "^c"], en: "D major 7", hu: "D-dúr7", notes: "D–F♯–A–C♯" },
  "D#7": { abc: ["^D", "^F", "^A", "^c"], en: "D♯7", hu: "D♯7", notes: "D♯–G–A♯–C♯" },
  "D#dim": { abc: ["^D", "^F", "A"], en: "D♯ diminished", hu: "D♯ szűkített", notes: "D♯–F♯–A" },
  Eb: { abc: ["_E", "G", "_B"], en: "E♭ major", hu: "E♭-dúr", notes: "E♭–G–B♭" },
  Ebmaj7: { abc: ["_E", "G", "_B", "d"], en: "E♭ major 7", hu: "E♭-dúr7", notes: "E♭–G–B♭–D" },
  Ebm: { abc: ["_E", "_G", "_B"], en: "E♭ minor", hu: "E♭-moll", notes: "E♭–G♭–B♭" },
  Ebm7: { abc: ["_E", "_G", "_B", "_d"], en: "E♭ minor 7", hu: "E♭-moll7", notes: "E♭–G♭–B♭–D♭" },
  Ebm11: { abc: ["_E", "_A", "_d", "_g"], en: "E♭ minor 11 (So What)", hu: "E♭-moll11 (So What)", notes: "E♭–A♭–D♭–G♭" },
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
  "F#m7b5": { abc: ["^F", "A", "c", "e"], en: "F♯ half-diminished", hu: "F♯ félszűkített", notes: "F♯–A–C–E" },
  "F#7": { abc: ["^F", "^A", "^c", "e"], en: "F♯7", hu: "F♯7", notes: "F♯–A♯–C♯–E" },
  "F#dim": { abc: ["^F", "A", "c"], en: "F♯ diminished", hu: "F♯ szűkített", notes: "F♯–A–C" },
  Gb: { abc: ["_G", "_B", "_d"], en: "G♭ major", hu: "G♭-dúr", notes: "G♭–B♭–D♭" },
  Gbm: { abc: ["_G", "A", "_d"], en: "G♭ minor", hu: "G♭-moll", notes: "G♭–A–D♭" },
  Gbmaj7: { abc: ["_G", "_B", "_d", "f"], en: "G♭ major 7", hu: "G♭-dúr7", notes: "G♭–B♭–D♭–F" },
  G: { abc: ["G", "B", "d"], en: "G major", hu: "G-dúr", notes: "G–B–D" },
  Gm: { abc: ["G", "_B", "d"], en: "G minor", hu: "G-moll", notes: "G–B♭–D" },
  Gm7: { abc: ["G", "_B", "d", "f"], en: "G minor 7", hu: "G-moll7", notes: "G–B♭–D–F" },
  G7: { abc: ["G", "B", "d", "f"], en: "G7", hu: "G7", notes: "G–B–D–F" },
  Gmaj7: { abc: ["G", "B", "d", "^f"], en: "G major 7", hu: "G-dúr7", notes: "G–B–D–F♯" },
  "G#7": { abc: ["^G", "c", "^d", "^f"], en: "G♯7", hu: "G♯7", notes: "G♯–B♯–D♯–F♯" },
  "G#m": { abc: ["^G", "B", "^d"], en: "G♯ minor", hu: "G♯-moll", notes: "G♯–B–D♯" },
  "G#dim": { abc: ["^G", "B", "d"], en: "G♯ diminished", hu: "G♯ szűkített", notes: "G♯–B–D" },
  Ab: { abc: ["_A", "c", "_e"], en: "A♭ major", hu: "A♭-dúr", notes: "A♭–C–E♭" },
  Abmaj7: { abc: ["_A", "c", "_e", "g"], en: "A♭ major 7", hu: "A♭-dúr7", notes: "A♭–C–E♭–G" },
  Abm7: { abc: ["_A", "B", "_e", "_g"], en: "A♭ minor 7", hu: "A♭-moll7", notes: "A♭–C♭–E♭–G♭" },
  Ab7: { abc: ["_A", "c", "_e", "_g"], en: "A♭7", hu: "A♭7", notes: "A♭–C–E♭–G♭" },
  A: { abc: ["A", "^c", "e"], en: "A major", hu: "A-dúr", notes: "A–C♯–E" },
  Am: { abc: ["A", "c", "e"], en: "A minor", hu: "A-moll", notes: "A–C–E" },
  A7: { abc: ["A", "^c", "e", "g"], en: "A7", hu: "A7", notes: "A–C♯–E–G" },
  Am7: { abc: ["A", "c", "e", "g"], en: "A minor 7", hu: "A-moll7", notes: "A–C–E–G" },
  Amaj7: { abc: ["A", "^c", "e", "^g"], en: "A major 7", hu: "A-dúr7", notes: "A–C♯–E–G♯" },
  Bb: { abc: ["_B", "d", "f"], en: "B♭ major", hu: "B-dúr", notes: "B♭–D–F" },
  Bbm: { abc: ["_B", "_d", "f"], en: "B♭ minor", hu: "B-moll", notes: "B♭–D♭–F" },
  Bbm7: { abc: ["_B", "_d", "f", "_a"], en: "B♭ minor 7", hu: "B-moll7", notes: "B♭–D♭–F–A♭" },
  Bb7: { abc: ["_B", "d", "f", "_a"], en: "B♭7", hu: "B7", notes: "B♭–D–F–A♭" },
  B: { abc: ["B", "^d", "^f"], en: "B major", hu: "H-dúr", notes: "B–D♯–F♯" },
  Bm: { abc: ["B", "d", "^f"], en: "B minor", hu: "H-moll", notes: "B–D–F♯" },
  B7: { abc: ["B", "^d", "^f", "a"], en: "B7", hu: "H7", notes: "B–D♯–F♯–A" },
  Bm7: { abc: ["B", "d", "^f", "a"], en: "B minor 7", hu: "H-moll7", notes: "B–D–F♯–A" },
  Bm7b5: { abc: ["B", "d", "f", "a"], en: "B half-diminished", hu: "H félszűkített", notes: "B–D–F–A" },
  Bdim: { abc: ["B", "d", "f"], en: "B diminished", hu: "H szűkített", notes: "B–D–F" },
};

// Curated chord progressions for every section of all 46 pieces.
export const sectionChords = {
  1: [
    { chords: ["C", "G", "C"], prog: "I → V → I", arp: false },
    { chords: ["C", "G7", "C"], prog: "I → V7 → I", arp: false },
    { chords: ["G", "C", "G7"], prog: "V → I → V7", arp: false },
    { chords: ["C", "G7", "C"], prog: "I → V7 → I", arp: false },
  ],
  2: [
    { chords: ["C", "F", "G", "C"], prog: "I → IV → V → I", arp: false },
    { chords: ["C", "F", "C", "G"], prog: "I → IV → I → V", arp: false },
    { chords: ["C", "F", "G", "C"], prog: "I → IV → V → I", arp: false },
  ],
  3: [
    { chords: ["C", "F", "G7", "C"], prog: "I → IV → V7 → I", arp: true },
    { chords: ["Am", "G7", "C", "F"], prog: "vi → V7 → I → IV", arp: true },
    { chords: ["Dm", "G7", "C"], prog: "ii → V7 → I", arp: true },
  ],
  4: [
    { chords: ["Am", "G", "F", "E"], prog: "i → VII → VI → V", arp: false },
    { chords: ["Am", "G", "E", "Am"], prog: "i → VII → V → i", arp: false },
    { chords: ["C", "G", "Am", "E"], prog: "III → VII → i → V", arp: false },
    { chords: ["C", "G", "E", "Am"], prog: "III → VII → V → i", arp: false },
  ],
  5: [
    { chords: ["G", "C", "D7", "G"], prog: "I → IV → V7 → I", arp: false },
    { chords: ["G", "C", "Am", "D7"], prog: "I → IV → ii → V7", arp: false },
    { chords: ["G", "D", "A7", "D", "G"], prog: "I → V → V7/V → V → I", arp: false },
  ],
  6: [
    { chords: ["F", "Bb", "C", "F"], prog: "I → IV → V → I", arp: false },
    { chords: ["Gm", "D7", "C", "F"], prog: "ii → V7/ii → V → I", arp: false },
    { chords: ["Bb", "C7", "F"], prog: "IV → V7 → I", arp: false },
  ],
  7: [
    { chords: ["D", "A7", "D"], prog: "I → V7 → I", arp: false },
    { chords: ["A", "E7", "A"], prog: "V → V7/V → V", arp: false },
    { chords: ["D", "A7", "D"], prog: "I → V7 → I", arp: false },
  ],
  8: [
    { chords: ["Gm", "Eb", "D7", "Gm"], prog: "i → VI → V7 → i", arp: false },
    { chords: ["Gm", "Cm", "D7", "Gm"], prog: "i → iv → V7 → i", arp: false },
    { chords: ["Bb", "F7", "Cm", "D7", "Gm"], prog: "III → V7/III → iv → V7 → i", arp: false },
  ],
  9: [
    { chords: ["C", "F", "G7", "C"], prog: "I → IV → V7 → I", arp: false },
    { chords: ["G", "G7", "C", "Am"], prog: "V → V7 → I → vi", arp: false },
    { chords: ["C", "F", "G7", "C"], prog: "I → IV → V7 → I", arp: false },
  ],
  10: [
    { chords: ["Am", "E", "Am"], prog: "i → V → i", arp: false },
    { chords: ["F", "C", "F", "E"], prog: "VI → III → VI → V", arp: false },
    { chords: ["Am", "E", "Am"], prog: "i → V → i", arp: false },
  ],
  11: [
    { chords: ["Am", "Dm", "C", "G7"], prog: "i → iv → III → V7/III", arp: false },
    { chords: ["E7", "Am", "Dm", "E7"], prog: "V7 → i → iv → V7", arp: false },
    { chords: ["Am", "Dm", "E7", "Am"], prog: "i → iv → V7 → i", arp: false },
  ],
  12: [
    { chords: ["C", "Dm7", "G7", "C", "Am", "D7", "G"], prog: "I → ii7 → V7 → I → vi → V7/V → V", arp: true },
    { chords: ["Dm", "C", "Fmaj7", "Dm7", "G7", "C"], prog: "ii → I → IVmaj7 → ii7 → V7 → I", arp: true },
    { chords: ["C7", "Fmaj7", "F#dim", "G7", "C"], prog: "V7/IV → IVmaj7 → vii°/V → V7 → I", arp: true },
    { chords: ["C7", "Dm7", "G7", "C"], prog: "I(pedal) → ii7 → V7 → I", arp: true },
  ],
  13: [
    { chords: ["C", "G7", "D7", "G"], prog: "I → V7 → V7/V → V", arp: true },
    { chords: ["Cm", "G7", "C"], prog: "i → V7 → I", arp: true },
    { chords: ["C", "F", "G7", "C"], prog: "I → IV → V7 → I", arp: true },
  ],
  14: [
    { chords: ["G", "C", "D7", "G"], prog: "I → IV → V7 → I", arp: true },
    { chords: ["D", "D7", "G", "C"], prog: "V → V7 → I → IV", arp: true },
    { chords: ["G", "C", "D7", "G"], prog: "I → IV → V7 → I", arp: true },
  ],
  15: [
    { chords: ["Cm", "G7", "Cm"], prog: "i → V7 → i", arp: false },
    { chords: ["C", "G7", "Dm", "C"], prog: "I → V7 → ii → I", arp: false },
    { chords: ["Cm", "G7", "Cm"], prog: "i → V7 → i", arp: false },
  ],
  16: [
    { chords: ["Gmaj7", "Dmaj7"], prog: "IVmaj7 → Imaj7", arp: true },
    { chords: ["F#m", "Bm", "Em7", "Dm", "Am"], prog: "iii → vi → ii7 → i → v", arp: true },
    { chords: ["Gmaj7", "Dmaj7"], prog: "IVmaj7 → Imaj7", arp: true },
    { chords: ["F#m", "Bm", "Em7", "Dm"], prog: "iii → vi → ii7 → i", arp: true },
  ],
  17: [
    { chords: ["Am", "E", "Am"], prog: "i → V → i", arp: true },
    { chords: ["C", "G", "Am", "E"], prog: "III → VII → i → V", arp: true },
    { chords: ["Am", "E", "Am"], prog: "i → V → i", arp: true },
  ],
  18: [
    { chords: ["A", "E7", "A"], prog: "I → V7 → I", arp: true },
    { chords: ["A", "D", "E7", "A"], prog: "I → IV → V7 → I", arp: true },
  ],
  19: [
    { chords: ["E", "A", "B7", "E"], prog: "I → IV → V7 → I", arp: false },
    { chords: ["F#m", "B7", "E"], prog: "ii → V7 → I", arp: false },
  ],
  20: [
    { chords: ["F#m", "D", "C#7", "Bm"], prog: "i → VI → V7 → iv", arp: false },
    { chords: ["F#m", "D", "C#7", "F#m"], prog: "i → VI → V7 → i", arp: false },
  ],
  21: [
    { chords: ["Am", "Dm", "G7", "C"], prog: "i → iv → V7/III → III", arp: false },
    { chords: ["E7", "Am", "Dm", "G7", "C"], prog: "V7 → i → iv → V7/III → III", arp: true },
    { chords: ["E7", "Am"], prog: "V7 → i", arp: false },
    { chords: ["Am", "Dm", "E7", "Am"], prog: "i → iv → V7 → i", arp: false },
  ],
  22: [
    { chords: ["Em", "B7", "Am", "F#dim"], prog: "i → V7 → iv → ii°", arp: false },
    { chords: ["Em", "E7", "Am", "B7"], prog: "i → V7/iv → iv → V7", arp: false },
    { chords: ["Am", "B7", "Em"], prog: "iv → V7 → i", arp: false },
  ],
  23: [
    { chords: ["E7", "A"], prog: "V7 → I", arp: false },
    { chords: ["F#7", "Bm", "E7", "A"], prog: "V7/ii → ii → V7 → I", arp: false },
  ],
  24: [
    { chords: ["Cm", "Fm", "G7", "Ab", "Eb"], prog: "i → iv → V7 → VI → III", arp: false },
    { chords: ["Cm", "Ab", "G7", "Cm"], prog: "i → VI → V7 → i", arp: false },
    { chords: ["Cm", "Ab", "G7", "Cm"], prog: "i → VI → V7 → i", arp: false },
  ],
  25: [
    { chords: ["Bm", "G", "C#dim", "F#7"], prog: "i → VI → ii° → V7", arp: true },
    { chords: ["Bm", "C", "Em", "F#7"], prog: "i → ♭II → iv → V7", arp: true },
    { chords: ["G", "Em", "F#7", "Bm"], prog: "VI → iv → V7 → i", arp: true },
  ],
  26: [
    { chords: ["C#m", "F#m", "E7"], prog: "i → iv → V7/III", arp: false },
    { chords: ["F#m", "G#7", "C#m"], prog: "iv → V7 → i", arp: false },
  ],
  27: [
    { chords: ["C#m", "A", "D", "G#7"], prog: "i → VI → ♭II → V7", arp: true },
    { chords: ["C#m", "G#7", "F#m", "B7", "E"], prog: "i → V7 → iv → V7/III → III", arp: true },
    { chords: ["E", "Em", "B", "G#m", "C#7"], prog: "III → iii → VII → v → V7/iv", arp: true },
    { chords: ["F#m", "C#m", "G#7"], prog: "iv → i → V7 (pedal)", arp: true },
    { chords: ["C#m", "G#7", "F#m", "B7", "E"], prog: "i → V7 → iv → V7/III → III", arp: true },
    { chords: ["C#m", "G#7", "C#m"], prog: "i → V7 → i", arp: true },
  ],
  28: [
    { chords: ["Am", "E", "C", "G"], prog: "i → V → III → VII", arp: true },
    { chords: ["F", "C", "G7", "Am"], prog: "VI → III → V7/III → i", arp: true },
    { chords: ["Dm", "A7", "Am", "E7"], prog: "iv → V7/iv → i → V7", arp: true },
    { chords: ["Am", "E", "Am"], prog: "i → V → i", arp: true },
  ],
  29: [
    { chords: ["C#m", "F#m", "G#7"], prog: "i → iv → V7", arp: false },
    { chords: ["C#m", "C#7", "F#m", "G#7"], prog: "i → V7/iv → iv → V7", arp: false },
    { chords: ["A", "F#m", "C#m", "D#7", "G#7"], prog: "VI → iv → i → V7/V → V7", arp: false },
    { chords: ["C#m", "F#m", "G#7", "C#m"], prog: "i → iv → V7 → i", arp: false },
    { chords: ["C#m", "G#7", "C#"], prog: "i → V7 → I (Picardy)", arp: false },
  ],
  30: [
    { chords: ["C#m", "F#m", "G#7"], prog: "i → iv → V7", arp: false },
    { chords: ["C#m", "C#7", "F#m", "G#7"], prog: "i → V7/iv → iv → V7", arp: true },
    { chords: ["A", "F#m", "G#7", "C#m"], prog: "VI → iv → V7 → i", arp: true },
    { chords: ["G#7", "D#7", "A7", "G#7"], prog: "V7 → V7/V → ♭VI7 → V7", arp: true },
    { chords: ["C#m", "F#m", "G#7", "C#m"], prog: "i → iv → V7 → i", arp: true },
    { chords: ["C#m", "G#7", "C#"], prog: "i → V7 → I (Picardy)", arp: true },
  ],
  31: [
    { chords: ["Db", "Fm", "Bbm7", "Ab7"], prog: "I → iii → vi7 → V7", arp: false },
    { chords: ["Ebm7", "Bbm7", "Fm7", "Db", "Gb"], prog: "ii7 → vi7 → iii7 → I → IV", arp: false },
    { chords: ["Ebm7", "Gb", "Ab7", "Bbm7"], prog: "ii7 → IV → V7 → vi7", arp: false },
    { chords: ["Db", "Gbmaj7", "Ebm7", "Ab7"], prog: "I → IVmaj7 → ii7 → V7", arp: true },
    { chords: ["Ebm7", "Ab7", "Db", "Gbm"], prog: "ii7 → V7 → I → iv", arp: true },
    { chords: ["Fm", "Bbm", "Ebm7", "Ab7"], prog: "iii → vi → ii7 → V7", arp: true },
    { chords: ["Db", "Bbm7", "Ebm7", "Ab7"], prog: "I → vi7 → ii7 → V7", arp: true },
    { chords: ["Dbmaj7", "Db"], prog: "Imaj7 → I", arp: true },
  ],
  // === JAZZ REPERTOIRE (#32–#46) ===
  32: [
    { chords: ["C", "G7", "C"], prog: "I → V7 → I", arp: false },
    { chords: ["C", "F", "C", "G7", "C"], prog: "I → IV → I → V7 → I", arp: false },
  ],
  33: [
    { chords: ["C7", "F7", "C7"], prog: "I7 → IV7 → I7 (12-bar blues)", arp: false },
    { chords: ["G7", "F7", "C7", "G7"], prog: "V7 → IV7 → I7 → V7 (turnaround)", arp: false },
  ],
  34: [
    { chords: ["C", "G7", "C"], prog: "I → V7 → I", arp: false },
    { chords: ["C", "F", "D7", "G7", "C"], prog: "I → IV → V7/V → V7 → I", arp: false },
  ],
  35: [
    { chords: ["F7", "Bb7", "F7"], prog: "I7 → IV7 → I7 (F blues)", arp: false },
    { chords: ["C7", "Bb7", "F7", "C7"], prog: "V7 → IV7 → I7 → V7 (turnaround)", arp: false },
  ],
  36: [
    { chords: ["Am", "E7", "Am"], prog: "i → V7 → i", arp: true },
    { chords: ["Dm", "F", "E7", "Am"], prog: "iv → VI → V7 → i", arp: true },
  ],
  37: [
    { chords: ["Am7", "D7", "Gmaj7", "Cmaj7"], prog: "ii7 → V7 → Imaj7 → IVmaj7", arp: true },
    { chords: ["F#m7b5", "B7", "Em7"], prog: "iiø7 → V7 → i7 (minor ii–V–i)", arp: true },
    { chords: ["Am7", "D7", "Gmaj7", "F#m7b5", "B7", "Em"], prog: "ii7 → V7 → I → iiø7 → V7 → i", arp: true },
  ],
  38: [
    { chords: ["Cm7", "Fm7", "Dm7b5", "G7"], prog: "i7 → iv7 → iiø7 → V7", arp: false },
    { chords: ["Ebm7", "Ab7", "Dbmaj7", "G7", "Cm7"], prog: "ii7 → V7 → ♭IImaj7 → V7 → i7", arp: false },
  ],
  39: [
    { chords: ["Am7", "Dm7", "G7", "Cmaj7"], prog: "vi7 → ii7 → V7 → Imaj7 (circle of fifths)", arp: false },
    { chords: ["Fmaj7", "Bm7b5", "E7", "Am7"], prog: "IVmaj7 → viiø7 → V7/vi → vi7", arp: false },
    { chords: ["Dm7", "G7", "Cmaj7", "Am7"], prog: "ii7 → V7 → Imaj7 → vi7", arp: false },
  ],
  40: [
    { chords: ["C6", "D7#11", "Dm7", "G7"], prog: "I6 → II7(♯11) → ii7 → V7", arp: false },
    { chords: ["Fmaj7", "D7", "Dm7", "G7"], prog: "IVmaj7 → II7 → ii7 → V7 (bridge)", arp: false },
    { chords: ["C6", "D7#11", "Dm7", "G7", "C6"], prog: "I6 → II7(♯11) → ii7 → V7 → I6", arp: false },
  ],
  41: [
    { chords: ["Ab", "Eb7", "Ab"], prog: "I → V7 → I (stride)", arp: false },
    { chords: ["Ab", "Db", "Bb7", "Eb7"], prog: "I → IV → V7/V → V7", arp: false },
    { chords: ["Db", "Ab", "Eb7", "Ab"], prog: "IV → I → V7 → I", arp: false },
  ],
  42: [
    { chords: ["Fmaj7", "G7", "Gm7", "C7"], prog: "Imaj7 → II7 → ii7 → V7", arp: false },
    { chords: ["Gbmaj7", "B7", "F#m7", "D7"], prog: "♭IImaj7 → ♯IV7 → ♯im7 → VI7 (bridge)", arp: false },
    { chords: ["Gm7", "Eb7", "Am7", "D7", "Gm7", "C7"], prog: "ii7 → ♭VII7 → iii7 → VI7 → ii7 → V7", arp: false },
    { chords: ["Fmaj7", "G7", "Gm7", "C7", "Fmaj7"], prog: "Imaj7 → II7 → ii7 → V7 → Imaj7", arp: false },
  ],
  43: [
    { chords: ["Ebm7", "Bbm7"], prog: "i7 → v7 (5/4 vamp)", arp: false },
    { chords: ["B", "Abm7", "Bbm7", "Ebm7"], prog: "♭VI → iv7 → v7 → i7 (bridge)", arp: false },
    { chords: ["Ebm7", "Bbm7", "Ebm7"], prog: "i7 → v7 → i7", arp: false },
  ],
  44: [
    { chords: ["Fmaj7", "A7", "Dm7", "Bb7"], prog: "Imaj7 → III7 → vi7 → IV7", arp: true },
    { chords: ["Dm7", "Gm7", "C7", "Fmaj7"], prog: "vi7 → ii7 → V7 → Imaj7", arp: true },
    { chords: ["Fmaj7", "A7", "Dm7", "C7", "Fmaj7"], prog: "Imaj7 → III7 → vi7 → V7 → Imaj7", arp: true },
  ],
  45: [
    { chords: ["Ebmaj7", "Bbm7", "Eb7", "Abmaj7"], prog: "Imaj7 → v7 → V7/IV → IVmaj7", arp: true },
    { chords: ["Abm7", "Db7", "Ebmaj7", "Cm7", "Fm7", "Bb7"], prog: "iv7 → ♭VII7 → Imaj7 → vi7 → ii7 → V7", arp: true },
    { chords: ["Bbm7", "Eb7", "Abmaj7", "Fm7", "Bb7", "Ebmaj7"], prog: "v7 → V7/IV → IVmaj7 → ii7 → V7 → Imaj7", arp: true },
  ],
  46: [
    { chords: ["Dm11", "Dm7"], prog: "i11 → i7 (D Dorian vamp)", arp: false },
    { chords: ["Ebm11", "Ebm7"], prog: "♭ii11 → ♭ii7 (E♭ Dorian shift)", arp: false },
    { chords: ["Dm11", "Dm7"], prog: "i11 → i7 (D Dorian return)", arp: false },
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
  const flow = spec.chords.join(" → ");
  const progLine = spec.prog ? `${flow} (${spec.prog})` : flow;
  const list = spec.chords
    .map((sym) => {
      const c = CHORDS[sym];
      return c ? `${lang === "hu" ? c.hu : c.en} (${c.notes})` : sym;
    })
    .join(", ");
  if (lang === "hu") {
    return spec.arp
      ? `Akkordmenet: ${progLine}. Ez a szakasz ezeket az akkordokat bontja fel arpeggiókká: ${list}. Először üsd le egyszerre a teljes akkordot, hogy a kezed megjegyezze a formát, majd játszd le egyenletesen a bontott hangokat.`
      : `Akkordmenet: ${progLine}. A következő szakasz ezekre az akkordokra épül: ${list}. Nyomd le együtt az akkord hangjait, hallgasd meg, hogyan fűződnek egymásba, és figyeld meg, hogyan segítenek a kottaolvasásban.`;
  }
  return spec.arp
    ? `Chord progression: ${progLine}. This section turns these chords into arpeggios: ${list}. Press each blocked chord first so your hand learns the shape, then roll the notes smoothly one after another.`
    : `Chord progression: ${progLine}. The next section follows this harmonic path: ${list}. Press each chord together to hear how the harmony moves from tension to resolution.`;
}
