import { scales } from "./course";
import abc from "abcjs";
import sources from "./sources.json";
import scores, { time, length, arrangements } from "./repertoire";
import { jazzAccompaniment } from "./jazz-accomp";
import {
  pieceExpression,
  dynamicLevel,
  eventMarks,
  barSlurs,
} from "./expression";
import { sourceInfo, t } from "./i18n";

import {
  audio,
  sound,
  hold,
  damp,
  standalone,
  cancelClicks,
  click,
  ready,
} from "./instrument";
let timers = [],
  animation,
  clickSpeed = 0,
  running = null,
  session = 0;
const pointers = new Map(),
  keys = new Map();
function releaseKey(map, id) {
  const held = map.get(id);
  if (!held) return;
  map.delete(id);
  held.release();
  if (![...pointers.values(), ...keys.values()].some((x) => x.key === held.key))
    held.key.classList.remove("pressed");
}
function releaseKeys(container) {
  for (const map of [pointers, keys])
    for (const [id, held] of map)
      if (!container || container.contains(held.key)) releaseKey(map, id);
}
export function setClick(speed, immediate = false) {
  clickSpeed = speed;
  if (running) cancelClicks();
  else standalone(speed, immediate);
}
export function silence(letRing = false) {
  session++;
  cancelAnimationFrame(animation);
  if (running) {
    running = null;
    standalone(clickSpeed);
  }
  if (!letRing) {
    releaseKeys();
    damp();
  }
  document.querySelector(".playhead")?.remove();
  timers.forEach(clearTimeout);
  timers = [];
  document
    .querySelectorAll(".playing")
    .forEach((el) => el.classList.remove("playing"));
  let b = document.querySelector("#play");
  if (b) b.textContent = t("play");
  let scan = document.querySelector("#hear");
  if (scan) scan.textContent = t("play");
}
let names = "C C♯ D D♯ E F F♯ G G♯ A A♯ B".split(" ");
export function keyboard(lo, hi) {
  let w = [],
    b = [];
  for (let n = lo; n <= hi; n++) {
    let name = names[n % 12],
      black = name.length > 1;
    let label = name + (Math.floor(n / 12) - 1);
    let html =
      '<button data-note="' +
      n +
      '" aria-label="' +
      label +
      '" class="' +
      (black ? "black" : "white") +
      '" style="--pos:' +
      w.length +
      '">' +
      (black ? "" : name + (n === 60 ? "<sub>4</sub>" : "")) +
      "</button>";
    (black ? b : w).push(html);
  }
  return (
    '<div class="piano" style="--count:' +
    w.length +
    '">' +
    w.join("") +
    b.join("") +
    '</div><p class="hint">' + t("pianoHint") + "</p>"
  );
}
document.addEventListener("pointerdown", (e) => {
  const key = e.target.closest("[data-note]");
  if (!key || e.button !== 0 || pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, { key, release: hold(+key.dataset.note) });
  key.classList.add("pressed");
  key.setPointerCapture(e.pointerId);
});
for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
  document.addEventListener(event, (e) => releaseKey(pointers, e.pointerId));
document.addEventListener("keydown", (e) => {
  const key = e.target.closest("[data-note]");
  if (!key || (e.key !== " " && e.key !== "Enter")) return;
  e.preventDefault();
  if (e.repeat || keys.has(e.code)) return;
  keys.set(e.code, { key, release: hold(+key.dataset.note) });
  key.classList.add("pressed");
});
document.addEventListener("keyup", (e) => {
  if (!keys.has(e.code)) return;
  e.preventDefault();
  releaseKey(keys, e.code);
});
window.addEventListener("blur", () => releaseKeys());
document.addEventListener("visibilitychange", () => {
  if (document.hidden) releaseKeys();
});
document.addEventListener(
  "close",
  (e) => {
    if (e.target instanceof HTMLDialogElement) releaseKeys(e.target);
  },
  true,
);
document.addEventListener("click", (e) => {
  let key = e.target.closest("[data-note]");
  if (key && e.detail === 0) {
    sound(+key.dataset.note);
    key.classList.add("playing");
    setTimeout(() => key.classList.remove("playing"), 320);
  }
});
export const metronomeVolumeControl = () =>
  `<label class="metronome-volume">${t("metronome")} <input data-click-volume type="range" min="0" max="100" step="1" aria-label="${t("metronomeVolume")}"><output aria-hidden="true"></output></label>`;
const volumeControls = () =>
  `<div class="volume-controls"><label class="playback-volume">${t("playback")} <input data-playback-volume type="range" min="0" max="100" step="1" aria-label="${t("playbackVolume")}"><output aria-hidden="true"></output></label>${metronomeVolumeControl()}</div>`;
const bpm = () =>
  `<label><input data-bpm type="number" min="30" max="200" value="60"> BPM</label><button data-tick>${t("metronome")}</button>`;
