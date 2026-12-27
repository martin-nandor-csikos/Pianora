import { modules, scales } from "./course";
import { sectionChords, chordAbc, chordText } from "./chords";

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
  ["Swing pickup", "Full chorus"],
  ["12-bar blues riff", "Blues chorus & turnaround"],
  ["Ragtime intro", "Syncopated main theme"],
  ["F blues groove", "Turnaround & second chorus"],
  ["Slow ballad theme", "Harmonic swell & close"],
  ["Major ii–V–I", "Minor ii–V–i bridge", "Closing cadence"],
  ["C minor bossa groove", "D♭ major modulation"],
  ["Circle of fifths", "Turnaround bridge", "Final resolution"],
  ["Swing theme & D7♯11", "F major bridge", "Final return"],
  ["Opening stride", "Syncopated second strain", "Trio & finale"],
  ["Bossa nova A theme", "Modulating bridge I", "Modulating bridge II", "Final return"],
  ["5/4 vamp & theme", "Contrasting B section", "Return to 5/4"],
  ["Warm ballad theme", "Gospel-jazz bridge", "Closing return"],
  ["Lush ballad opening", "Middle bridge", "Tender finale"],
  ["D Dorian call & response", "E♭ Dorian shift", "D Dorian return"],
];
const scaleHints = {
  "C major": "C major uses only white keys—no sharps or flats.",
  "A minor": "A natural minor uses only white keys, starting on A instead of C.",
  "G major": "G major has one sharp: F♯ (the first key in the group of three black keys).",
  "F major": "F major has one flat: B♭. In the right hand, play B♭ with finger 4 and pass the thumb under to C.",
  "D major": "D major has two sharps: F♯ and C♯.",
  "G minor": "G natural minor has two flats: B♭ and E♭.",
  "C minor": "C natural minor has three flats: B♭, E♭, and A♭.",
  "A major": "A major has three sharps: F♯, C♯, and G♯.",
  "E major": "E major has four sharps: F♯, C♯, G♯, and D♯.",
  "F♯ minor": "F♯ natural minor has three sharps: F♯, C♯, and G♯. Start on F♯ with finger 3 in the right hand.",
  "E minor": "E natural minor has one sharp: F♯.",
  "B minor": "B natural minor has two sharps: F♯ and C♯.",
  "C♯ minor": "C♯ natural minor has four sharps: F♯, C♯, G♯, and D♯. Start on C♯ with finger 2 in the right hand.",
  "D♭ major": "D♭ major has five flats: B♭, E♭, A♭, D♭, and G♭—all five black keys plus C and F.",
  "C♯ harmonic minor": "C♯ harmonic minor has F♯, C♯, G♯, D♯, plus a raised 7th: B♯ (played on the white C key).",
  "C♯ melodic minor": "C♯ melodic minor raises both the 6th and 7th going up (A♯ and B♯, played on C) and returns to natural minor coming down.",
  "A♭ major": "A♭ major has four flats: B♭, E♭, A♭, and D♭.",
  "E♭ major": "E♭ major has three flats: B♭, E♭, and A♭.",
  "E♭ minor": "E♭ natural minor has six flats: B♭, E♭, A♭, D♭, G♭, and C♭ (played on the white B key).",
  "D minor": "D natural minor has one flat: B♭.",
  "C blues": "The C blues scale adds the 'blue note' F♯ between F and G (C–E♭–F–F♯–G–B♭–C) for an instant blues/jazz sound.",
  "F blues": "The F blues scale adds the 'blue note' B♮ between B♭ and C (F–A♭–B♭–B–C–E♭–F).",
  "D Dorian": "D Dorian uses only white keys starting on D (like D minor with a raised B♮)—the signature sound of modal jazz.",
};
const custom = {
  1: [
    "Use fingers 3 3 4 5 on E E F G with your right hand in C position. Hold the left-hand bass notes steadily for their full value while counting four equal beats.",
    "Notice how bar 8 changes the ending: hold D for three half-beats (dotted quarter), play the short eighth-note C, then land firmly on C together with the left hand. Tap the rhythm first.",
    "In bar 12, reach your thumb down to G below middle C while keeping your wrist relaxed, then bring your hand cleanly back to E for the return.",
    "Match the opening melody on the return and listen for the final dotted-quarter D into C. Hold the closing C chord for two full beats.",
  ],
  2: [
    "Start on middle C with finger 1, then open your hand to reach G with finger 4 so finger 5 sits naturally over A. Keep the left-hand half notes smooth.",
    "Play the repeated notes with a light bounce, releasing each key just enough so every tap speaks clearly. Watch the left hand alternate between C and F/G.",
    "Play the descending pairs (G–G, F–F, E–E, D) evenly, then return to the opening theme and let the final C ring for two full beats.",
  ],
  3: [
    "Let the right-hand melody sing louder than the continuous left-hand eighth notes. Keep the left hand quiet and legato without rushing the beats.",
    "Notice the brief move toward G major with F♯. Practice the left-hand broken patterns alone first so the melody can float freely on top.",
    "Shape the closing phrase by tapering your volume on the last two bars. Release both hands together on the final C major chord.",
  ],
  4: [
    "Clap ONE-two-three FOUR-five-six so you feel two rocking beats per bar. Start softly on the pickup A, and let each single-note bass ring across the whole bar.",
    "In this answering phrase, watch for G♯ (the black key just below A). Alternate A and G♯ with a loose wrist so the cadence resolves smoothly to A.",
    "Shift your right hand up smoothly to G5 for the bright high refrain. Keep the left-hand C and G bass notes warm and supportive.",
    "Practice the final two bars alone: line up the G♯ leading tone with the E bass, then hold the closing A for all six eighth-note counts.",
  ],
  5: [
    "Feel ONE-two-three with a gentle weight on beat 1 and lighter beats 2 and 3. Play each hand alone first so the two independent Baroque lines stay crisp and clear.",
    "Keep your fingers curved during the eighth-note runs and prepare the thumb-under shifts early. Notice how the bass line answers the melody rather than just accompanying it.",
    "In the second half, watch for the temporary F♯ and C♯ accidentals as the music visits D major before returning home to G major. Practice the final 4-bar cadence hands separately first.",
  ],
  6: [
    "Find B♭ before starting and keep a light, dance-like 3/4 pulse. Play without sustain pedal so Mozart's short phrasing and clean releases stand out.",
    "Look ahead for the hand-position shifts in the middle bars. Practice the transition bar before each shift slowly until your fingers land without looking down.",
    "Keep the closing bars bright and unhurried. Lift both hands cleanly together at the end of the final F major cadence.",
  ],
  7: [
    "Bounce lightly between the low and high D octaves in the left hand using a relaxed wrist rotation instead of stretching your fingers stiffly.",
    "In the middle section, keep the repeated right-hand notes crisp and even while the left hand shifts to the A drone. Watch for the F♯ and C♯ sharps.",
    "This Da Capo section brings back the opening 8 bars verbatim—aim for the same steady tempo and lively bounce as the start, ending crisply on D.",
  ],
  8: [
    "Mark B♭ and E♭ on your keyboard and listen to the darker color compared with the G major Minuet. Keep beat 1 gently weighted and beats 2–3 light.",
    "Watch for raised F♯ and E♮ accidentals in the melody and bass. Practice the left-hand running eighth notes alone so they connect smoothly into the cadences.",
    "In the second half, track the shifting harmonies through B♭ major and back to G minor. Slow down the final 4 bars to secure the cadence fingering.",
  ],
  9: [
    "Connect the notes under each phrase slur smoothly, then lift your wrist gently at the end of each phrase. Keep the whole-bar left-hand chords soft so the right hand stays clear.",
    "Play the ascending and descending C major scale passages with even tone and no accent on the thumb. Practice hands separately before joining.",
    "Soften gradually in the closing bars and listen for a clean, unhurried landing on the final C major chord.",
  ],
  10: [
    "Feel two galloping beats per bar (ONE-two-three FOUR-five-six) starting on the pickup E. Keep the left-hand accompaniment chords crisp and staccato.",
    "Here the melody moves to the left hand in F major while the right hand plays light off-beat chords. Practice the left-hand tune alone until it sounds bold and rhythmic.",
    "Switch cleanly back to the right-hand melody in A minor without losing the galloping pulse. Keep the ending energetic and crisp.",
  ],
  11: [
    "After the two-bar chordal intro, play each 16th-note burst slowly and evenly, releasing the last note cleanly before the next group. Keep the left-hand A minor chords light.",
    "In the middle section, the fast 16th-note runs move to the left hand. Practice them slowly with a metronome until every note speaks as evenly as the right hand.",
    "When the main theme returns, coordinate the sudden loud accents (sf) with a firm finger drop while keeping the surrounding chords light and nimble.",
  ],
  12: [
    "Block each bar's notes into a solid chord first so you see the harmony instantly, then roll the 16th-note pattern evenly. Hold the first two left-hand notes down as you arpeggiate upward.",
    "Notice how only one or two notes shift from bar to bar as the harmony moves toward G major and back to C. Practice just the bar-to-bar transitions slowly.",
    "Feel the tension build over the long low G dominant pedal (bars 24–31). Keep the rolling notes calm and steady while letting the bass resonate with pedal changes on each bar.",
    "Over the final low C tonic pedal, stay poised and unhurried. Broaden slightly into the final rolled C major chord and let it ring.",
  ],
  13: [
    "Play the opening C–E–G triad leaps crisply without pedal, keeping the left-hand accompaniment light and steady. Watch the modulation into G major with F♯.",
    "In this short development section, isolate the scale turns and minor-key colors hands separately. Keep your thumb tucked and ready before each turn.",
    "Welcome the opening theme back in C major with clear articulation. Practice the final descending runs slowly so the closing cadence stays completely even.",
  ],
  14: [
    "Rock gently between the two dotted-quarter beats of each 6/8 bar. Let the right-hand melody sing clearly above the quiet, repeated accompaniment.",
    "Hold the longer melody notes for their full dotted-quarter value while the inner chords stay soft. Change the sustain pedal cleanly on each dotted-quarter beat.",
    "Shape the closing phrases with a gentle taper in volume, letting the final G major cadence settle peacefully.",
  ],
  15: [
    "Practice the dramatic left-hand melody alone first—it carries the main tune beneath the quiet, staccato right-hand C minor chords. Keep the 3/8 pulse tight and urgent.",
    "At the C major dolce section, switch to a warm, singing legato and soften your touch. Balance the melody gently above the flowing accompaniment.",
    "Bring back the C minor storm with crisp staccato chords, then isolate the fast closing coda bars slowly before building up to tempo.",
  ],
  16: [
    "Practice the left-hand jump from the low bass on beat 1 to the mid-register chord on beat 2 without looking down—aim with a smooth arc and clear the pedal on every new bass note.",
    "Let the slow, floating melody sing above the accompaniment with a calm, unhurried 3/4 pulse. Keep the beat-2 chords softer than the melody.",
    "As the harmonies darken and shift on the repeat, notice which single chord tones change from bar to bar so your hand prepares early.",
    "In the final 2nd ending, hold the last chords with clean pedal changes and let the final D minor resonance fade naturally before lifting.",
  ],
  17: [
    "Alternate E and D♯ smoothly with fingers 5 and 4, keeping your wrist relaxed. Look down to A before landing on beat 1 of bar 3.",
    "Roll the broken A minor and E major chords evenly from left hand into right hand so the two hands sound like one continuous line.",
    "Return to the opening E–D♯ motif at the exact same tempo and end cleanly on the A minor cadence.",
  ],
  18: [
    "Block each 6-note group into its underlying A major/E7 chord first so your hand learns the shape, then roll the sextuplets evenly with a loose wrist.",
    "Follow the harmonic descent smoothly across both hands, keeping the thumb light as you cross into the final A major chord.",
  ],
  19: [
    "Learn the opening right-hand voice alone with clear phrasing and watch all four sharps (F♯, C♯, G♯, D♯). Keep the 2/4 pulse steady.",
    "Trace how the left hand imitates the opening motif a bar later. Keep both voices distinct and balanced rather than letting one drown out the other.",
  ],
  20: [
    "Hold the sustained right-hand melody notes through each beat while keeping the F♯ minor chords warm and quiet underneath.",
    "Prepare each changing left-hand chord silently before playing it, watching for raised E♯ leading tones into the final F♯ minor cadence.",
  ],
  21: [
    "Count ONE-two-three (bass, chord, chord) and practice the left-hand jumps with silent landings before playing. Keep beats 2 and 3 much lighter than the bass.",
    "Play the B-section melody without ornaments first, then add the grace notes and the swift E minor arpeggio run lightly without distorting the left-hand waltz pulse.",
    "Watch the hand-position shifts as the opening theme returns. Keep the melody singing smoothly over the steady waltz accompaniment.",
    "Bring back the closing phrases with gentle rubato and a clean, unhurried landing on the final A minor chord.",
  ],
  22: [
    "Keep the repeated left-hand chords very soft and smooth. Before adding the melody, notice which single finger moves down by a half-step on each chord change.",
    "Build intensity gradually through the returning phrase into the agitated climax (stretto), keeping the left-hand pulse steady underneath.",
    "Release the tension after the pause: voice the final three quiet chords evenly, preparing each hand shape silently before pressing down.",
  ],
  23: [
    "Play only the highest melody notes of each chord first to hear the simple dance-like phrase, then add the lower chord tones softly beneath.",
    "Prepare the wide rolled F♯7 chord slowly so it spreads smoothly without rushing, then taper softly into the final A major cadence.",
  ],
  24: [
    "Prepare each full four-note chord silently on the keys before pressing down, using arm weight rather than stiff fingers. Change the sustain pedal on every beat.",
    "Play the second four-bar phrase at a noticeably softer piano dynamic while keeping the top melody note clear above the inner voices.",
    "Shape the final repeat as a distant pianissimo echo, slowing slightly into the broad closing C minor chord.",
  ],
  25: [
    "Sing the cello-like left-hand melody alone first—it is the star of this prelude. Keep the repeated right-hand eighth notes whisper-quiet in the background.",
    "Listen for the rising phrases and harmonic color shifts in the middle bars. Avoid letting the repeated right-hand notes grow louder when the left hand swells.",
    "Guide the left-hand melody smoothly into the quiet B minor close, letting the final chords settle without rushing.",
  ],
  26: [
    "Lean slightly toward finger 5 to bring out the top note of every chord while keeping the thumb and inner voices very light. Watch all four sharps of C♯ minor.",
    "Connect the answering phrases legato using careful finger substitutions, and resolve calmly onto the final C♯ minor chord.",
  ],
  27: [
    "Loop four quiet right-hand triplets against each sustained bass octave. Keep the triplets completely even and whisper-soft, clearing the pedal on every bass change.",
    "Hold the top dotted melody notes (G♯) with finger 5 while fingers 1–3 continue the quiet triplets underneath. Practice the melody alone first so you hear its vocal line.",
    "Pause before each new bass note and name which triplet notes change as the harmony moves through E major and B minor.",
    "In the climbing arpeggio section, play only the first note of each triplet group to map the hand shifts, then fill in the remaining notes smoothly.",
    "Bring back the opening melody softly over the returning triplets, keeping the three layers (bass, triplets, melody) clearly balanced.",
    "Follow the low left-hand motif in the closing bars while keeping the upper triplets hushed until the final two quiet C♯ minor chords.",
  ],
  28: [
    "Keep the familiar A minor theme light, flowing, and evenly paced. Roll the left-hand broken chords smoothly into the right hand.",
    "Practice the bright F major contrasting section hands separately first, especially the swift 32nd-note turns and the descending C major arpeggio.",
    "In the dramatic D minor episode, keep your wrist loose on the repeated low A pedal notes so your forearm never tenses up, and practice the climbing chromatic scale slowly.",
    "Connect smoothly back into the final A minor theme and taper gently into the quiet closing cadence.",
  ],
  29: [
    "Prepare each opening chord silently and lift both hands cleanly together at each rest. Listen to the dark C♯ minor color.",
    "Play only the single-note melody and the bass note on beats 1 and 3 so you internalize the harmonic skeleton before tackling the full version.",
    "Follow the rhythmic and harmonic contrast in the middle section, keeping a steady slow pulse so both hands always land together cleanly.",
    "Bring back the opening melody softly and smoothly, noticing how familiar the harmonic map now feels.",
    "Trace the simplified closing line calmly to the final C♯ major resolution, preparing your ear for the full-length flourishes in the next module.",
  ],
  30: [
    "Prepare the opening chords silently and lift both hands cleanly together at each rest. Let the quiet C♯ minor harmonies establish the mood.",
    "Learn the singing melody without ornaments first, then add the measured trills (bars 5 and 11) slowly while keeping the left-hand 8th-note arpeggios completely steady.",
    "Feel the shift in character and accent in the middle section. Tap both hands' rhythms together before playing so the chord changes stay poised.",
    "Line up both hands on the main beats first, then fit the quicker subdivisions evenly between them without rushing the left-hand bass.",
    "Reuse your opening fingering for the returning theme and play it more softly and intimately than the first time.",
    "Group each closing scale run (bars 58–61) by the left-hand bass notes beneath it. Practice one run at a time slowly, then let the final C♯ major arpeggio float upward.",
  ],
  31: [
    "Count nine eighths (three groups of three). Wait calmly through the opening rest, then land both notes together softly and cleanly.",
    "Play only the highest note of each chord to hear the descending melody, then add the lower harmonies whisper-softly beneath it.",
    "Tap three slow dotted-quarter pulses per bar before allowing the rubato phrases to stretch naturally.",
    "In the flowing arpeggio section, block each rolling group into a chord first so your hand memorizes the D♭ major shapes before spreading them out.",
    "Prepare the next low bass note during the sustain while the right hand sings clearly above the rippling middle voice.",
    "Build warmth and volume gradually through the rising figures, keeping the top melody note clearest and avoiding harsh accents in the accompaniment.",
    "Welcome the opening thirds back pianissimo, keeping the arpeggiated accompaniment lighter than before.",
    "Practice the final D♭ major arpeggios and chords with clean pedal changes, letting the last resonance fade completely before lifting your hands.",
  ],
  32: [
    "Wait for beat 1, then enter cleanly on beat 2 with C–E–F–G. Keep the left-hand C and G7 chords light and bouncy.",
    "Watch the F major lift in bars 11–13 before returning home to C major via G7. Keep a cheerful, steady swing pulse throughout.",
  ],
  33: [
    "Lock in the relaxed left-hand shell voicings (C7, F7, G7) first, then add the simple two-note rhythmic riff on top with a light swing feel.",
    "In the second chorus, enjoy the blues-scale phrases (including E♭ and F♯) over the same 12-bar progression, ending cleanly on C7.",
  ],
  34: [
    "Play the crisp octave intro evenly without rushing, landing cleanly on the C major downbeat of bar 5.",
    "Practice the left-hand boom-chick stride alone first so it stays rock-steady while the right hand plays the famous syncopated ties.",
  ],
  35: [
    "Find the F blues notes (A♭, B♭, B♮, E♭) first, and pair them with steady left-hand F7 and B♭7 shell voicings.",
    "Navigate the C7 → B♭7 → F7 turnaround cleanly without speeding up, then play the second chorus with confident phrasing.",
  ],
  36: [
    "Play slowly with warm sustain pedal. Let the right-hand A minor melody sing smoothly over the gently rocking A minor and E7 accompaniment.",
    "Notice the warm lift onto Dm and F in the second half before resolving softly through E7 back to A minor.",
  ],
  37: [
    "Practice the left-hand four-bar cycle (Am7 → D7 → Gmaj7 → Cmaj7 → F♯m7♭5 → B7 → Em7) alone first so the ii–V–I voice-leading feels natural.",
    "In the bridge, focus on the minor ii–V–i (F♯m7♭5 → B7 → Em7) and keep the swing pulse relaxed and steady.",
    "Connect the closing phrases smoothly into the final E minor resolution without rushing the turnaround.",
  ],
  38: [
    "Keep eighth notes completely straight (no swing!) and practice the left-hand bossa nova bass rhythm alone until it grooves automatically.",
    "Prepare the bright key shift to D♭ major (E♭m7 → A♭7 → D♭maj7) in bar 9, then smoothly guide the Dm7♭5 → G7 turnaround back to C minor.",
  ],
  39: [
    "Listen to the smooth circle-of-fifths cascade (Am7 → Dm7 → G7 → Cmaj7 → Fmaj7 → Bm7♭5 → E7) and keep the left-hand swing comping light.",
    "Shape the bridge phrases cleanly over Dm7 → G7 → Cmaj7, keeping both hands aligned on the main beats.",
    "Bring the circle of fifths home cleanly on the final Cmaj7 chord.",
  ],
  40: [
    "Enjoy the bright D7(♯11) chord color (with G♯!) in bars 3–4, then resolve smoothly through Dm7 → G7 back to C6.",
    "In the bridge, welcome the warm shift to Fmaj7 before the D7 → Dm7 → G7 turnaround brings you back to C major.",
    "Return to the opening swing theme with crisp articulation and end cleanly on C6.",
  ],
  41: [
    "Practice the famous A♭ major stride left hand slowly—aim for accurate bass-to-chord jumps with a relaxed wrist before adding the syncopated right hand.",
    "Isolate the second strain's rapid 16th-note syncopations hands separately, keeping all four flats (B♭, E♭, A♭, D♭) under your fingers.",
    "In the D♭ major trio and finale, keep a steady, unhurried ragtime pulse so the octave leaps stay clean and triumphant.",
  ],
  42: [
    "Play completely straight eighths with a gentle bossa nova sway over Fmaj7 → G7 → Gm7 → C7. Keep the left-hand bass smooth.",
    "Take the first half of the bridge (G♭maj7 → B7 → F♯m7 → D7) very slowly—block each new key's chord shape before playing.",
    "Follow the descending chain (Gm7 → E♭7 → Am7 → D7 → Gm7 → C7) cleanly back toward F major.",
    "Welcome the Fmaj7 bossa nova theme back softly and settle gently onto the final Fmaj7 chord.",
  ],
  43: [
    "Count ONE-two-three FOUR-five (3 + 2) out loud while looping the left-hand E♭m7–B♭m7 vamp until the 5/4 meter feels effortless.",
    "In the contrasting B section, keep the same 3 + 2 pulse steady while the harmony shifts through C♭ (B), A♭m7, and B♭m7.",
    "Return smoothly to the E♭m7–B♭m7 vamp and end cleanly on the final E♭m7 chord.",
  ],
  44: [
    "Play slowly with warm pedal and vocal phrasing, listening to the soulful color of A7 moving into Dm7 and B♭7.",
    "In the bridge, let the Dm7 → Gm7 → C7 phrases swell gently before pulling back into the returning theme.",
    "Taper the closing phrase softly and let the final Fmaj7 chord ring.",
  ],
  45: [
    "Shape the opening E♭maj7 → B♭m7 → E♭7 → A♭maj7 ballad line with unhurried rubato and clean pedal changes on every chord.",
    "In the bridge, balance the singing melody clearly above the lush B♭m7 → E♭7 → A♭maj7 and Cm7 → Fm7 → B♭7 harmonies.",
    "Bring the opening theme back tenderly, letting the final E♭maj7 chord fade before lifting.",
  ],
  46: [
    "Play the bass-register D Dorian motif clearly, then answer with crisp, balanced fourth-based 'So What' chords (Dm11 → Dm7).",
    "Shift the exact same hand shapes up one half-step into E♭ Dorian (E♭m11 → E♭m7), keeping the cool, relaxed groove steady.",
    "Drop cleanly back down a half-step to D Dorian and finish poised on the final D minor chord.",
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
        "Sit facing the middle of the keyboard with loose shoulders and gently curved fingers. Find a group of two black keys near the center: the white key immediately to their left is middle C (C4). Tap it on screen, then find it on your piano.",
        "C4",
      ),
      lesson(
        "Meet the white keys",
        "Moving right raises the pitch; moving left lowers it. Notice how the black keys repeat in groups of two and three across the whole keyboard. Starting on C, play one white key at a time and say each letter out loud—after B the pattern starts again at C.",
        "C D E F | G A B c",
      ),
      lesson(
        "Number your fingers",
        "On both hands, thumb is 1, index 2, middle 3, ring 4, and little finger 5. Rest your right thumb on middle C with one finger over each white key up to G. Play C to G and back smoothly without lifting unused fingers high off the keys.",
        "C D E F G | F E D C",
        { fingers: "123454321" },
      ),
      lesson(
        "Play a steady beat",
        "Start the metronome at 60 BPM. Play one note per click with your right hand, counting 1–2–3–4 out loud. Keep your wrist relaxed and repeat three times without pausing between bars.",
        "C2 C2 E2 E2 | D2 D2 C2 C2",
        { fingers: "11332211" },
      ),
    ];
  if (m.id === "read")
    return [
      lesson(
        "Follow the treble clef",
        "The five lines and four spaces form a staff. The treble clef curls around the second line from the bottom, marking G4. Middle C sits below the staff on its own short ledger line, D hangs just beneath the bottom line, and E sits on it. Play these notes while watching how step-by-step notes alternate line–space–line.",
        "C D E F | G F E D",
      ),
      lesson(
        "Count the beats",
        "A filled note with a stem (quarter note) lasts 1 beat; a hollow note with a stem (half note) lasts 2 beats. In 4/4 time, every bar adds up to 4 beats. Count 1, 2, 3–4 steadily as you play.",
        "C2 D2 E4 | F2 E2 D4",
        { meter: "4/4" },
      ),
      lesson(
        "Read lower notes",
        "The bass clef usually guides the left hand; its two dots straddle the fourth line from the bottom, marking F3. Middle C sits on a ledger line just above the bass staff. Walk down from C with your left thumb (1) to F with your little finger (5).",
        "C B, A, G, F,",
        { bass: true, fingers: "12345" },
      ),
      lesson(
        "Black keys and rests",
        "A sharp ♯ raises a note by one key (to the right); a flat ♭ lowers it by one key (to the left). C♯ and D♭ share the same black key. A squiggle marks a quarter rest—lift your finger and stay silent for 1 beat.",
        "C2 ^C2 D2 z2 | D2 _D2 C4",
      ),
      lesson(
        "Read both hands",
        "Two staves joined by a brace form a grand staff (treble on top, bass on bottom). Notes lined up vertically sound at the same instant. Play a low C with your left hand on beat 1 and hold it down for all 4 beats while your right hand plays above it.",
        "C2 D2 E2 F2 | G4 C4",
      ),
      lesson(
        "Chords and arpeggios",
        "A chord is three or more notes stacked vertically and played together—major chords sound bright (like C–E–G), while minor chords sound warm or sad (like A–C–E). An arpeggio (broken chord) uses the exact same chord notes played one at a time. Press each chord as a block first, then roll its notes.",
        '"C"[CEG]2 C E G | "Am"[A,CE]2 A, C E',
        { chords: true, prep: true },
      ),
    ];
  let a = scales[m.key].split(" "),
    seq = a.join(" "),
    tri = [0, 2, 4, a.length - 1, 4, 2, 0].map((i) => a[i]).join(" ");
  if (!m.n) {
    let f =
      {
        "F major": "12341234",
        "C♯ minor": "23123123",
        "C♯ harmonic minor": "23123123",
        "C♯ melodic minor": "23123412",
        "F♯ minor": "34123123",
        "D♭ major": "23123412",
        "A♭ major": "34123123",
        "E♭ major": "31234123",
        "E♭ minor": "31234123",
        "C blues": "1234123",
        "F blues": "1234123",
      }[m.key] || "12312345";
    return [
      lesson(
        "Map the keys",
        (scaleHints[m.key] || "Find each key before playing.") +
          " Locate every key silently first, then play slowly from bottom to top while saying each note name out loud.",
        seq,
      ),
      lesson(
        "Right hand up",
        "Follow the small finger numbers. Right before the number returns to 1, glide your thumb smoothly underneath without lifting your elbow. Aim for three even, unhurried climbs.",
        seq,
        { fingers: f },
      ),
      lesson(
        "Come back down",
        "Reverse the scale cleanly. When crossing over the thumb, keep your wrist level and relaxed instead of twisting your arm." +
          (m.key.includes("melodic")
            ? " Descend using natural minor (lowering B♯ and A♯ back to B and A)."
            : ""),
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
        "Play the same notes one octave lower with your left hand. Going up, cross smoothly over the thumb; coming down, tuck the thumb quietly underneath. Pause briefly at the top before descending.",
        seq,
        { lower: true },
      ),
      lesson(
        "Build a broken chord",
        "Play scale degrees 1, 3, and 5 one at a time up to the next octave and back down. Shift your whole hand lightly instead of stretching stiffly, and keep an even pulse at 50 BPM.",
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
    let chordSpec = sectionChords[m.n]?.[i] || { chords: ["C"], arp: false };
    return [
      lesson(
        "Prepare · " + skill[0],
        skill[1] + " Start with this " + m.key + " warm-up.",
        drill,
        { ...shared, prep: true },
      ),
      lesson(
        chordSpec.arp ? "Chords & arpeggios" : "Learn the chords",
        chordText(chordSpec, "en"),
        chordAbc(chordSpec),
        { ...shared, prep: true, chords: true, chordSpec },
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
