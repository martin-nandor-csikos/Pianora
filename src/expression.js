// Musical expression metadata (tempo/character markings, dynamics, articulations, slurs, fermatas)
// for all 46 pieces (31 classical + 15 jazz).

const DYN_GAIN = {
  pp: 0.38,
  p: 0.56,
  mp: 0.74,
  mf: 0.92,
  f: 1.12,
  ff: 1.32,
};

// style: "legato" | "dance" | "staccato" | "baroque" | "romantic" | "swing" | "bossa" | "ballad" | "ragtime" | "five" | "modal"
const PIECES = {
  1: { tempo: "Allegro ma non troppo", style: "legato", dyn: { 0: "mf", 8: "mp", 12: "f" } },
  2: { tempo: "Allegretto", style: "dance", dyn: { 0: "mf", 4: "p", 8: "mf" } },
  3: { tempo: "Nicht schnell", style: "legato", dyn: { 0: "p", 8: "mf", 16: "p" } },
  4: { tempo: "Andante", style: "legato", dyn: { 0: "mp", 11: "mf", 16: "p" } },
  5: { tempo: "Moderato", style: "dance", dyn: { 0: "mf", 8: "mp", 16: "f", 24: "mf" } },
  6: { tempo: "Menuetto", style: "dance", dyn: { 0: "mf", 8: "p", 16: "mf" } },
  7: { tempo: "Allegretto", style: "dance", dyn: { 0: "f", 8: "p", 20: "f" } },
  8: { tempo: "Moderato", style: "dance", dyn: { 0: "mp", 8: "mf", 16: "p", 24: "mf" } },
  9: { tempo: "Allegro moderato", style: "legato", dyn: { 0: "p", 8: "mf", 16: "p" } },
  10: { tempo: "Munter", style: "staccato", dyn: { 0: "f", 17: "mf", 25: "f" } },
  11: { tempo: "Allegro scherzando", style: "staccato", dyn: { 0: "p", 11: "mf", 19: "f" } },
  12: { tempo: "Moderato", style: "baroque", dyn: { 0: "p", 11: "mp", 19: "mf", 31: "p" }, fermata: true },
  13: { tempo: "Spiritoso", style: "dance", dyn: { 0: "f", 15: "p", 23: "f" } },
  14: { tempo: "Andantino", style: "legato", dyn: { 0: "p", 10: "mp", 20: "pp" } },
  15: { tempo: "Allegro con brio", style: "staccato", dyn: { 0: "f", 24: "p", 56: "f", 85: "ff" } },
  16: { tempo: "Lent et douloureux", style: "romantic", dyn: { 0: "pp", 16: "p", 39: "pp", 64: "p" } },
  17: { tempo: "Poco moto", style: "romantic", dyn: { 0: "pp", 8: "p", 15: "pp" } },
  18: { tempo: "Allegro", style: "baroque", dyn: { 0: "mf", 2: "f" } },
  19: { tempo: "Allegretto", style: "baroque", dyn: { 0: "mp", 5: "mf" } },
  20: { tempo: "Andante", style: "legato", dyn: { 0: "p", 6: "mp" } },
  21: { tempo: "Allegretto", style: "romantic", dyn: { 0: "p", 17: "mf", 33: "p", 41: "mp" } },
  22: { tempo: "Largo", style: "romantic", dyn: { 0: "p", 13: "mf", 16: "f", 19: "pp" }, fermata: true },
  23: { tempo: "Andantino", style: "romantic", dyn: { 0: "p", 9: "mf", 11: "f", 14: "pp" } },
  24: { tempo: "Largo", style: "romantic", dyn: { 0: "ff", 4: "p", 8: "pp" }, fermata: true },
  25: { tempo: "Lento assai", style: "romantic", dyn: { 0: "p", 11: "mf", 18: "pp" } },
  26: { tempo: "Moderato", style: "legato", dyn: { 0: "mp", 3: "mf" } },
  27: { tempo: "Adagio sostenuto", style: "romantic", dyn: { 0: "pp", 4: "p", 31: "mf", 41: "pp", 59: "pp" }, fermata: true },
  28: { tempo: "Poco moto", style: "romantic", dyn: { 0: "pp", 22: "mf", 59: "f", 81: "pp" } },
  29: { tempo: "Lento con gran espressione", style: "romantic", dyn: { 0: "p", 4: "mp", 20: "mf", 45: "p", 57: "pp" }, fermata: true },
  30: { tempo: "Lento con gran espressione", style: "romantic", dyn: { 0: "p", 4: "mp", 20: "mf", 32: "f", 45: "p", 57: "pp" }, fermata: true },
  31: { tempo: "Andante très expressif", style: "romantic", dyn: { 0: "pp", 14: "p", 26: "mp", 42: "mf", 50: "f", 58: "pp" }, fermata: true },
  // Jazz repertoire (#32–#46)
  32: { tempo: "Medium Swing", style: "swing", dyn: { 0: "mf", 8: "f" } },
  33: { tempo: "Medium Blues", style: "swing", dyn: { 0: "mf", 12: "f" } },
  34: { tempo: "Not fast (Ragtime)", style: "ragtime", dyn: { 0: "f", 4: "mf", 12: "f" } },
  35: { tempo: "Medium Blues", style: "swing", dyn: { 0: "mf", 12: "f" } },
  36: { tempo: "Slow Ballad", style: "ballad", dyn: { 0: "mp", 8: "mf", 14: "p" } },
  37: { tempo: "Medium Swing", style: "swing", dyn: { 0: "mp", 16: "mf", 24: "f" } },
  38: { tempo: "Bossa Nova", style: "bossa", dyn: { 0: "mp", 8: "mf" } },
  39: { tempo: "Medium Swing", style: "swing", dyn: { 0: "mf", 16: "f", 24: "mf" } },
  40: { tempo: "Up-tempo Swing", style: "swing", dyn: { 0: "mf", 16: "f", 24: "mf" } },
  41: { tempo: "Tempo di marcia (Ragtime)", style: "ragtime", dyn: { 0: "f", 16: "mf", 32: "f", 56: "ff" } },
  42: { tempo: "Bossa Nova", style: "bossa", dyn: { 0: "mp", 16: "mf", 24: "f", 32: "mp" } },
  43: { tempo: "Vivace", style: "five", dyn: { 0: "mf", 8: "f", 16: "mf" } },
  44: { tempo: "Slow Soulful Ballad", style: "ballad", dyn: { 0: "mp", 16: "mf", 24: "p" } },
  45: { tempo: "Slowly, with expression", style: "ballad", dyn: { 0: "p", 16: "mf", 24: "p" }, fermata: true },
  46: { tempo: "Cool Modal Swing", style: "modal", dyn: { 0: "mp", 16: "mf", 24: "mp" } },
};

