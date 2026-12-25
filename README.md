# Pianora

Open dist/index.html directly in a modern browser. Keep its assets directory, hero.webp, piano.js and favicon.svg beside it. The site needs no network service. Progress, bookmarks, tempo, playback and metronome volumes, keyboard range, note letter visibility and theme preference are saved in the current browser profile. Moving the site or switching between the dev server and the offline file can change its storage origin.

## Practice

Learning path introduces keyboard basics and reading before the repertoire. Classical pieces skips directly to the library. Each piece is split into sections with a preparation exercise, a passage and a review. Dependencies are recommendations. In the score, select the first and last bars, choose a hand and turn on Loop for repeated practice. All 31 entries use the two-hand player. The first three arrangements have simple bass accompaniments. Use the keyboard range disclosure to change the lowest note of the 61-key keyboard. Defaults are C2 through C7.

Select Full piece to open the entire score from any step.

Press and hold virtual piano keys to sustain their sound; release them to damp it. Focus a key and hold Space or Enter to play it with a keyboard.

Use the moon/sun button in the header to switch between light and dark mode. Until you choose a mode, the site follows your device's color preference.
Use the language selector in the header to switch between English and Hungarian. The selected language is saved in the current browser profile.

## Contents and limitations

The 31 entries include separate theme, simplified and extended studies. These are learning materials. The score reader uses interactive SVG notation generated from notes with abcjs. The playback uses sampled piano keys for practice. No scanned sheet images are served. The historical editions are identified in src/sources.json. The introductory melodies are elementary reductions of Beethoven's Ninth (Schott 1826), Mozart's K.265 theme (Breitkopf & Härtel, Mozart Werke series XXI), and traditional Greensleeves (Chappell, Popular Music of the Olden Time, 1850s).

Some selections use shortened arrangements. Drafts are derived from optical recognition of historical scores using Audiveris with manual corrections and simplifications. Drafts can have missing, additional or incorrect notes, hand assignments, accidentals, durations and omitted measures. Playback and range checks follow the data shown. Repeats, phrasing, independent inner voices, ornamentation and pedaling are not fully represented. A range warning describes the displayed material and does not imply that precisely 88 keys are necessary.

## Development

Use npm ci, then npm run dev. Run npm run build to rebuild the offline site. npm test builds and runs a headless Microsoft Edge test using Playwright. The tests exercise rendering, storage, navigation and playback controls, not musical accuracy.

The src folder contains the application source. course.js lists modules and scales. lessons.js builds practice steps. scores.json stores grouped note events for the draft transcriptions. Each bar contains right and left hand lists. Each event stores onset, duration (both in twelfths of a quarter note) and MIDI pitches. repertoire.js and revisions.js include hand-entered practice arrangements and corrections. music.js handles the display, tempo, playback selection and range checks.

UI translations are in src/locales/en.js and src/locales/hu.js. Hungarian course translations are in src/locales/hu-content.js; the original English course text is in course.js and lessons.js.

Each piece starts with an approximate performance tempo. A dotted quarter click groups three eighth notes in 6/8, 9/8 and the 3/8 studies. Warm-ups use one quarter note per click. Each piece remembers its own practice tempo. Select Default beside the BPM control to restore its starting tempo.
Adjust playback and metronome volumes independently in the practice controls. The metronome panel also has a volume control. Set either to 0% to mute it. The virtual piano has its own unchanged volume.
When the score's play button scrolls out of view, use the floating play/pause button to control playback.
Drag the playback slider to jump within the selection, or tap a note to set the starting point. Pause keeps your position. The arrow button returns to the beginning of the selection. Use All bars to seek across an entire two-hand score.

## Piano sound and playback

The offline site includes isolated key samples from the CC0 FreePats Upright Piano KW instrument (2022-02-21), https://github.com/freepats/upright-piano-KW . The soft sample layer is mapped using src/piano.sfz. The bundled public/piano.js already contains all samples. bank.cjs is only needed to regenerate this file.

The two-hand player uses automatic pedal windows for bass resonance and overlap, plus optional expressive phrasing, melody emphasis and articulation. The Nocturne shows measured practice versions of the ornaments in bars 5 and 11 based on the 1875 Benicke edition. Both playback modes follow these written notes. The notation shows a reduction. The example is a programmed interpretation with a regular pulse. Turn off Expressive for plain practice. Pedal settings are saved per piece.

In the two-hand player, page arrows cue the first visible bar. Select a bar number to cue that bar or tap a note to cue its exact onset. The moving time indicator and the highlighted bar show where Play will begin. The metronome and samples use the same Web Audio clock. While playing, switching the metronome on joins at the next beat.

