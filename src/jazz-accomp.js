// Authentic two-hand jazz piano accompaniments (LH bass + RH rhythmic jazz comping voicings)
// for all 15 jazz pieces (#32–#46), matching exact bar counts and chord progressions.

const ROOT = {
  C: 36, "C#": 37, Db: 37, D: 38, "D#": 39, Eb: 39,
  E: 40, F: 41, "F#": 42, Gb: 42, G: 43, "G#": 44,
  Ab: 44, A: 45, "A#": 46, Bb: 46, B: 47,
};

// Right-hand jazz comping voicings (3rds, 7ths, 9ths/6ths in mid-register C4–G5)
const RH = {
  C: [60, 64, 67], C6: [60, 64, 67, 69], C7: [64, 67, 70, 74], Cmaj7: [64, 67, 71, 74],
  Cm: [60, 63, 67], Cm7: [63, 67, 70, 74],
  Dbmaj7: [61, 65, 68, 72], Db7: [61, 65, 68, 71],
  D: [62, 66, 69], Dm: [62, 65, 69], Dm7: [60, 65, 69, 72], Dm7b5: [60, 65, 68, 72],
  D7: [60, 66, 69, 72], "D7#11": [60, 66, 68, 72],
  Ebmaj7: [62, 67, 70, 74], Eb7: [61, 67, 70, 73], Ebm7: [61, 66, 70, 73],
  Em: [64, 67, 71], Em7: [62, 67, 71, 74], E7: [62, 68, 71, 74],
  F: [60, 65, 69], Fmaj7: [60, 64, 69, 72], F7: [63, 69, 72, 74], Fm7: [63, 68, 72, 75],
  "F#m7": [64, 69, 73, 76], "F#m7b5": [64, 69, 72, 76],
  Gbmaj7: [61, 65, 70, 73],
  G: [62, 67, 71], G7: [65, 69, 71, 74], Gmaj7: [62, 66, 71, 74], Gm7: [62, 65, 70, 74],
  Ab: [60, 63, 68], Ab7: [60, 66, 68, 72], Abmaj7: [60, 63, 67, 72], Abm7: [63, 66, 71, 75],
  Am: [60, 64, 69], Am7: [60, 64, 67, 71], A7: [61, 67, 69, 73],
  Bb: [62, 65, 70], Bb7: [62, 68, 70, 74], Bbm7: [61, 65, 68, 72],
  B: [63, 66, 71], B7: [63, 69, 71, 75], Bm7b5: [62, 65, 69, 71],
  Dm11: [62, 67, 72, 76], Ebm11: [63, 68, 73, 77],
};

