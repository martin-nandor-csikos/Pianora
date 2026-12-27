export const levels = [
  "Absolute beginner",
  "Beginner",
  "Developing",
  "Intermediate",
  "Advanced",
];
export const scales = {
  "C major": "C D E F G A B c",
  "A minor": "A B c d e f g a",
  "G major": "G A B c d e ^f g",
  "F major": "F G A _B c d e f",
  "D major": "D E ^F G A B ^c d",
  "G minor": "G A _B c d _e f g",
  "C minor": "C D _E F G _A _B c",
  "A major": "A B ^c d e ^f ^g a",
  "E major": "E ^F ^G A B ^c ^d e",
  "F♯ minor": "^F ^G A B ^c d e ^f",
  "E minor": "E ^F G A B c d e",
  "B minor": "B ^c d e ^f g a b",
  "C♯ minor": "^C ^D E ^F ^G A B ^c",
  "D♭ major": "_D _E F _G _A _B c _d",
  "C♯ harmonic minor": "^C ^D E ^F ^G A ^B ^c",
  "C♯ melodic minor": "^C ^D E ^F ^G ^A ^B ^c",
  "A♭ major": "_A _B c _d _e f g _a",
  "E♭ major": "_E F G _A _B c d _e",
  "E♭ minor": "_E F _G _A _B _c _d _e",
  "D minor": "D E F G A _B c d",
  "C blues": "C _E F ^F G _B c",
  "F blues": "F _A _B B c _e f",
  "D Dorian": "D E F G A B c d",
};
const data = [
  [
    104,
    "Ode to Joy",
    "Beethoven",
    "C major",
    "Easy melody",
    "Rest your right thumb on C. Use your middle finger for E. Keep your hand still as you reach G with your little finger.",
    "E2 E2 F2 G2 | G2 F2 E2 D2 | C2 C2 D2 E2 | E3 D D4 | E2 E2 F2 G2 | G2 F2 E2 D2 | C2 C2 D2 E2 | D3 C C4 | D2 D2 E2 C2 | D2 EF E2 C2 | D2 EF E2 D2 | C2 D2 G,4 | E2 E2 F2 G2 | G2 F2 E2 D2 | C2 C2 D2 E2 | D3 C C4",
  ],
  [
    112,
    "Ah! vous dirai-je, maman",
    "Mozart",
    "C major",
    "Simplified theme",
    "Play C twice, then jump to G with finger 4. Leave finger 5 free for A. Let the final note of each line ring.",
    "C2 C2 G2 G2 | A2 A2 G4 | F2 F2 E2 E2 | D2 D2 C4 | G2 G2 F2 F2 | E2 E2 D4 | G2 G2 F2 F2 | E2 E2 D4 | C2 C2 G2 G2 | A2 A2 G4 | F2 F2 E2 E2 | D2 D2 C4",
  ],
  [
    80,
    "Melody",
    "Schumann",
    "C major",
    "Op. 68 No. 1",
    "Hold the top note of each phrase while tapping the quieter notes below. Listen for a smooth line across the bar.",
    "e2 d2 c2 B2 | A c B d c2 G2 | g2 f2 e2 c2 | B2 ^F2 G2 z2",
  ],
  [
    66,
    "Greensleeves",
    "Traditional",
    "A minor",
    "Easy melody",
    "Count two groups of three per bar. Begin with a short A before the first strong beat. G♯ is the black key just below A.",
    "A | c2 d e3 | d2 B G3 | A2 B c2 A | A2 ^G A2 B | ^G2 E E2 A | c2 d e3 | d2 B G3 | A2 B c2 B | A2 ^G A3 | A5 z | g3 g2 f | e2 d B3 | G2 A B2 c | A2 A ^G2 A | B2 ^G E3 | g3 g2 f | e2 d B3 | G2 A B2 c | B2 A ^G2 E | A6",
  ],
  [
    108,
    "Minuet in G major",
    "Petzold",
    "G major",
    "BWV Anh. 114",
    "Count ONE two three. Touch the first beat slightly more firmly and keep the running notes light.",
    "d2 G A B c | d2 G2 G2 | e2 c d e ^f | g2 G2 G2",
  ],
  [
    116,
    "Minuet in F major",
    "Mozart",
    "F major",
    "K. 2",
    "Find B♭ before you start. Play the first dance phrase without pedal, lifting together at its end.",
    "f a c2 c2 | d f _B2 _B2 | A c F2 E2 | F4 F2",
  ],
  [
    100,
    "Musette in D major",
    "Anonymous",
    "D major",
    "BWV Anh. 126",
    "Bounce between the low and high bass notes without holding your hand stretched.",
    "a4 g ^f e d | a4 g ^f e d",
  ],
  [
    92,
    "Minuet in G minor",
    "Petzold",
    "G minor",
    "BWV Anh. 115",
    "Mark B♭ and E♭ on your keyboard. Compare the sound with the G major minuet.",
    "_b2 a2 g2 | a2 d2 d2 | g2 G A _B c | d6",
  ],
  [
    152,
    "La Candeur",
    "Burgmüller",
    "C major",
    "Op. 100 No. 1",
    "Join the running notes under each curved line. Practice lifting the wrist at each break in the line.",
    "g e d c g e d c | c' a g f c' a g f",
  ],
  [
    112,
    "The Wild Horseman",
    "Schumann",
    "A minor",
    "Op. 68 No. 8",
    "Tap two beats per bar, three little taps per beat. Isolate the middle section where the tune moves to the left hand.",
    "E | A E A c A c | e c f e c A",
  ],
  [
    152,
    "Arabesque",
    "Burgmüller",
    "A minor",
    "Op. 100 No. 2",
    "Play each burst of quick notes slowly. Release the last note cleanly before starting the next group.",
    "A B c B A2 z2 | A B c d e2 z2 | d e f g a2 z2",
  ],
  [
    72,
    "Prelude in C major",
    "Bach",
    "C major",
    "BWV 846",
    "Group the first eight notes into a chord. Hold the low notes as you roll upwards.",
    "C E G c e G c e | C E G c e G c e",
  ],
  [
    132,
    "Sonatina in C major",
    "Clementi",
    "C major",
    "Op. 36 No. 1 · I",
    "Play the opening C–E–G shape, then rehearse the descending run separately.",
    "C2 E2 G2 c2 | B A G F E D C2",
  ],
  [
    54,
    "Pastorale",
    "Burgmüller",
    "G major",
    "Op. 100 No. 3",
    "Rock gently between the two beats of each 6/8 bar. Hold the melody while repeating the quieter chords.",
  ],
  [
    88,
    "Ballade",
    "Burgmüller",
    "C minor",
    "Op. 100 No. 15",
    "Start with the left hand alone. Move in small groups between the repeated right-hand chords. Soften at dolce.",
  ],
  [
    60,
    "Gymnopédie No. 1",
    "Satie",
    "D major",
    "First Gymnopédie",
    "Practice the left hand jump from the low bass on one to the chord on two. Hold through three. Clear the pedal on each new bass.",
    "^f2 a2 g2 | ^f2 ^c2 B2 | ^c2 d4",
  ],
  [
    54,
    "Für Elise",
    "Beethoven",
    "A minor",
    "Main theme",
    "Use just the opening theme. Alternate E and D♯ with fingers 5 and 4. Look down to A before you land.",
    "e ^d | e ^d e B =d c | A2 z C E A | B2 z E ^G B | c2 z E e ^d | e ^d e B =d c | A2 z C E A | B2 z E c B | A4",
  ],
  [
    96,
    "Prelude in A major",
    "Clementi",
    "A major",
    "Op. 43 No. 32",
    "Block each group of four quick notes into a chord, then roll them evenly.",
  ],
  [
    100,
    "Prelude in E major",
    "Clementi",
    "E major",
    "Op. 43 No. 40",
    "Learn the first voice, then trace its echo in the other hand. Keep each entry distinct.",
  ],
  [
    76,
    "Prelude in F♯ minor",
    "Clementi",
    "F♯ minor",
    "Op. 43 No. 34",
    "Sustain the melody through each change of the lower chords.",
  ],
  [
    144,
    "Waltz in A minor",
    "Chopin",
    "A minor",
    "B. 150",
    "Count bass, chord, chord. Practice the bass jump with silent landings. Read the melody one bar at a time.",
  ],
  [
    52,
    "Prelude in E minor",
    "Chopin",
    "E minor",
    "Op. 28 No. 4",
    "Repeat the left chords softly. Identify which finger changes from one chord to the next before adding the sustained melody.",
  ],
  [
    84,
    "Prelude in A major",
    "Chopin",
    "A major",
    "Op. 28 No. 7",
    "Play the upper notes of the chords alone. Add the inner voices while keeping the top line clear.",
  ],
  [
    48,
    "Prelude in C minor",
    "Chopin",
    "C minor",
    "Op. 28 No. 20",
    "Prepare each chord silently. Play the returning phrase at two successively quieter volumes.",
  ],
  [
    56,
    "Prelude in B minor",
    "Chopin",
    "B minor",
    "Op. 28 No. 6",
    "Sing the left-hand line while tapping the right-hand pulse. Keep the repeated upper notes very quiet.",
  ],
  [
    80,
    "Prelude in C♯ minor",
    "Clementi",
    "C♯ minor",
    "Op. 43 No. 42",
    "Bring out the highest note of each chord, letting the thumb play very lightly.",
  ],
  [
    60,
    "Moonlight Sonata",
    "Beethoven",
    "C♯ minor",
    "Op. 27 No. 2 · I",
    "Repeat the opening three-note pattern four times per bar. Add the bass octaves, then practice bringing out the melody above the triplets.",
    "^G, ^C E | ^G, ^C E | ^G, ^C E | ^G, ^C E",
  ],
  [
    54,
    "Für Elise",
    "Beethoven",
    "A minor",
    "WoO 59 · Extended study",
    "Start with the contrasting section after the familiar theme. Practice the repeated low A with a relaxed wrist, then connect it to the returning theme.",
    "e ^d e ^d e B =d c | A2 z C E A B2",
  ],
  [
    50,
    "Nocturne No. 20",
    "Chopin",
    "C♯ minor",
    "Simplified study",
    "Use the score as a map. Leave out the inner chords and ornaments. Play only the melody and the first bass note of each bar.",
    "^c2 z B A2 z ^G | ^F2 ^G2 z4",
  ],
  [
    50,
    "Nocturne No. 20",
    "Chopin",
    "C♯ minor",
    "Op. posth. · Full-length study",
    "Keep the left hand steady through the ornaments. In the final runs, first align only the start and end notes with the bass.",
    "^c2 z B A2 z ^G | ^F2 ^G2 z4 | ^c2 z B A2 z ^G | ^F2 ^G2 z4",
  ],
  [
    44,
    "Clair de lune",
    "Debussy",
    "D♭ major",
    "Suite bergamasque · III",
    "Count three groups of three eighth notes. Start with the top voice only. Add the lower thirds softly and change pedal as the harmony shifts.",
    "z2 _a4 f3 | f _e f _e6",
  ],
  [
    112,
    "When the Saints Go Marching In",
    "Traditional",
    "C major",
    "Jazz standard · Easy swing",
    "Feel a relaxed swing pulse on the C, F, and G7 chords. Start on beat 2 for the pickup phrase and keep the left-hand bass light.",
  ],
  [
    116,
    "C Jam Blues",
    "Ellington style",
    "C major",
    "Jazz study · 12-bar C blues",
    "Focus on crisp swing timing over the 12-bar blues (C7, F7, G7). Keep the left-hand two-note shell voicings steady and relaxed.",
  ],
  [
    76,
    "The Entertainer",
    "Scott Joplin",
    "C major",
    "Ragtime · Intro & main theme",
    "Keep a steady boom-chick left hand while the right hand plays syncopated ties across the beat. Do not rush—Joplin marked ragtime not fast.",
  ],
  [
    112,
    "Bag's Groove",
    "Jazz study",
    "F major",
    "Jazz study · 12-bar F blues",
    "Use the F blues scale in the right hand against simple left-hand F7, B♭7, and C7 shell voicings.",
  ],
  [
    76,
    "Summertime",
    "Gershwin style",
    "A minor",
    "Jazz ballad study",
    "Play slowly with warm sustain pedal. Let the simple minor-pentatonic melody sing over the gently rocking A minor and E7 chords.",
  ],
  [
    120,
    "Autumn Leaves",
    "Kosma style",
    "G major",
    "Jazz study · ii–V–I progression",
    "Listen to how every four bars chains a major ii–V–I into a minor ii–V–i. Learn the left-hand 7th chords before adding the swinging melody.",
  ],
  [
    124,
    "Blue Bossa",
    "Dorham style",
    "C minor",
    "Bossa nova study",
    "Play straight eighth notes (no swing) with a steady bossa nova bass groove, watching the bright modulation to D♭ major in bar 9.",
  ],
  [
    118,
    "Fly Me to the Moon",
    "Howard style",
    "A minor",
    "Jazz study · Circle of fifths",
    "Feel the smooth circle-of-fifths motion (Am7 → Dm7 → G7 → Cmaj7 → Fmaj7 → Bm7♭5 → E7) with a relaxed swing feel.",
  ],
  [
    136,
    "Take the \"A\" Train",
    "Strayhorn style",
    "C major",
    "Swing study · AABA",
    "Enjoy the bright D7(♯11) color in bars 3–4 and the modulation to F major in the bridge. Keep the left-hand swing comping light.",
  ],
  [
    88,
    "Maple Leaf Rag",
    "Scott Joplin",
    "A♭ major",
    "Ragtime · Full score",
    "Practice the left-hand stride jumps (bass octave to mid-register chord) slowly and accurately before adding the syncopated right-hand chords.",
  ],
  [
    120,
    "The Girl from Ipanema",
    "Jobim style",
    "F major",
    "Bossa nova study · AABA",
    "Lock in the syncopated bossa nova groove on straight eighths, then isolate the modulating bridge chords slowly before connecting.",
  ],
  [
    152,
    "Take Five",
    "Desmond style",
    "E♭ minor",
    "Jazz study · 5/4 vamp",
    "Count ONE-two-three FOUR-five (3 + 2) so the left-hand E♭m7–B♭m7 vamp feels hypnotic and automatic before adding the melody.",
  ],
  [
    72,
    "Georgia on My Mind",
    "Carmichael style",
    "F major",
    "Soulful jazz ballad study",
    "Play with warm rubato and rich sustain pedal, letting the top melody notes sing clearly above the rolling gospel-jazz chords.",
  ],
  [
    68,
    "Misty",
    "Garner style",
    "E♭ major",
    "Jazz ballad study",
    "Shape each phrase like a vocalist, preparing the lush E♭maj7 and A♭maj7 spread chords softly with clean pedal changes.",
  ],
  [
    124,
    "So What",
    "Davis / Evans style",
    "D minor",
    "Modal jazz study · D Dorian",
    "Listen to the cool, open sound of fourth-based 'So What' voicings answering the bass motif, then shift everything up one half-step to E♭ Dorian.",
  ],
];
export const modules = [];
function add(id, title, level, type, desc, deps = [], extra = {}) {
  modules.push({ id, title, level, type, desc, deps, ...extra });
}
add(
  "intro",
  "Meet the piano",
  0,
  "Foundation",
  "Find middle C, learn the keys and play your first notes.",
);
add(
  "read",
  "Reading sheet music",
  0,
  "Foundation",
  "Connect the notes on the staff to the keys under your fingers.",
  ["intro"],
);
const pieceLevel = {
  1: 0, // Ode to Joy (Easy melody)
  2: 0, // Ah! vous dirai-je, maman (Simplified theme)
  3: 1, // Schumann: Melody, Op. 68 No. 1 (RCM 2 / ABRSM 2)
  4: 0, // Greensleeves (Easy melody)
  5: 1, // Petzold: Minuet in G major, BWV Anh. 114 (RCM 3 / ABRSM 2)
  6: 1, // Mozart: Minuet in F major, K. 2 (RCM 2 / ABRSM 2)
  7: 1, // Anonymous: Musette in D major, BWV Anh. 126 (RCM 2 / ABRSM 2)
  8: 2, // Petzold: Minuet in G minor, BWV Anh. 115 (RCM 3 / ABRSM 3)
  9: 1, // Burgmüller: La Candeur, Op. 100 No. 1 (RCM 2 / ABRSM 2)
  10: 2, // Schumann: The Wild Horseman, Op. 68 No. 8 (RCM 3 / ABRSM 3)
  11: 2, // Burgmüller: Arabesque, Op. 100 No. 2 (RCM 2–3 / ABRSM 3)
  12: 2, // Bach: Prelude in C major, BWV 846 (RCM 4–5 / ABRSM 4)
  13: 2, // Clementi: Sonatina in C major, Op. 36 No. 1 · I (RCM 3 / ABRSM 3)
  14: 2, // Burgmüller: Pastorale, Op. 100 No. 3 (RCM 3 / ABRSM 3)
  15: 3, // Burgmüller: Ballade, Op. 100 No. 15 (RCM 5 / ABRSM 4–5)
  16: 3, // Satie: Gymnopédie No. 1 (RCM 5 / ABRSM 5)
  17: 1, // Beethoven: Für Elise (Main theme excerpt)
  18: 2, // Clementi: Prelude in A major, Op. 43 No. 32 (short study)
  19: 2, // Clementi: Prelude in E major, Op. 43 No. 40 (short study)
  20: 2, // Clementi: Prelude in F♯ minor, Op. 43 No. 34 (short study)
  21: 3, // Chopin: Waltz in A minor, B. 150 (RCM 6 / ABRSM 6)
  22: 3, // Chopin: Prelude in E minor, Op. 28 No. 4 (RCM 6 / ABRSM 5–6)
  23: 3, // Chopin: Prelude in A major, Op. 28 No. 7 (RCM 5 / ABRSM 5)
  24: 3, // Chopin: Prelude in C minor, Op. 28 No. 20 (RCM 6 / ABRSM 5–6)
  25: 3, // Chopin: Prelude in B minor, Op. 28 No. 6 (RCM 6 / ABRSM 6)
  26: 3, // Clementi: Prelude in C♯ minor, Op. 43 No. 42 (RCM 5)
  27: 4, // Beethoven: Moonlight Sonata, Op. 27 No. 2 · I (RCM 8 / ABRSM 7)
  28: 3, // Beethoven: Für Elise, WoO 59 full (RCM 7 / ABRSM 6)
  29: 3, // Chopin: Nocturne No. 20 (Simplified study)
  30: 4, // Chopin: Nocturne No. 20, Op. posth. (RCM 9 / ABRSM 8)
  31: 4, // Debussy: Clair de lune (RCM 10 / ABRSM 8)
  32: 0, // When the Saints Go Marching In (Easy swing)
  33: 0, // C Jam Blues (12-bar C blues study)
  34: 1, // Scott Joplin: The Entertainer (Intro & main theme)
  35: 1, // Bag's Groove (12-bar F blues study)
  36: 1, // Summertime (A minor jazz ballad study)
  37: 2, // Autumn Leaves (ii-V-I study)
  38: 2, // Blue Bossa (Bossa nova study)
  39: 2, // Fly Me to the Moon (Circle of fifths study)
  40: 2, // Take the "A" Train (Swing study)
  41: 3, // Scott Joplin: Maple Leaf Rag (Full score)
  42: 3, // The Girl from Ipanema (Bossa nova study)
  43: 3, // Take Five (5/4 vamp study)
  44: 3, // Georgia on My Mind (Soulful ballad study)
  45: 4, // Misty (Jazz ballad study)
  46: 4, // So What (Modal jazz study)
};
const added = {};
data.forEach(([tempo, title, composer, key, detail, tip, notes], i) => {
  let n = i + 1,
    l = pieceLevel[n];
  function scale(k) {
    if (!added[k]) {
      added[k] = "s" + Object.keys(scales).indexOf(k);
      add(
        added[k],
        k + " scale",
        l,
        "Scale",
        "Learn the keys, finger patterns and broken chords.",
        ["read"],
        { key: k },
      );
    }
  }
  scale(key);
  let deps = [added[key]];
  if (n === 3) {
    scale("G major");
    deps.push(added["G major"]);
  }
  if (n === 28) deps.push("p17");
  if (n >= 29 && n <= 30) {
    for (let k of [
      "C♯ harmonic minor",
      "C♯ melodic minor",
      "E major",
      "F♯ minor",
    ]) {
      scale(k);
      deps.push(added[k]);
    }
    if (n === 30) deps.push("p29");
  }
  if (n === 27) deps.push("p12");
  if (n === 31) deps.push("p16");
  if (n === 33) {
    scale("C blues");
    deps.push(added["C blues"]);
  }
  if (n === 35) {
    scale("F blues");
    deps.push(added["F blues"]);
  }
  if (n === 46) {
    scale("D Dorian");
    deps.push(added["D Dorian"]);
  }
  add("p" + n, title, l, "Piece", composer + " · " + detail, deps, {
    n,
    genre: n >= 32 ? "jazz" : "classical",
    tempo,
    beatSize: [4, 10, 14, 15, 17, 28, 31].includes(n) ? 1.5 : 1,
    key,
    composer,
    detail,
    tip,
    notes,
  });
});