export function notation(s, m) {
  return `<div class="notation"><div class="controls"><b>${s.chords ? t("chordsDrill") : s.prep ? t("warmup") : s.score ? t("simplifiedExcerpt") : s.region || t("practice")}</b><button id="play">${t("play")}</button>${bpm()}<label><input id="letters" type="checkbox" checked> ${t("letters")}</label>${volumeControls()}</div><div class="range"><label>${t("from")} <select id="from"></select></label><label>${t("to")} <select id="to"></select></label><label><input id="loop" type="checkbox"> ${t("loop")}</label><button id="focus">${t("expandScore")}</button></div><div id="abc"></div><div id="kbd"></div></div>`;
}
function parseSingle(raw, lower) {
  let [, acc, c, oct] = raw.match(/([_=^]?)([a-gA-Gz])([,']*)/);
  let n =
    c === "z"
      ? null
      : 60 +
        "C D EF G A B".indexOf(c.toUpperCase()) +
        (c === c.toLowerCase() ? 12 : 0) +
        (acc === "^" ? 1 : acc === "_" ? -1 : 0) +
        (oct.includes(",") ? -12 : 12) * oct.length -
        (lower ? 12 : 0);
  let label = n
    ? c.toUpperCase() + (acc === "^" ? "♯" : acc === "_" ? "♭" : "")
    : "*";
  let shifted = lower
    ? acc + (c === c.toUpperCase() ? c + "," : c.toUpperCase())
    : raw;
  return { n, label, shifted };
}
function parse(token, lower) {
  let [, chordLabel = "", body, d] = token.match(
    /^(?:"([^"]*)")?(\[[^\]]+\]|[_=^]?[a-gA-Gz][,']*)(\d*)$/,
  );
  if (body.startsWith("[")) {
    let parts = body
      .slice(1, -1)
      .match(/[_=^]?[a-gA-G][,']*/g)
      .map((x) => parseSingle(x, lower));
    let pitches = parts.map((x) => x.n).filter(Boolean);
    return {
      n: pitches[0] ?? null,
      pitches,
      label: parts.map((x) => x.label).join("·"),
      d: +d || 1,
      token:
        (chordLabel ? '"' + chordLabel + '"' : "") +
        "[" +
        parts.map((x) => x.shifted).join("") +
        "]" +
        d,
    };
  }
  let s = parseSingle(body, lower);
  return {
    n: s.n,
    pitches: s.n ? [s.n] : [],
    label: s.label,
    d: +d || 1,
    token: (chordLabel ? '"' + chordLabel + '"' : "") + s.shifted + d,
  };
}

function transport(play, db, unitsPerBeat, showPosition) {
  const panel = document.createElement("div");
  panel.className = "transport";
  panel.innerHTML =
    `<button type="button" aria-label="${t("returnStart")}" title="${t("returnStart")}">↤</button><input type="range" min="0" step="any" aria-label="${t("playbackPosition")}"><output></output>`;
  play.closest(".controls").append(panel);
  const slider = panel.querySelector("input"),
    label = panel.querySelector("output");
  let events = [],
    end = 0,
    pos = 0,
    cue = 0,
    dragging = false,
    resume = false;
  const playing = () => play.textContent === t("pause");
  function display(at) {
    pos = Math.max(0, Math.min(end, at));
    slider.value = pos;
    slider.style.setProperty("--progress", (100 * pos) / end + "%");
    const text = showPosition(pos);
    if (label.textContent !== text) {
      label.textContent = text;
      slider.setAttribute("aria-valuetext", text);
    }
  }
  async function start() {
    silence();
    if (pos >= end) display(0);
    play.textContent = t("pause");

    const clock = audio();
    const token = session;
    running = start;
    cancelClicks();
    await ready;
    if (token !== session) return;
    const unit = 60 / db.speed / unitsPerBeat;
    const begins = clock.currentTime + 0.035;
    let origin = begins - pos * unit;
    let index = 0,
      nextBeat = Math.ceil(pos / unitsPerBeat - 1e-6) * unitsPerBeat;
    // A shared audio deadline keeps note attacks and clicks together across redraws.
    function schedule(e, at) {
      const when = Math.max(clock.currentTime, origin + at * unit);
      const remaining = origin + (e.at + e.duration) * unit - when;
      if (remaining > 0) e.fire(remaining, when, at - e.at);
    }
    while (index < events.length && events[index].at < pos) {
      let e = events[index++];
      if (e.at + e.duration > pos) schedule(e, pos);
    }
    function frame() {
      if (token !== session) return;

      const now = clock.currentTime;
      let current = (now - origin) / unit;
      if (current >= end && !document.querySelector("#loop").checked) {
        silence(true);
        display(cue);
        return;
      }
      while (true) {
        const horizon = (now + 0.11 - origin) / unit;
        while (nextBeat < end && nextBeat <= horizon) {
          const when = origin + nextBeat * unit;
          if (clickSpeed && when >= now - 0.025) click(when);
          nextBeat += unitsPerBeat;
        }
        while (index < events.length && events[index].at <= horizon) {
          const e = events[index++];
          schedule(e, e.at);
        }
        if (horizon < end || !document.querySelector("#loop").checked) break;
        origin += end * unit;
        index = 0;
        nextBeat = 0;
      }
      if (now >= begins && current >= 0) display(current);
      animation = requestAnimationFrame(frame);
    }
    frame();
  }
  function seek(at, preview) {
    const running = playing();
    silence();
    cue = at >= end ? 0 : at;
    display(at);
    if (running) start();
    else preview?.();
  }
  play.onclick = () => (playing() ? silence() : start());
  panel.querySelector("button").onclick = () => seek(0);
  slider.onpointerdown = (e) => {
    resume = playing();
    dragging = true;
    slider.setPointerCapture(e.pointerId);
    silence();
  };
  slider.oninput = () => seek(Number(slider.value));
  slider.onlostpointercapture = () => {
    if (!dragging) return;
    dragging = false;
    if (resume && slider.isConnected) start();
  };
  slider.onkeydown = (e) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
      return;
    e.preventDefault();
    const forward = ["ArrowRight", "ArrowUp"].includes(e.key);
    let target = forward
      ? events.find((x) => x.at > pos + 0.001)
      : events.findLast((x) => x.at < pos - 0.001);
    seek(target?.at ?? (forward ? events.at(-1).at : 0));
  };
  return {
    seek,
    load(items, total) {
      silence();
      events = items.sort((a, b) => a.at - b.at);
      cue = 0;
      end = total;
      slider.max = total;
      display(0);
    },
  };
}

export function setupMusic(s, m, db) {
  if (s.notes && !s.score) {
    let root = document.querySelector("#abc"),
      play = document.querySelector("#play"),
      letters = document.querySelector("#letters");
    let events = [],
      i = 0;
    let focus = document.querySelector("#focus");
    function expand() {
      let on = focus.closest(".notation").classList.toggle("expanded");
      focus.textContent = t(on ? "exitView" : "expandScore");
      document.body.classList.toggle("focused", on);
    }
    focus.onclick = expand;
    let lines = s.notes.split("|").flatMap((bar) => {
      let notes = (
        bar.match(/(?:"[^"]*")?(?:\[[^\]]+\]|[_=^]?[a-gA-Gz][,']*)\d*/g) || []
      ).map((x) => parse(x, s.lower));
      let groups = [];
      while (notes.length) {
        let chunk = notes.splice(0, innerWidth < 600 ? 6 : 12);
        groups.push(chunk);
      }
      return groups;
    });
    function render() {
      events = [];
      i = 0;
      let music =
        "X:1\n" +
        (s.meter ? "%%barnumbers 1\n" : "") +
        "M:" +
        (s.meter || "none") +
        "\nL:1/" +
        (s.meter || (m.n && !s.prep) ? 8 : 4) +
        "\nK:C clef=" +
        (s.bass || s.lower ? "bass" : "treble") +
        "\n";
      for (let j = 0; j < lines.length;) {
        let line = [],
          limit = innerWidth < 600 ? 7 : 16;
        do {
          line.push(lines[j++]);
        } while (lines[j] && line.flat().length + lines[j].length <= limit);
        let a = line.flat();
        events.push(...a);
        music +=
          line
            .map((group) =>
              group
                .map(
                  (x) =>
                    (s.fingers ? '"' + s.fingers[i++] + '"' : "") + x.token,
                )
                .join(" "),
            )
            .join(" | ") + " |\n";
        if (letters.checked)
          music +=
            "w: " +
            a
              .filter((x) => x.n)
              .map((x) => x.label)
              .join(" ") +
            "\n";
      }
      abc.renderAbc(root, music, {
        responsive: "resize",
        staffwidth: innerWidth < 600 ? 340 : 650,
        add_classes: true,
        paddingtop: 4,
        paddingbottom: 4,
        paddingleft: 6,
        paddingright: 6,
        format: { vocalfont: "Arial 16 bold", gchordfont: "Arial 13" },
        clickListener: () => {},
      });
      root.querySelectorAll('svg[aria-label="Sheet Music"]').forEach((svg) => {
        svg.setAttribute("aria-label", t("sheetMusic"));
      });
      root.querySelectorAll(".abcjs-note,.abcjs-rest").forEach((el, j) => {
        el.onclick = () => {
          if (j < +from.value || j > +to.value) {
            from.value = 0;
            to.value = events.length - 1;
            load();
          }
          player.seek(starts[j], () => hit(j, 0.65));
        };
      });
    }
    render();
    let from = document.querySelector("#from"),
      to = document.querySelector("#to");
    from.innerHTML = to.innerHTML = events
      .map(
        (x, j) =>
          '<option value="' +
          j +
          '">' +
          (j + 1) +
          " · " +
          (x.n ? x.label : t("rest")) +
          "</option>",
      )
      .join("");
    to.value = events.length - 1;
    from.onchange = () => {
      silence();
      if (+from.value > +to.value) to.value = from.value;
      load();
    };
    to.onchange = () => {
      silence();
      if (+to.value < +from.value) from.value = to.value;
      load();
    };
    letters.onchange = () => {
      silence();
      render();
    };
    let pitches = events.flatMap((x) => x.pitches);
    document.querySelector("#kbd").innerHTML = keyboard(
      Math.min(...pitches) < 48 ? 36 : Math.min(...pitches) < 60 ? 48 : 60,
      Math.max(...pitches) >= 72 ? 84 : 72,
    );
    function hit(j, d, when = audio().currentTime) {
      const notes = events[j].pitches;
      if (notes.length) {
        const gain = 0.9 / Math.pow(notes.length, 0.28);
        for (const p of notes)
          sound(
            p,
            d + (m.n && !s.prep ? 0.065 : 0),
            gain,
            when,
            s.chords ? 0.45 : 0.24,
            true,
          );
      }
      timers.push(
        setTimeout(
          () => highlight(j, d),
          Math.max(0, when - audio().currentTime) * 1000,
        ),
      );
    }
    function highlight(j, d) {
      let el = root.querySelectorAll(".abcjs-note,.abcjs-rest")[j];
      let keys = events[j].pitches
        .map((p) => document.querySelector('.content [data-note="' + p + '"]'))
        .filter(Boolean);

      if (el) {
        let box = el.getBoundingClientRect(),
          area = root.getBoundingClientRect();
        let line =
          root.querySelector(".playhead") || document.createElement("span");
        line.className = "playhead";
        line.style.left = box.x - area.x + box.width / 2 + "px";
        line.style.top = box.y - area.y - 8 + "px";
        line.style.height = box.height + 23 + "px";
        root.appendChild(line);
        if (box.bottom > innerHeight - 65 || box.top < 65)
          el.scrollIntoView({ block: "center", behavior: "smooth" });
        if (play.textContent !== t("pause"))
          timers.push(setTimeout(() => line.remove(), d * 1000));
      }
      for (let x of [...keys, el])
        if (x) {
          x.classList.add("playing");
          timers.push(setTimeout(() => x.classList.remove("playing"), d * 910));
        }
    }

    let starts = [];
    const player = transport(
      play,
      db,
      (s.prep ? 1 : (m.beatSize ?? 1)) *
        (s.rate || (s.meter || (m.n && !s.prep) ? 2 : 1)),
      (pos) => {
        const j = starts.findLastIndex((t) => t <= pos);
        return t("notePosition", { number: j + 1, total: events.length });
      },
    );
    function load() {
      let total = 0,
        items = [];
      starts = [];
      for (let j = +from.value; j <= +to.value; j++) {
        starts[j] = total;
        items.push({
          at: total,
          duration: events[j].d,
          fire: (d, t) => hit(j, d, t),
        });
        total += events[j].d;
      }
      player.load(items, total);
    }
    load();
  }
  if (s.score) setupReader(m, s, db);
}
const handName = () => [t("rightHand"), t("leftHand")];
const spell = (v, flat = false) =>
  (flat ? "C D♭ D E♭ E F G♭ G A♭ A B♭ B".split(" ") : names)[v % 12];
const named = (v) => names[v % 12] + (Math.floor(v / 12) - 1);
function sectionBounds(m, s) {
  let size = scores[m.n].length,
    total = Math.max(...m.steps.map((x) => x.part)) + 1;
  if (s === m.steps.at(-1)) return [0, size - 1];
  let custom = {
    4: [0, 6, 11, 16, size],
    5: [0, 8, 16, 32],
    7: [0, 8, 20, 28],
    8: [0, 8, 16, 32],
    10: [0, 17, 25, size],
    11: [0, 11, 19, size],
    12: [0, 11, 19, 31, size],
    13: [0, 15, 23, size],
    15: [0, 24, 56, size],
    16: [0, 16, 39, 55, size],
    17: [0, 8, 15, size],
    21: [0, 17, 33, 41, size],
    22: [0, 13, 19, size],
    23: [0, 9, size],
    27: [0, 4, 14, 23, 41, 59, size],
    28: [0, 22, 59, 81, size],
    29: [0, 4, 20, 45, 57, size],
    30: [0, 4, 20, 32, 45, 57, size],
    31: [0, 4, 14, 26, 38, 48, 58, 66, size],
    34: [0, 5, size],
    37: [0, 16, 24, size],
    39: [0, 16, 24, size],
    40: [0, 16, 24, size],
    42: [0, 16, 24, 32, size],
    43: [0, 8, 16, size],
    44: [0, 16, 24, size],
    45: [0, 16, 24, size],
    46: [0, 16, 24, size],
  };
  let breaks =
    custom[m.n] ||
    Array.from({ length: total + 1 }, (_, i) => Math.floor((size * i) / total));
  return [breaks[s.part], breaks[s.part + 1] - 1];
}
export function rangeNote(m, s, db) {
  if (!scores[m.n]) return "";
  let [lo, hi] = sectionBounds(m, s),
    low = db.low ?? 36;
  let notes = (bars) =>
    bars.flatMap((b) => b.flatMap((h) => h.flatMap((ev) => ev.slice(2))));
  let all = notes(scores[m.n]),
    here = notes(scores[m.n].slice(lo, hi + 1));
  let out = (list) =>
    [...new Set(list.filter((v) => v < low || v > low + 60))]
      .sort((a, b) => a - b)
      .map(named);
  return `<div id="rangeNote" class="${out(all).length ? "caution" : ""}"><details ${out(all).length ? "open" : ""}><summary>${t(out(all).length ? "outsideKeys" : "compatible")} · ${named(low)}–${named(low + 60)}</summary>
${out(all).length ? "<p>" + (out(here).length ? t("outsidePassage", { notes: out(here).join(", ") }) : t("otherOutside", { notes: out(all).join(", ") })) + " " + t("fullRange") + "</p>" : ""}
<label>${t("lowestKey")} <select id="low">${Array.from({ length: 28 }, (_, i) => '<option value="' + (21 + i) + '" ' + (low === 21 + i ? "selected" : "") + ">" + named(21 + i) + "</option>").join("")}</select></label></details></div>`;
}
export function reader(m, s) {
  let [a, b] = sectionBounds(m, s);
  return `<div class="notation reader"><div class="controls"><b>${t("bars", { first: a + 1, last: b + 1 })}</b><button id="hear">${t("play")}</button>${bpm()}<label><input id="letters" type="checkbox" checked> ${t("letters")}</label>${volumeControls()}</div>
<div class="range"><label>${t("fromBar")} <select id="from"></select></label><label>${t("to")} <select id="to"></select></label><label><input type="checkbox" id="loop"> ${t("loop")}</label><label><input id="sustain" type="checkbox"> ${t("sustain")}</label><label><input id="expression" type="checkbox"> ${t("expressive")}</label>${m.genre === "jazz" ? `<select aria-label="${t("version")}" id="version"><option value="melody">${t("mainMelody")}</option><option value="accomp">${t("pianoAccompaniment")}</option></select>` : ""}<select aria-label="${t("hands")}" id="hands"><option>${t("bothHands")}</option><option>${t("rightHand")}</option><option>${t("leftHand")}</option></select><button id="focus">${t("expandScore")}</button></div>
<div class="pages"><button id="prev" aria-label="${t("previousBars")}">‹</button><span id="page"></span><button id="next" aria-label="${t("nextBars")}">›</button><button id="showAll">${t("allBars")}</button><button id="passage">${t("thisSection")}</button></div>
<div class="rangeAlert"></div><div id="staff"></div><p class="hint">${t("scoreHint")}</p>
<details class="source"><summary>${t(m.genre === "jazz" && arrangements.includes(m.n) ? "jazzStudy" : arrangements.includes(m.n) ? "beginnerArrangement" : "publicDomain")}</summary><p>${t(m.genre === "jazz" && arrangements.includes(m.n) ? "jazzStudyDescription" : arrangements.includes(m.n) ? "arrangementDescription" : "publicDomainDescription")} ${sources[m.n]?.[1] ? sourceInfo(sources[m.n][1]) : m.genre === "jazz" ? "" : t("beginnerAccompaniment")}</p></details></div>`;
}
function abcNote(v, flat) {
  let n = spell(v, flat),
    o = Math.floor(v / 12) - 1;
  let acc = n.includes("♯") ? "^" : n.includes("♭") ? "_" : "";
  return (
    acc +
    (o >= 5 ? n[0].toLowerCase() : n[0]) +
    (o < 4 ? "," : "'").repeat(o >= 5 ? o - 5 : 4 - o)
  );
}
function normalizeHand(events, len, n, hand) {
  if (
    n === 30 &&
    hand === 0 &&
    events.length > 10 &&
    events[0][1] === 24 &&
    events[1][0] === 24
  ) {
    return events.map(([tick, duration, ...p], i) => ({
      tick,
      duration,
      p,
      run: i ? events.length - 1 : 0,
    }));
  }
  let triplet = n === 27 && hand === 0 && events.length >= 8;
  let sextuplet =
    !triplet &&
    len !== 18 &&
    events.some((e) => Math.abs((e[0] % 3) - 1) < 0.05 || Math.abs((e[0] % 3) - 2) < 0.05) &&
    events.every((e) => Math.abs(e[0] - Math.round(e[0] / 2) * 2) < 0.05);

  let end = events.reduce((mx, e) => Math.max(mx, e[0] + e[1]), 0);
  let start = events[0]?.[0] || 0,
    stretch = end > len && end - start >= len ? start : 0;
  let scale = end - stretch > len ? len / (end - stretch) : 1;
  let unit = triplet ? 4 : sextuplet ? 2 : len === 18 ? 1.5 : 3;
  let grid = new Map();
  for (let [i, [at, d, ...p]] of events.entries()) {
    let tick =
      triplet && events.length === 12
        ? 4 * i
        : Math.round(((at - stretch) * scale) / unit) * unit;
    if (tick < 0 || tick >= len) continue;
    let duration = triplet
      ? 4
      : Math.max(unit, Math.round((d * scale) / unit) * unit);
    let old = grid.get(tick);
    if (old) p.push(...old.p);
    grid.set(tick, {
      tick,
      duration,
      p: [...new Set(p)].sort((a, b) => a - b),
    });
  }
  let notes = [...grid.values()].sort((a, b) => a.tick - b.tick),
    line = [],
    pos = 0;
  for (let [i, e] of notes.entries()) {
    if (e.tick > pos) line.push({ tick: pos, duration: e.tick - pos, p: [] });
    e.duration = Math.min(e.duration, (notes[i + 1]?.tick ?? len) - e.tick);
    line.push(e);
    pos = e.tick + e.duration;
  }
  if (pos < len) line.push({ tick: pos, duration: len - pos, p: [] });
  return line;
}
function setupReader(m, s, db) {
  const $ = (sel) => document.querySelector(".reader " + sel);
  const len = length(m.n),
    flat = [
      "F major",
      "G minor",
      "C minor",
      "D♭ major",
      "A♭ major",
      "E♭ major",
      "E♭ minor",
      "D minor",
    ].includes(m.key);
  let version = $("#version");
  const buildBars = () => {
    const raw =
      version?.value === "accomp"
        ? jazzAccompaniment(m.n) || scores[m.n]
        : scores[m.n];
    return raw.map((b) => b.map((h, i) => normalizeHand(h, len, m.n, i)));
  };
  let bars = buildBars();
  let [start, end] = sectionBounds(m, s),
    first = start,
    last = end,
    offset = start;
  let play = $("#hear"),
    from = $("#from"),
    to = $("#to"),
    hands = $("#hands"),
    staff = $("#staff");
  let currentBar = start;
  function markBar() {
    let current = staff.querySelector('[aria-current="true"]');
    if (current && +current.dataset.bar === currentBar) return;
    current?.removeAttribute("aria-current");
    staff
      .querySelector('[data-bar="' + currentBar + '"]')
      ?.setAttribute("aria-current", "true");
    play.title = t("playFromBar", { number: currentBar + 1 });
  }
  let visible = innerWidth < 600 ? 2 : 4;
  let options = bars
    .map((_, i) => '<option value="' + i + '">' + (i + 1) + "</option>")
    .join("");
  from.innerHTML = to.innerHTML = options;
  function draw() {
    from.value = first;
    to.value = last;
    $(".controls b").textContent = t("bars", { first: first + 1, last: last + 1 });
    let stop = Math.min(last + 1, offset + visible);
    let low = db.low ?? 36;
    let missing = [
      ...new Set(
        bars
          .slice(first, last + 1)
          .flatMap((b) => b.flatMap((h) => h.flatMap((e) => e.p)))
          .filter((v) => v < low || v > low + 60),
      ),
    ].sort((a, b) => a - b);
    $(".rangeAlert").textContent = missing.length
      ? t("beyondKeys") + " (" +
        named(low) +
        "–" +
        named(low + 60) +
        ") · " +
        missing.map(named).join(", ")
      : "";
    $("#page").textContent =
      t("showingBars", { first: offset + 1, last: stop, total: bars.length });
    $(".controls b").textContent = t("bars", { first: first + 1, last: last + 1 });
    $("#prev").disabled = offset === first;
    $("#next").disabled = stop > last;
    staff.innerHTML = "";
    for (let j = offset; j < stop;) {
      let group = [bars[j]];
      if (
        j + 1 < stop &&
        innerWidth > 620 &&
        bars[j].every((h) => h.length <= (staff.clientWidth > 900 ? 15 : 10)) &&
        bars[j + 1].every(
          (h) => h.length <= (staff.clientWidth > 900 ? 15 : 10),
        )
      )
        group.push(bars[j + 1]);
      let el = document.createElement("div");
      el.className = "system";
      staff.appendChild(el);
      const title = document.createElement("small");
      title.className = "bar-starts";
      group.forEach((_, k) => {
        const bar = j + k;
        const button = document.createElement("button");
        button.textContent = t("bar", { number: bar + 1 });
        button.dataset.bar = bar;
        button.title = t("setBar", { number: bar + 1 });
        button.onclick = () => player.seek((bar - first) * len);
        title.append(button);
      });
      el.append(title);
      let mount = document.createElement("div");
      el.appendChild(mount);
      let key = m.key
        .replace("♭", "b")
        .replace("♯", "#")
        .replace(" major", "")
        .replace(" minor", "m");
      const expr = pieceExpression(m.n);
      const qUnit = m.beatSize === 1.5 ? "3/8" : "1/4";
      const tempoHeader =
        j === 0 && expr.tempo
          ? `Q:"${expr.tempo}" ${qUnit}=${m.tempo}\n`
          : "";
      let abcText =
        "X:1\n%%score { R | L }\nM:" +
        time(m.n) +
        "\nL:1/16\n" +
        tempoHeader +
        "K:" +
        key +
        "\n";
      let lists = [];
      const isAccomp = version?.value === "accomp";
      for (let h = 0; h < 2; h++) {
        let events = group.flatMap((b) => b[h]);
        lists.push(events.filter((e) => e.p.length));
        let pitches = events.flatMap((e) => e.p);
        let clef =
          h === 0
            ? "treble"
            : pitches.length && Math.min(...pitches) >= 57
              ? "treble"
              : "bass";
        let voice = group
          .map((b, k) => {
            const barIdx = j + k;
            const slurs = barSlurs(m.n, h, b[h], isAccomp);
            let active = {};
            return b[h]
              .map((e, i) => {
                let tokens = e.p.map((v) => {
                  let code = abcNote(v, flat),
                    base = code.replace(/[_^]/, ""),
                    acc = code === base ? "" : code[0];
                  let keyAcc =
                    scales[m.key]
                      .split(" ")
                      .find((v) =>
                        v.toUpperCase().endsWith(base[0].toUpperCase()),
                      )
                      ?.match(/[_^]/)?.[0] || "";
                  code =
                    ((active[base] ?? keyAcc) === acc ? "" : acc || "=") + base;
                  active[base] = acc;
                  return code;
                });
                let sym =
                  tokens.length > 1
                    ? "[" + tokens.join("") + "]"
                    : tokens[0] || "z";
                let trip =
                  b[h].length === 12 && b[h].every((e) => e.duration === 4);
                let d = e.run ? 1 : trip ? 2 : e.duration / 3;
                let fraction =
                  d === 1
                    ? ""
                    : d === 0.5
                      ? "/2"
                      : Number.isInteger(d)
                        ? d
                        : Math.round(d * 6) + "/6";
                const marks = eventMarks(
                  m.n,
                  h,
                  barIdx,
                  bars.length,
                  e,
                  i,
                  b[h],
                  isAccomp,
                );
                const deco =
                  (marks.dyn ? "!" + marks.dyn + "!" : "") +
                  (marks.fermata ? "!fermata!" : "") +
                  (marks.accent ? "!>!" : "") +
                  (marks.staccato ? "." : "");
                const openSlur = slurs.opens.has(i) ? "(" : "";
                const closeSlur = slurs.closes.has(i) ? ")" : "";
                return (
                  (e.run
                    ? i === 1
                      ? " (" + e.run + ":8:" + e.run
                      : ""
                    : trip && i % 3 === 0
                      ? " (3"
                      : !trip && e.tick % 12 === 0
                        ? " "
                        : "") +
                  openSlur +
                  deco +
                  sym +
                  fraction +
                  closeSlur
                );
              })
              .join("");
          })
          .join(" | ");
        abcText +=
          "V:" +
          (h === 0 ? "R" : "L") +
          " clef=" +
          clef +
          "\n" +
          voice +
          " |\n";
        if ($("#letters").checked && pitches.length) {
          for (let k = 0; k < Math.max(...events.map((e) => e.p.length)); k++) {
            abcText +=
              "w: " +
              lists[h]
                .map((e) => (e.p[k] ? spell(e.p[k], flat) : "*"))
                .join(" ") +
              "\n";
          }
        }
      }
      let width = Math.max(
        innerWidth < 620 ? 330 : staff.clientWidth > 900 ? 900 : 640,
        Math.max(...lists.map((l) => l.length)) * 35 + 110,
      );
      mount.style.minWidth =
        Math.min(
          width,
          Math.max(
            staff.clientWidth,
            Math.max(...lists.map((l) => l.length)) * 27 + 80,
          ),
        ) + "px";
      abc.renderAbc(mount, abcText, {
        responsive: "resize",
        staffwidth: width,
        add_classes: true,
        paddingtop: 5,
        paddingbottom: 6,
        paddingleft: 10,
        paddingright: 12,
        format: { vocalfont: "Arial 14 bold", staffsep: 62 },
      });
      mount.querySelectorAll('svg[aria-label="Sheet Music"]').forEach((svg) => {
        svg.setAttribute("aria-label", t("sheetMusic"));
      });
      for (let h = 0; h < 2; h++) {
        let elems = mount.querySelectorAll(".abcjs-note.abcjs-v" + h);
        elems.forEach((g, i) => {
          let event = lists[h][i];
          if (!event) return;
          event.el = g;
          g.dataset.measure = first + Math.floor(event.position / len) + 1;
          g.onclick = () => {
            player.seek(event.position, () => strike(event, 0.65));
          };
          g.setAttribute(
            "aria-label",
            handName()[h] + " " + event.p.map(named).join(" "),
          );
        });
      }
      j += group.length;
    }
    markBar();
  }
  function select(a, b) {
    silence();
    first = a;
    last = b;
    offset = first;
    load();
    draw();
  }
  from.onchange = () => select(+from.value, Math.max(+from.value, last));
  to.onchange = () => select(Math.min(first, +to.value), +to.value);
  $("#letters").onchange = () => {
    silence();
    draw();
  };
  $("#focus").onclick = () => {
    let on = $(".system").closest(".reader").classList.toggle("expanded");
    $("#focus").textContent = t(on ? "exitView" : "expandScore");
    document.body.classList.toggle("focused", on);
    draw();
  };
  $("#prev").onclick = () => {
    player.seek((Math.max(first, offset - visible) - first) * len);
  };
  $("#next").onclick = () => {
    player.seek((offset + visible - first) * len);
  };
  $("#showAll").onclick = () => {
    select(0, bars.length - 1);
    staff.closest(".reader").scrollIntoView();
  };
  $("#passage").onclick = () => select(start, end);

  if (m.n === 30)
    $(".hint").textContent +=
      t("trillHint");
  const pedaled = [
    4, 12, 14, 16, 17, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 36,
    44, 45,
  ].includes(m.n);
  const nocturne = [29, 30].includes(m.n);
  const short = [7, 10, 11, 15].includes(m.n);
  const pedal = $("#sustain");
  const style = $("#expression");
  pedal.checked = db.pedal?.[m.id] ?? pedaled;
  if (pedaled) {
    pedal.closest("label").title = t("pedalRecommended");
  }
  style.checked = db.expression ?? true;
  function saveSound() {
    db.pedal ??= {};
    db.pedal[m.id] = pedal.checked;
    db.expression = style.checked;
    localStorage.pianora = JSON.stringify(db);
    const wasRunning = running;
    if (swing) load();
    if (wasRunning) wasRunning();
  }
  pedal.onchange = style.onchange = saveSound;
  hands.onchange = () => {
    if (running) running();
  };
  if (version) {
    version.onchange = () => {
      silence();
      bars = buildBars();
      load();
      draw();
    };
  }
  function strike(e, d, when = audio().currentTime, h = 0, i = 0, elapsed = 0) {
    const expressive = style.checked;
    const seconds = 60 / (db.speed * 12 * m.beatSize);
    const phase = e.tick + elapsed;
    const pedalSpan =
      (nocturne && i < 4) || m.n === 24
        ? 12
        : m.n === 31 || m.n === 14
          ? 18
          : m.n === 27
            ? 24
            : m.n === 16
              ? 36
              : len === 48
                ? 24
                : len;
    const remaining =
      Math.min(len - phase, pedalSpan - (phase % pedalSpan)) * seconds;
    const arc = Math.sin(Math.PI * (((i % 4) + phase / len) / 4));
    const melody = m.n === 25 ? h === 1 : h === 0;
    const dynScale = expressive ? dynamicLevel(m.n, i) : 1;
    const isAccomp = version?.value === "accomp";
    const barLine = bars[i]?.[h] || [];
    const evIdx = barLine.indexOf(e);
    const marks = eventMarks(
      m.n,
      h,
      i,
      bars.length,
      e,
      evIdx >= 0 ? evIdx : 0,
      barLine,
      isAccomp,
    );
    const slurs = expressive ? barSlurs(m.n, h, barLine, isAccomp) : null;
    const slurEnd = slurs?.closes.has(evIdx) ?? false;
    const slurOpen = slurs?.opens.has(evIdx) ?? false;
    const inSlur =
      slurs &&
      evIdx >= 0 &&
      ([...slurs.opens].some((o) => o <= evIdx) &&
        [...slurs.closes].some((c) => c >= evIdx));
    const accentBoost = expressive && marks.accent ? 1.28 : 1;
    const slurTaper = expressive && slurEnd && !slurOpen ? 0.88 : 1;
    const curve = expressive
      ? (0.79 + 0.26 * arc) *
        dynScale *
        accentBoost *
        slurTaper *
        (nocturne && i >= 2 && i < 4 ? 0.76 : 1)
      : 1;
    const bass = e.tick % pedalSpan === 0 && h === 1;
    e.p.forEach((v, k) => {
      const upper = melody && k === e.p.length - 1;
      const weight = expressive
        ? upper
          ? 1
          : bass
            ? 0.84
            : melody
              ? 0.67
              : 0.58
        : 0.83;
      const level = Math.min(1.35, (curve * weight) / Math.pow(e.p.length, 0.25));
      const isStaccato = expressive && (short || marks.staccato);
      const held = isStaccato
        ? d * 0.42
        : expressive && slurEnd
          ? d * 0.82
          : expressive && inSlur
            ? d + Math.min(0.11, d * 0.18)
            : d + Math.min(0.075, d * 0.12);
      const baseSustain =
        pedal.checked && !isStaccato ? Math.max(held, remaining) : held;
      const sustain =
        expressive && marks.fermata ? baseSustain * 1.75 : baseSustain;
      const release =
        expressive && marks.fermata
          ? 1.15
          : isStaccato
            ? 0.09
            : pedal.checked
              ? v < 55
                ? 0.82
                : 0.55
              : v < 48
                ? 0.33
                : 0.19;
      sound(v, sustain, level, when, release, true);
    });
    timers.push(
      setTimeout(
        () => highlight(e, d),
        Math.max(0, when - audio().currentTime) * 1000,
      ),
    );
  }
  function highlight(e, d) {
    let el = e.el;
    if (!el) return;
    el.classList.add("playing");
    let bounds = el.getBoundingClientRect(),
      system = el.closest(".system");
    let box = system.getBoundingClientRect();
    if (bounds.right > box.right || bounds.left < box.left)
      system.scrollLeft += bounds.left - box.left - 30;
    if (box.top < 60 || box.bottom > innerHeight)
      system.scrollIntoView({ block: "center" });
    timers.push(setTimeout(() => el.classList.remove("playing"), d * 940));
  }

  const player = transport(play, db, 12 * m.beatSize, (position) => {
    const bar = Math.min(last, first + Math.floor(position / len));
    if (bar < offset || bar >= offset + visible) {
      offset = first + Math.floor((bar - first) / visible) * visible;
      draw();
    }
    currentBar = bar;
    markBar();
    return t("barPosition", { number: bar + 1, total: bars.length });
  });
  const swing = [32, 33, 35, 37, 39, 40, 43, 46].includes(m.n);
  function load() {
    let items = [];
    for (let i = first; i <= last; i++) {
      bars[i].forEach((line, h) =>
        line.forEach((e) => {
          const swingShift =
            swing && style.checked && e.tick % 12 === 6 ? 1.8 : 0;
          const swingDur =
            swing && style.checked && e.tick % 12 === 0 && e.duration === 6
              ? 7.8
              : swing && style.checked && e.tick % 12 === 6 && e.duration === 6
                ? 4.2
                : e.duration;
          e.position = (i - first) * len + e.tick + swingShift;
          if (e.p.length)
            items.push({
              at: e.position,
              duration: swingDur,
              fire: (d, t, elapsed) => {
                if (!hands.selectedIndex || hands.selectedIndex === h + 1)
                  strike(e, d, t, h, i, elapsed);
              },
            });
        }),
      );
    }
    player.load(items, (last - first + 1) * len);
  }
  load();
  draw();
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.querySelector(".expanded #focus")?.click();
});