export function pieceExpression(n) {
  return PIECES[n] || { tempo: "", style: "legato", dyn: { 0: "mf" } };
}

export function barDynamic(n, barIndex) {
  const dyn = pieceExpression(n).dyn || {};
  return dyn[barIndex] || "";
}

export function dynamicLevel(n, barIndex) {
  const dyn = pieceExpression(n).dyn || {};
  let active = "mf";
  for (const [b, mark] of Object.entries(dyn)) {
    if (+b <= barIndex) active = mark;
  }
  return DYN_GAIN[active] ?? 0.96;
}

// Compute ABC decorations (staccato, accent, fermata) & slur flags for a single event in a bar.
export function eventMarks(n, hand, barIndex, totalBars, e, idx, barEvents, isAccomp = false) {
  const expr = pieceExpression(n);
  const style = expr.style;
  let staccato = false;
  let accent = false;
  let fermata = false;

  if (!e.p.length) return { staccato, accent, fermata, dyn: "" };

  // Dynamic marking on first sounded note of the bar (prefer RH, or LH if RH starts with rest)
  const firstSounded = barEvents.findIndex((x) => x.p.length);
  const dyn = idx === firstSounded && hand === 0 ? barDynamic(n, barIndex) : "";

  // Final bar fermata
  const lastSounded = barEvents.findLastIndex((x) => x.p.length);
  if (expr.fermata && barIndex === totalBars - 1 && idx === lastSounded) {
    fermata = true;
  }

  // Style-specific articulations
  if (style === "staccato") {
    if (e.duration <= 6 && e.p.length >= 2) staccato = true;
    if (e.tick === 0 && e.p.length >= 2 && barIndex % 4 === 0) accent = true;
  } else if (style === "dance" || style === "ragtime") {
    if (hand === 1 && e.duration <= 6) staccato = true;
    if (style === "ragtime" && hand === 0 && e.tick % 12 === 6 && e.duration <= 6) accent = true;
  } else if (style === "five") {
    // Take Five: staccato vamp chords in RH, accents on beats 1 and 4 in LH
    if (hand === 0 && e.p.length >= 2 && e.duration <= 12) staccato = true;
    if (hand === 1 && (e.tick === 0 || e.tick === 36)) accent = true;
  } else if (style === "swing" || style === "modal") {
    if (isAccomp && hand === 0 && e.duration <= 12) staccato = true;
    if (hand === 0 && e.tick % 12 === 6 && e.duration <= 6) accent = true;
    if (style === "modal" && hand === 0 && e.p.length >= 3 && idx > 0) staccato = true;
  } else if (style === "bossa") {
    if (isAccomp && hand === 0 && e.tick === 18) accent = true;
    if (hand === 1 && e.duration <= 6) staccato = true;
  } else if (n === 24 && hand === 0 && e.tick === 0 && barIndex < 4) {
    accent = true;
  }

  return { staccato, accent, fermata, dyn };
}

// Compute slur start/end positions for legato melodic phrases in a bar.
export function barSlurs(n, hand, barEvents, isAccomp = false) {
  const opens = new Set();
  const closes = new Set();
  if (hand !== 0 || isAccomp) return { opens, closes };
  const style = pieceExpression(n).style;
  if (!["legato", "romantic", "ballad"].includes(style)) return { opens, closes };
  // Skip triplet/run bars (Moonlight Sonata, Nocturne runs) so notation stays clean
  if (barEvents.length >= 12) return { opens, closes };

  // Group contiguous sounded melody notes (length 2..4) into smooth phrase slurs
  let run = [];
  const flush = () => {
    if (run.length >= 2 && run.length <= 4) {
      opens.add(run[0]);
      closes.add(run[run.length - 1]);
    }
    run = [];
  };
  for (let i = 0; i < barEvents.length; i++) {
    const e = barEvents[i];
    if (e.p.length && e.duration <= 24) {
      run.push(i);
      if (run.length === 4) flush();
    } else {
      flush();
    }
  }
  flush();
  return { opens, closes };
}
