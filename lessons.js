import { modules, scales } from "./course";

export const byId = (id) => modules.find((m) => m.id === id);
const parts = [
  null,
  ["Steady steps", "A different ending", "The low G jump", "Return home"],
  ["The opening leap", "Repeated notes", "Descending pairs"],
  ["A singing melody", "Answering phrase", "Balance the ending"],
  [
    "Pick-up and pulse",
    "Raise the seventh",
    "The high refrain",
    "Final landing",
  ],
  ["Dance pulse", "Running fingers", "Return to G"],
  ["Three steady beats", "Changing position", "Clean releases"],
  ["Bass jumps", "Light repeated notes", "Da capo return"],
  ["Minor colors", "Connect the runs", "Closing cadence"],
  ["Curved phrases", "Even scales", "Quiet ending"],
  ["Galloping pulse", "Left-hand melody", "Return in balance"],
  ["Quick groups", "Left-hand runs", "Coordinate the accents"],
  ["Broken chords", "Changing harmony", "Pedal point", "Final cadence"],
  ["Triad leaps", "Scale turns", "Return to C"],
  ["Rocking pulse", "Sustained melody", "Soft landings"],
  ["Left-hand leaps", "Gentle contrast", "Return to minor"],
  ["Bass and chord", "Floating melody", "Changing bass", "Pedal release"],
  ["Semitone turn", "Broken chords", "Theme return"],
  ["Group the runs", "Descending answer"],
  ["First voice", "Imitation"],
  ["Hold the melody", "Changing chords"],
  ["Waltz pulse", "Ornament control", "Shifting positions", "Final return"],
  ["Quiet chords", "Build the phrase", "Release the tension"],
  ["Top voice", "Reach the cadence"],
  ["Full chords", "Softer answer", "Echo"],
  ["Left-hand song", "Repeated notes", "Quiet close"],
  ["Chord voicing", "Connected answer"],
  [
    "Rolling triplets",
    "Melody over triplets",
    "Changing harmonies",
    "Climbing arpeggios",
    "Theme return",
    "Closing bass",
  ],
  ["Familiar theme", "Contrasting passage", "Repeated bass", "Last return"],
  [
    "Opening chords",
    "Melody and bass",
    "Middle contrast",
    "Simplified return",
    "Closing line",
  ],
  [
    "Opening chords",
    "Trills and bass",
    "Middle contrast",
    "Changing rhythms",
    "Theme return",
    "Final runs",
  ],
  [
    "Quiet thirds",
    "Chord voicing",
    "Flexible pulse",
    "Flowing arpeggios",
    "Shifting harmony",
    "Shape the peak",
    "Theme return",
    "Final resonance",
  ],
];
const custom = {
  1: [
    "Use fingers 3 3 4 5 on E E F G. Count four equal beats.",
    "Hold D for three half-beats, then play the short C. Tap the rhythm first.",
    "Move your thumb down to G below middle C, then bring the hand back to E.",
    "Look at the last two notes. End on C and hold for two beats.",
  ],
  2: [
    "Start on C. Jump to G with finger 4 so A is within reach.",
    "Release each key just enough to hear two clear taps.",
    "Play G G, F F, E E, D. Repeat, then return to the opening.",
  ],
  4: [
    "Clap ONE two three FOUR five six. Play the first A as a pick-up.",
    "Alternate G♯ and A slowly, keeping the wrist loose.",
    "Shift toward the upper G before the first long note.",
    "Practice the last two bars alone and hold A for all six counts.",
  ],
  27: [
    "Loop four triplets against one sustained bass octave.",
    "Hold the top G♯ with finger 5 while the other fingers move softly.",
    "Pause before each new bass. Name the notes that change in the triplets.",
    "Play only the first note of each group. Add the other two after the shifts feel easy.",
    "Play the returning tune alone, then whisper the triplets beneath it.",
    "Follow the lower voice and keep the upper notes quiet until the final chords.",
  ],
  30: [
    "Prepare the chords silently. Lift both hands together at each rest.",
    "Play the first melody without ornaments. Add two slow alternations to each trill.",
    "Feel the change of accent in the middle section. Tap both parts before playing.",
    "Line up the hands on the main beats. Fill the space evenly with the quicker notes.",
    "Reuse the opening fingering and play the returning melody more softly.",
    "Group each flourish by the bass notes beneath it. Practice one group at a time, then connect without pausing.",
  ],
  31: [
    "Count nine eighths. Wait through the initial rest, then land on both notes together.",
    "Play only the highest note of each chord, then add the lower voices softly.",
    "Tap three large pulses before allowing the phrase to stretch.",
    "Block each rolling group into a chord before spreading it out again.",
    "Prepare the next bass position while the right hand sustains.",
    "Build volume gradually across the rising figures. Keep the top note clearest.",
    "Compare the returning line to the opening. Keep the accompaniment lighter.",
    "Practice each last chord with its pedal change. Let the sound fade before lifting.",
  ],
};
const skills = [
  [
    "Pulse",
    "Tap the main beat with one hand and speak the note letters. Repeat without losing the beat.",
  ],
  [
    "Fingering",
    "Play the first four notes slowly. Choose a finger for each, then repeat the exact movement three times.",
  ],
  [
    "Hand independence",
    "Play the lower line alone. Add only the first upper note of each bar, then fill in the gaps.",
  ],
  [
    "Phrasing",
    "Sing the top line, decide where it breathes and lift the wrist gently there.",
  ],
  [
    "Dynamics",
    "Play the passage twice. Make the second pass quieter without slowing down.",
  ],
  [
    "Coordination",
    "Stop on every beat where both hands land. Repeat with progressively shorter pauses.",
  ],
];
const lesson = (title, text, notes = "", more = {}) => ({
  title,
  text,
  notes,
  ...more,
});
export function steps(m) {
  if (m.id === "intro")
    return [
      lesson(
        "Find middle C",
        "Sit facing the middle of the keyboard, shoulders loose. Find a group of two black keys near the center. The white key just to their left is middle C. Tap it on screen, then on your piano.",
        "C4",
      ),
      lesson(
        "Meet the white keys",
        "Moving right makes the sound higher. Starting on C, play one white key at a time. Say each letter out loud. After B the pattern begins again at C.",
        "C D E F | G A B c",
      ),
      lesson(
        "Number your fingers",
        "On either hand, thumb is 1, index 2, middle 3, ring 4 and little finger 5. Place your right thumb on middle C. Play C to G and back without sliding.",
        "C D E F G | F E D C",
        { fingers: "123454321" },
      ),
      lesson(
        "Play a steady beat",
        "Start the metronome at 60. Play one note per click with your right hand. Repeat three times without pausing.",
        "C2 C2 E2 E2 | D2 D2 C2 C2",
        { fingers: "11332211" },
      ),
    ];
  if (m.id === "read")
    return [
      lesson(
        "Follow the treble clef",
        "The five lines are a staff. Middle C sits on a short line below the treble staff. D sits just beneath the bottom line. E sits on it. Play these notes as your eyes follow the steps.",
        "C D E F | G F E D",
      ),
      lesson(
        "Count the beats",
        "A filled note with a stem lasts one beat. A hollow one with a stem lasts two. In 4/4 each bar holds four beats. Count 1, 2, 3–4 as you play.",
        "C2 D2 E4 | F2 E2 D4",
        { meter: "4/4" },
      ),
      lesson(
        "Read lower notes",
        "The bass clef usually guides the left hand. Middle C sits above it. Walk down from C with your left thumb to F with your little finger.",
        "C B, A, G, F,",
        { bass: true, fingers: "12345" },
      ),
      lesson(
        "Black keys and rests",
        "A sharp ♯ means one key higher, a flat ♭ one key lower. C♯ and D♭ share a key. The squiggle means rest. Stay silent for one beat.",
        "C2 ^C2 D2 z2 | D2 _D2 C4",
      ),
      lesson(
        "Read both hands",
        "Two staves joined together form a grand staff. Vertically aligned notes sound together. Play a low C with the left hand as you start this right-hand pattern. Hold it for four beats.",
        "C2 D2 E2 F2 | G4 C4",
      ),
    ];
  let a = scales[m.key].split(" "),
    seq = a.join(" "),
    tri = [0, 2, 4, 7, 4, 2, 0].map((i) => a[i]).join(" ");
  if (!m.n) {
    let f =
      {
        "F major": "12341234",
        "C♯ minor": "23123123",
        "C♯ harmonic minor": "23123123",
        "C♯ melodic minor": "23123412",
        "F♯ minor": "34123123",
        "D♭ major": "23123412",
      }[m.key] || "12312345";
    return [
      lesson(
        "Map the keys",
        "Find each key before playing. A sharp raises a note one key, a flat lowers it one. B♯ sounds like C. Say each letter on the way up.",
        seq,
      ),
      lesson(
        "Right hand up",
        "Use the small finger numbers. When the number returns to 1, bring the thumb gently under the fingers. Try three smooth climbs.",
        seq,
        { fingers: f },
      ),
      lesson(
        "Come back down",
        "Reverse the movement. Cross over the thumb without twisting your wrist." +
          (m.key.includes("melodic") ? " Descend using natural minor." : ""),
        (m.key.includes("melodic") ? scales["C♯ minor"].split(" ") : a)
          .slice()
          .reverse()
          .join(" "),
        {
          fingers: m.key.includes("melodic")
            ? "32132132"
            : f.split("").reverse().join(""),
        },
      ),
      lesson(
        "Left hand",
        "Play one octave lower with the left hand. Use the same note names. Pause at the top and come back down slowly.",
        seq,
        { lower: true },
      ),
      lesson(
        "Build a broken chord",
        "Play steps 1, 3 and 5 separately, then reach the next octave. Move your whole hand instead of stretching. Repeat evenly at 50 beats per minute.",
        tri,
      ),
    ];
  }
  let sections = parts[m.n],
    bars = m.notes?.split("|"),
    full = [1, 2, 4].includes(m.n);
  return sections.flatMap((section, i) => {
    let start = Math.floor((i * (bars?.length || 0)) / sections.length),
      end = Math.floor(((i + 1) * (bars?.length || 0)) / sections.length);
    let region = full
      ? "Phrase " + (i + 1)
      : "Section " + (i + 1) + " · " + section;
    let skill = skills[i % skills.length],
      deps = [m.deps[0]];
    if (i > 0)
      deps.push(
        ...m.deps.slice(1).filter((d, j) => j < i || i === sections.length - 1),
      );
    if (i && [3, 9, 13].includes(m.n)) deps.push("s2");
    if (i && [5, 7, 14, 16].includes(m.n))
      deps.push(m.key === "G major" ? "s4" : "s2");
    if (i && [27, 28].includes(m.n)) deps.push(m.n === 27 ? "s8" : "s0");
    let shared = { section, region, deps: [...new Set(deps)], part: i };
    let drill =
      i % 3 === 0 ? seq : i % 3 === 1 ? tri : a.slice().reverse().join(" ");
    return [
      lesson(
        "Prepare · " + skill[0],
        skill[1] + " Start with this " + m.key + " warm-up.",
        drill,
        { ...shared, prep: true },
      ),
      lesson(
        "Practice the passage",
        custom[m.n]?.[i] ||
          [
            m.tip,
            "Loop the first two bars of this section with each hand alone. Join them at half speed, then add two bars at a time.",
            "Play the last two bars first. Add the preceding bar and repeat until the whole passage flows.",
            "Connect pairs of bars without stopping on the bar line. Listen for a steady beat.",
          ][i % 4],
        full ? bars.slice(start, end).join("|") : "",
        {
          ...shared,
          score: true,
          rate: { 7: 4, 9: 4, 11: 4, 27: 3 }[m.n],
          meter: full ? (m.n === 4 ? "6/8" : "4/4") : null,
        },
      ),
      lesson(
        i === sections.length - 1
          ? "Play the whole piece"
          : "Connect and repeat",
        i === sections.length - 1
          ? "Play from the beginning with a steady beat. If you stumble, isolate that bar and the one before it. Finish when you can make two comfortable passes."
          : "Repeat this section three times with a steady pulse." +
              (i
                ? " Start one bar before it to practice the transition."
                : " Try once without the letters."),
        full ? bars.slice(0, end).join("|") : "",
        {
          ...shared,
          score: true,
          meter: full ? (m.n === 4 ? "6/8" : "4/4") : null,
        },
      ),
    ];
  });
}
modules.forEach((m) => (m.steps = steps(m)));