function rootOf(sym) {
  const m = sym.match(/^([A-G][#b]?)/);
  return ROOT[m[1]] ?? 48;
}

// 1. Walking bass + Charleston swing comping (4/4 = 48 ticks)
function swingBar(sym, nextSym) {
  const r = rootOf(sym);
  const nr = nextSym ? rootOf(nextSym) : r;
  const third = sym.includes("m") && !sym.includes("maj") ? r + 3 : r + 4;
  const fifth = sym.includes("b5") ? r + 6 : r + 7;
  const approach = nr > r ? nr - 1 : nr + 1;
  const lh = [
    [0, 12, r],
    [12, 12, third],
    [24, 12, fifth],
    [36, 12, approach],
  ];
  const ch = RH[sym] || RH.C;
  // Classic Charleston swing comping: beat 1 (dotted quarter) + "and" of beat 2 (anticipated beat 3)
  const rh = [
    [0, 15, ...ch],
    [18, 18, ...ch],
    [42, 6, ...ch],
  ];
  return [rh, lh];
}

// 2. Bossa nova bass + syncopated clave RH comping (4/4 = 48 ticks)
function bossaBar(sym) {
  const r = rootOf(sym);
  const fifth = r + 7 <= 52 ? r + 7 : r - 5;
  const lh = [
    [0, 18, r],
    [18, 6, fifth],
    [24, 18, fifth],
    [42, 6, r],
  ];
  const ch = RH[sym] || RH.C;
  const rh = [
    [0, 12, ...ch],
    [18, 12, ...ch],
    [36, 12, ...ch],
  ];
  return [rh, lh];
}

// 3. Lush jazz ballad accompaniment (4/4 = 48 ticks)
function balladBar(sym) {
  const r = rootOf(sym);
  const fifth = r + 7;
  const lh = [
    [0, 24, r, fifth],
    [24, 24, r + 12],
  ];
  const ch = RH[sym] || RH.C;
  const rh = [
    [6, 18, ...ch],
    [24, 24, ...ch],
  ];
  return [rh, lh];
}

// 4. 5/4 Jazz vamp accompaniment (5/4 = 60 ticks, 3 + 2 grouping)
function fiveBar(sym1, sym2) {
  const r1 = rootOf(sym1), r2 = rootOf(sym2);
  const c1 = RH[sym1], c2 = RH[sym2];
  return [
    [
      [12, 12, ...c1],
      [24, 12, ...c1],
      [48, 12, ...c2],
    ],
    [
      [0, 18, r1],
      [18, 18, r1 + 7],
      [36, 12, r2],
      [48, 12, r2 + 7],
    ],
  ];
}

// 5. Ragtime 2/4 stride accompaniment (2/4 = 24 ticks)
function strideBar(sym) {
  const r = rootOf(sym);
  const fifth = r + 7 <= 52 ? r + 7 : r - 5;
  const ch = RH[sym] || RH.C;
  return [
    [
      [6, 6, ...ch],
      [18, 6, ...ch],
    ],
    [
      [0, 6, r],
      [6, 6, r + 12],
      [12, 6, fifth],
      [18, 6, r + 12],
    ],
  ];
}

function buildProg(list, fn) {
  return list.map((sym, i) => fn(sym, list[i + 1] || list[0]));
}

const ACCOMP = {
  32: buildProg(
    ["C", "C", "C", "C", "C", "C", "C", "G7", "G7", "C", "C7", "F", "F", "C", "G7", "C"],
    swingBar,
  ),
  33: buildProg(
    [
      "C7", "C7", "C7", "C7", "F7", "F7", "C7", "C7", "G7", "F7", "C7", "G7",
      "C7", "C7", "C7", "C7", "F7", "F7", "C7", "C7", "G7", "F7", "C7", "C7",
    ],
    swingBar,
  ),
  34: buildProg(
    [
      "C", "C", "G7", "G7", "C", "C", "G7", "G7", "C", "C", "G7", "G7",
      "C", "F", "C", "G7", "C", "F", "D7", "G7", "C",
    ],
    strideBar,
  ),
  35: buildProg(
    [
      "F7", "F7", "F7", "F7", "Bb7", "Bb7", "F7", "F7", "C7", "Bb7", "F7", "C7",
      "F7", "F7", "F7", "F7", "Bb7", "Bb7", "F7", "F7", "C7", "Bb7", "F7", "F7",
    ],
    swingBar,
  ),
  36: buildProg(
    [
      "Am", "E7", "Am", "E7", "Am", "Dm", "F", "E7",
      "Am", "E7", "Am", "Dm", "F", "Dm", "E7", "Am",
    ],
    balladBar,
  ),
  37: buildProg(
    [
      "Am7", "D7", "Gmaj7", "Cmaj7", "F#m7b5", "B7", "Em7", "Em7",
      "Am7", "D7", "Gmaj7", "Cmaj7", "F#m7b5", "B7", "Em7", "Em7",
      "F#m7b5", "B7", "Em7", "Em7", "Am7", "D7", "Gmaj7", "Gmaj7",
      "F#m7b5", "B7", "Em7", "Am7", "F#m7b5", "B7", "Em7", "Em",
    ],
    swingBar,
  ),
  38: buildProg(
    [
      "Cm7", "Cm7", "Fm7", "Fm7", "Dm7b5", "G7", "Cm7", "Cm7",
      "Ebm7", "Ab7", "Dbmaj7", "Dbmaj7", "Dm7b5", "G7", "Cm7", "Cm7",
    ],
    bossaBar,
  ),
  39: buildProg(
    [
      "Am7", "Dm7", "G7", "Cmaj7", "Fmaj7", "Bm7b5", "E7", "Am7",
      "Dm7", "G7", "Cmaj7", "Am7", "Dm7", "G7", "Cmaj7", "E7",
      "Am7", "Dm7", "G7", "Cmaj7", "Fmaj7", "Bm7b5", "E7", "Am7",
      "Dm7", "G7", "Cmaj7", "Am7", "Dm7", "G7", "G7", "Cmaj7",
    ],
    swingBar,
  ),
  40: buildProg(
    [
      "C6", "C6", "D7#11", "D7#11", "Dm7", "G7", "C6", "G7",
      "C6", "C6", "D7#11", "D7#11", "Dm7", "G7", "C6", "G7",
      "Fmaj7", "Fmaj7", "Fmaj7", "Fmaj7", "D7", "D7", "Dm7", "G7",
      "C6", "C6", "D7#11", "D7#11", "Dm7", "G7", "C6", "C6",
    ],
    swingBar,
  ),
  41: Array.from({ length: 85 }, (_, i) => {
    const prog = ["Ab", "Eb7", "Ab", "Eb7", "Ab", "Db", "Bb7", "Eb7"];
    return strideBar(prog[i % prog.length]);
  }),
  42: buildProg(
    [
      "Fmaj7", "Fmaj7", "G7", "G7", "Gm7", "C7", "Fmaj7", "C7",
      "Fmaj7", "Fmaj7", "G7", "G7", "Gm7", "C7", "Fmaj7", "C7",
      "Gbmaj7", "Gbmaj7", "B7", "B7", "F#m7", "F#m7", "D7", "D7",
      "Gm7", "Gm7", "Eb7", "Eb7", "Am7", "D7", "Gm7", "C7",
      "Fmaj7", "Fmaj7", "G7", "G7", "Gm7", "C7", "Fmaj7", "Fmaj7",
    ],
    bossaBar,
  ),
  43: [
    ...Array.from({ length: 8 }, () => fiveBar("Ebm7", "Bbm7")),
    fiveBar("B", "Abm7"),
    fiveBar("Bbm7", "Ebm7"),
    fiveBar("Abm7", "Bbm7"),
    fiveBar("Ebm7", "Ebm7"),
    fiveBar("B", "Abm7"),
    fiveBar("Bbm7", "Ebm7"),
    fiveBar("Abm7", "Bbm7"),
    fiveBar("Bbm7", "Bbm7"),
    ...Array.from({ length: 8 }, () => fiveBar("Ebm7", "Bbm7")),
  ],
  44: buildProg(
    [
      "Fmaj7", "A7", "Dm7", "Bb7", "Fmaj7", "Gm7", "C7", "Fmaj7",
      "Fmaj7", "A7", "Dm7", "Bb7", "Fmaj7", "Gm7", "C7", "Fmaj7",
      "Dm7", "Gm7", "Dm7", "Bb7", "Dm7", "G7", "Gm7", "C7",
      "Fmaj7", "A7", "Dm7", "Bb7", "Fmaj7", "Gm7", "C7", "Fmaj7",
    ],
    balladBar,
  ),
  45: buildProg(
    [
      "Ebmaj7", "Bbm7", "Eb7", "Abmaj7", "Abm7", "Db7", "Ebmaj7", "Bb7",
      "Ebmaj7", "Bbm7", "Eb7", "Abmaj7", "Abm7", "Db7", "Ebmaj7", "Bb7",
      "Bbm7", "Eb7", "Abmaj7", "Abmaj7", "Cm7", "Fm7", "Bb7", "Bb7",
      "Ebmaj7", "Bbm7", "Eb7", "Abmaj7", "Abm7", "Db7", "Ebmaj7", "Ebmaj7",
    ],
    balladBar,
  ),
  46: buildProg(
    [
      ...Array(16).fill("Dm11"),
      ...Array(8).fill("Ebm11"),
      ...Array(8).fill("Dm11"),
    ],
    swingBar,
  ),
};

export function jazzAccompaniment(n) {
  return ACCOMP[n] || null;
}
