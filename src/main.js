import "@fontsource-variable/dm-sans";
import "@fontsource-variable/lora";
import "./style.css";
import {
  createIcons,
  Piano,
  Music,
  BookOpen,
  Bookmark,
  Route,
  Metronome,
  KeyboardMusic,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  Check,
  X,
  Search,
  Play,
  Pause,
  Layers,
  AudioLines,
  Library,
  GraduationCap,
  Clock,
  ChartNoAxesColumnIncreasing,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ListMusic,
  BookOpenText,
  Target,
  Moon,
  Sun,
} from "lucide";
import { modules, levels } from "./course";
import { byId } from "./lessons";
import {
  rangeNote,
  notation,
  keyboard,
  reader,
  setupMusic,
  silence,
  setClick,
  metronomeVolumeControl,
} from "./music";
import { setClickVolume, setPlaybackVolume } from "./instrument";
const icons = {
  Piano,
  Music,
  BookOpen,
  Bookmark,
  Route,
  Metronome,
  KeyboardMusic,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  Check,
  X,
  Search,
  Play,
  Pause,
  Layers,
  AudioLines,
  Library,
  GraduationCap,
  Clock,
  ChartNoAxesColumnIncreasing,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ListMusic,
  BookOpenText,
  Target,
  Moon,
  Sun,
};
const icon = (name) => '<i data-lucide="' + name + '"></i>';
const $ = (s) => document.querySelector(s),
  paint = () => createIcons({ icons });
const db = JSON.parse(
  localStorage.pianora || '{"done":{},"saved":[],"last":{},"speed":60}',
);
const save = () => (localStorage.pianora = JSON.stringify(db));
db.metronomeVolume ??= 100;
db.playbackVolume ??= 100;
setClickVolume(db.metronomeVolume / 100);
setPlaybackVolume(db.playbackVolume / 100);
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
function applyTheme() {
  const dark = (db.theme || (systemTheme.matches ? "dark" : "light")) === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const button = document.querySelector("[data-theme-toggle]");
  if (button) {
    button.setAttribute("aria-pressed", String(dark));
    button.innerHTML = icon(dark ? "sun" : "moon");
    paint();
  }
}
systemTheme.addEventListener("change", () => {
  if (!db.theme) applyTheme();
});
applyTheme();
let filter = -1,
  q = "",
  mode = "path",
  active,
  idx,
  met,
  back = 0;
const done = (m) => db.done[m.id] || [],
  complete = (m) => done(m).length === m.steps.length;
const resume = (m) =>
  Math.max(
    0,
    m.steps.findIndex((s, i) => !done(m).includes(i)),
  );
const url = (m, i = resume(m)) => "#" + mode + "/" + m.id + "/" + i;
const tag = (m) =>
  m.type === "Piece"
    ? "music"
    : m.type === "Scale"
      ? "audio-lines"
      : m.id === "intro"
        ? "piano"
        : "book-open";
const tile = (m) =>
  '<span class="tile ' + m.type + '">' + icon(tag(m)) + "</span>";
const mark = (m) =>
  '<button class="mark ' +
  (db.saved.includes(m.id) ? "on" : "") +
  '" data-save="' +
  m.id +
  '" aria-label="Bookmark ' +
  m.title +
  '" aria-pressed="' +
  db.saved.includes(m.id) +
  '">' +
  icon("bookmark") +
  "</button>";
const bar = (p) =>
  '<div class="bar"><span style="width:' + p + '%"></span></div>';
let floatingPlay, playVisibility, playState;
function clearFloatingPlay() {
  playVisibility?.disconnect();
  playState?.disconnect();
  floatingPlay?.remove();
}
function setupFloatingPlay() {
  const play = document.querySelector("#play,#hear");
  if (!play) return;
  const button = document.createElement("button");
  floatingPlay = button;
  button.type = "button";
  button.className = "floating-play";
  button.hidden = true;
  button.onclick = () => play.click();
  const update = () => {
    const playing = play.textContent === "Pause";
    button.textContent = playing ? "Pause" : "Play";
    button.setAttribute(
      "aria-label",
      playing ? "Pause playback" : "Play playback",
    );
  };
  update();
  document.body.append(button);
  playState = new MutationObserver(update);
  playState.observe(play, {
    childList: true,
    characterData: true,
    subtree: true,
  });
  playVisibility = new IntersectionObserver(([entry]) => {
    button.hidden = entry.isIntersecting;
  });
  playVisibility.observe(play);
}
function draw() {
  clearFloatingPlay();
  document.body.classList.remove("focused");
  silence();
  let [view, id, n] = location.hash.slice(1).split("/");
  mode = view || "path";
  active = byId(id);
  db.practiceTempo ??= {};
  db.freeTempo ??= db.speed;
  db.speed = active?.n ? (db.practiceTempo[id] ?? active.tempo) : db.freeTempo;
  if (met) setClick(db.speed);
  idx = +n || 0;
  $("header").innerHTML =
    `<div class="wrap"><a class="brand" href="#path"><svg viewBox="0 0 42 42" width="38"><rect width="42" height="42" rx="11" fill="currentColor"/><path d="M8 11H34V31H8Z" fill="white"/><path stroke="currentColor" d="M14.5 10V32M21 10V32M27.5 10V32"/><path stroke="currentColor" stroke-width="4" d="M14.5 10V23M21 10V23"/></svg>Pianora</a><nav>${[
      ["path", "route", "Learning path"],
      ["pieces", "music", "Classical pieces"],
    ]
      .map(
        ([key, i, t]) =>
          `<a href="#${key}" class="${mode === key ? "current" : ""}">${icon(i)}${t}</a>`,
      )
      .join(
        "",
      )}</nav><div class="tools"><button data-tool="tempo" title="Metronome">${icon("metronome")}<span>Metronome</span></button><button data-theme-toggle aria-label="Dark mode" title="Dark mode" aria-pressed="${document.documentElement.dataset.theme === "dark"}">${icon(document.documentElement.dataset.theme === "dark" ? "sun" : "moon")}</button><a aria-label="Saved modules" title="Saved modules" class="${mode === "saved" ? "current" : ""}" href="#saved">${icon("bookmark")}</a></div></div>`;
  if (active && !active.steps[idx]) idx = 0;
  if (active) lesson();
  else home();
  paint();
  updateTempo();
  window.scrollTo(0, active ? 0 : back);
}
function home() {
  let path = mode === "path",
    saved = mode === "saved",
    pool = modules.filter(
      (m) => path || (saved ? db.saved.includes(m.id) : m.n),
    );
  let next = pool.find((m) => !complete(m)) || pool[0],
    last = byId(db.last[mode]);
  if (last && pool.includes(last) && !complete(last)) next = last;
  let finished = pool.filter(complete).length,
    total = pool.reduce((a, m) => a + m.steps.length, 0),
    passed = pool.reduce((a, m) => a + done(m).length, 0),
    percent = Math.round((passed * 100) / (total || 1));
  $("main").innerHTML =
    `<div class="wrap home">${path ? `<section class="hero"><div class="eyebrow"><b></b>${last || passed ? "CONTINUE LEARNING" : "START HERE"}</div><h1>${next.title}</h1><p>${next.desc}</p><a class="primary" href="${url(next, db.cursor?.[next.id] ?? resume(next))}">${done(next).length || last === next ? "Continue" : "Start learning"} ${icon("arrow-right")}</a></section>` : `<h1>${saved ? "Saved modules" : "Classical pieces"}</h1><p>${saved ? "Your bookmarked lessons and scores." : "Explore all 31 pieces and studies, from your first melody to Clair de lune."}</p>`}
<div class="columns"><div><div class="heading">${path ? "<h2>Learning path</h2>" : '<label class="search">' + icon("search") + '<input placeholder="Search title, composer or key" aria-label="Search" /></label>'}<label class="select"><select aria-label="Difficulty"><option value="-1">All levels</option>${levels.map((x, i) => '<option value="' + i + '">' + x + "</option>").join("")}</select>${icon("chevron-down")}</label></div><div id="list"></div></div>
<aside><section class="box progress"><h3>Your progress</h3><div class="stats"><div class="ring" style="--pct:${percent}%"><b>${percent}%</b></div><div><strong>${finished} <small>of ${pool.length}</small></strong><p>${mode === "pieces" ? "Pieces" : "Modules"} completed</p></div></div><div class="metric">${icon("check")}Lessons completed <b>${passed}</b></div><div class="metric">${icon("music")}Pieces learned <b>${pool.filter((m) => m.n && complete(m)).length}</b></div></section>
<section class="box practice"><h3>Practice tools</h3>${[
      ["keys", "keyboard-music", "Virtual piano"],
      ["tempo", "metronome", "Metronome"],
      ["guide", "book-open", "Note guide"],
    ]
      .map(
        ([k, i, t]) =>
          `<button data-tool="${k}">${icon(i)}${t}${icon("chevron-right")}</button>`,
      )
      .join("")}</section></aside></div></div>`;
  function list() {
    let html = "";
    levels.forEach((name, l) => {
      let ms = pool.filter(
        (m) =>
          m.level === l &&
          [m.title, m.key, m.desc].join(" ").toLowerCase().includes(q),
      );
      if (!ms.length || (filter >= 0 && filter !== l)) return;
      html += `<section class="level"><div class="levelhead"><small>Level ${l + 1}</small><b>${name}</b><span>${ms.filter(complete).length} / ${ms.length}</span></div><div class="rows">${ms.map((m) => `<div class="row ${path && m === next ? "next" : ""} ${complete(m) ? "complete" : ""}">${path ? '<div class="marker">' + (complete(m) ? icon("check") : "") + "</div>" : ""}<article><a href="${url(m)}">${tile(m)}<div class="info"><div><strong>${m.title}</strong>${path ? '<em class="' + m.type + '">' + m.type + "</em>" : ""}</div><p>${m.n ? m.desc + " · " + m.key : m.steps.length + " lessons · " + m.steps.length * 4 + " min"}</p>${done(m).length ? bar((done(m).length * 100) / m.steps.length) : ""}</div>${m.n ? "<small>" + m.steps.length / 3 + " sections</small>" : ""}</a>${mark(m)}<a class="go" aria-label="Open ${m.title}" href="${url(m)}">${icon("chevron-right")}</a></article></div>`).join("")}</div></section>`;
    });
    $("#list").innerHTML =
      html ||
      '<p class="box">' +
        (saved && !pool.length
          ? "Use the bookmark icon on any module to save it here."
          : "No matches. Try another level or title.") +
        "</p>";
    paint();
  }
  $("select").value = filter;
  $("select").onchange = (e) => {
    filter = +e.target.value;
    list();
  };
  if ($("input")) {
    $("input").value = q;
    $("input").oninput = (e) => {
      q = e.target.value.toLowerCase();
      list();
    };
  }
  list();
}
function lesson() {
  let m = active,
    s = m.steps[idx],
    checked = done(m).includes(idx),
    deps = s.deps || m.deps,
    arr = modules.filter((x) =>
      mode === "pieces"
        ? x.n
        : mode === "saved"
          ? db.saved.includes(x.id)
          : true,
    ),
    next = arr[arr.indexOf(m) + 1];
  let dest =
    idx < m.steps.length - 1 ? url(m, idx + 1) : next ? url(next) : "#" + mode;
  $("main").innerHTML =
    `<div class="wrap lesson"><a class="back" href="#${mode}">${icon("arrow-left")}${mode === "path" ? "Learning path" : mode === "saved" ? "Saved modules" : "Classical pieces"}</a><div class="title">${tile(m)}<div><h2>${m.title} ${mark(m)}</h2><p>${m.n ? m.desc + " · " + m.key + " · " : ""}${levels[m.level]}</p></div></div>
<div class="study"><aside class="box outline"><h3>${m.n ? "Piece sections" : "Lessons"} <small>${done(m).length} / ${m.steps.length}</small></h3>${bar((done(m).length * 100) / m.steps.length)}
${m.steps.map((t, i) => `${m.n && i % 3 === 0 ? `<a class="section" href="${url(m, i)}">${t.part + 1}. ${t.section} ${icon("chevron-down")}</a>` : ""}${!m.n || t.part === s.part ? `<a class="step ${idx === i ? "selected" : ""}" href="${url(m, i)}"><span>${done(m).includes(i) ? icon("check") : m.n ? (i % 3) + 1 : i + 1}</span>${t.title}</a>` : ""}`).join("")}
${m.n ? '<button class="secondary" id="openScore">' + icon("book-open") + "Open score</button>" : ""}</aside>
<section class="box content"><div class="eyebrow">${m.n ? "Section " + (s.part + 1) + " · " + s.section : "Lesson " + (idx + 1) + " of " + m.steps.length}</div><h2>${s.title}</h2>
<div class="deps">Builds on ${idx ? '<a href="' + url(m, idx - 1) + '">' + (s.prep ? "Section " + s.part : "Previous step") + "</a>" : ""}${deps.map((id) => '<a href="' + url(byId(id)) + '">' + (complete(byId(id)) ? "✓ " : "") + byId(id).title + "</a>").join("") || (!idx ? "No prerequisites" : "")}</div>
${s.score ? '<p class="location">' + (idx === m.steps.length - 1 ? "All sections" : s.region) + "</p>" : ""}${m.n ? rangeNote(m, s, db) : ""}<p class="instruction">${s.text}</p>${m.n && s.score && s.part === 0 && s.text !== m.tip ? "<p>" + m.tip + "</p>" : ""}
${s.notes && !s.score ? notation(s, m) : ""}${s.score ? reader(m, s) : ""}
<div class="actions">${idx ? '<a class="secondary" href="' + url(m, idx - 1) + '">' + icon("chevron-left") + "Back</a>" : ""}${checked ? '<button id="undo">Undo completion</button>' : ""}<a id="finish" class="primary" href="${dest}">${checked ? "Next" : idx === m.steps.length - 1 ? "Finish module" : "Complete & continue"}${icon("arrow-right")}</a></div></section></div></div>`;
  db.last[mode] = m.id;
  db.cursor ??= {};
  db.cursor[m.id] = idx;
  save();
  $("#finish").onclick = () => {
    if (!checked) {
      db.done[m.id] = [...done(m), idx];
      db.cursor[m.id] = resume(m);
      save();
    }
  };
  if ($("#undo"))
    $("#undo").onclick = () => {
      db.done[m.id] = done(m).filter((i) => i !== idx);
      save();
      draw();
    };
  if ($("#openScore"))
    $("#openScore").onclick = () => {
      if (s.score) document.querySelector("#showAll").click();
      else location.hash = url(m, s.part * 3 + 1);
    };
  if (document.querySelector("#low"))
    document.querySelector("#low").onchange = (e) => {
      db.low = +e.target.value;
      save();
      draw();
    };
  setupMusic(s, m, db);
  setupFloatingPlay();
  if (m.n) {
    const field = document.querySelector("[data-bpm]");
    if (field) {
      const reset = document.createElement("button");
      reset.textContent = "Default " + m.tempo;
      reset.title = "Restore the piece’s starting tempo";
      reset.onclick = () => changeTempo(m.tempo);
      field.parentElement.after(reset);
      field.before(m.beatSize === 1.5 && !s.prep ? "♩. = " : "♩ = ");
      field.parentElement.title =
        m.beatSize === 1.5 && !s.prep
          ? "Dotted quarter notes per minute"
          : "Quarter notes per minute";
    }
  }
}
let dialog = $("dialog");
dialog.onclose = () => {
  dialog.innerHTML = "";
};
function updateTempo() {
  document.querySelectorAll("[data-bpm]").forEach((x) => (x.value = db.speed));
  updateVolumes();
  document.querySelectorAll("[data-tick]").forEach((x) => {
    x.textContent = met ? "Stop click" : "Metronome";
    x.classList.toggle("running", !!met);
  });
  let top = document.querySelector("header .tools button span");
  top.textContent = met ? db.speed + " BPM · Stop" : "Metronome";
  top.parentElement.classList.toggle("running", !!met);
}
function updateVolumes() {
  for (const [attribute, value] of [
    ["data-click-volume", db.metronomeVolume],
    ["data-playback-volume", db.playbackVolume],
  ])
    document.querySelectorAll(`[${attribute}]`).forEach((input) => {
      input.value = value;
      input.parentElement.querySelector("output").textContent = value + "%";
    });
}
function changeTempo(speed) {
  let playing = document.querySelector("#play,#hear")?.textContent === "Pause";
  if (playing) silence();
  db.speed = Math.min(
    200,
    Math.max(30, Math.round(+speed || active?.tempo || 60)),
  );
  if (active?.n) db.practiceTempo[active.id] = db.speed;
  else db.freeTempo = db.speed;
  save();
  if (met) setClick(db.speed);
  updateTempo();
  if (playing) document.querySelector("#play,#hear").click();
}
function toggle() {
  met = !met;
  setClick(met ? db.speed : 0, true);
  updateTempo();
}
document.addEventListener("change", (e) => {
  if (e.target.hasAttribute("data-bpm")) changeTempo(e.target.value);
});
document.addEventListener("input", (e) => {
  if (e.target.hasAttribute("data-click-volume")) {
    db.metronomeVolume = Number(e.target.value);
    setClickVolume(db.metronomeVolume / 100);
  } else if (e.target.hasAttribute("data-playback-volume")) {
    db.playbackVolume = Number(e.target.value);
    setPlaybackVolume(db.playbackVolume / 100);
  } else return;
  save();
  updateVolumes();
});
function tool(k) {
  dialog.innerHTML =
    `<div class="heading"><h2>${{ keys: "Virtual piano", guide: "Note guide", tempo: "Metronome" }[k]}</h2><button aria-label="Close">${icon("x")}</button></div>` +
    (k === "tempo"
      ? `<div class="tempo"><p>Close this panel to keep practicing with the click.</p><h1>${db.speed} BPM</h1><input aria-label="Beats per minute" type="range" min="30" max="200" value="${db.speed}">${metronomeVolumeControl}<button class="primary">Start</button></div>`
      : k === "keys"
        ? keyboard(48, 83)
        : `<p>Read from bottom to top. Each line or space moves one letter higher. After G, start again at A.</p><h3>Treble clef</h3><p>Lines · E G B D F<br>Spaces · F A C E</p><h3>Bass clef</h3><p>Lines · G B D F A<br>Spaces · A C E G</p><p>♯ raises one key, ♭ lowers one key and ♮ cancels a sharp or flat. Middle C is C4.</p>`);
  dialog.querySelector("button").onclick = () => dialog.close();
  if (k === "tempo") {
    let btn = dialog.querySelector(".primary");
    function updateButton() {
      btn.textContent = met ? "Stop" : "Start";
    }
    updateButton();
    btn.onclick = () => {
      toggle();
      updateButton();
    };
    dialog.querySelector("input").oninput = (e) => {
      changeTempo(e.target.value);
      dialog.querySelector("h1").textContent = db.speed + " BPM";
    };
    updateVolumes();
  }
  paint();
  dialog.showModal();
}
document.addEventListener("click", (e) => {
  let b = e.target.closest("button,a");
  if (!b) return;
  if (b.hasAttribute("data-theme-toggle")) {
    db.theme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    save();
    applyTheme();
    return;
  }
  if (
    b.hasAttribute("data-tick") ||
    (b.closest("header") && met && b.dataset.tool)
  )
    toggle();
  else if (b.dataset.tool) tool(b.dataset.tool);
  if (b.dataset.save) {
    let id = b.dataset.save;
    db.saved = db.saved.includes(id)
      ? db.saved.filter((x) => x !== id)
      : [...db.saved, id];
    save();
    b.outerHTML = mark(byId(id));
    paint();
    if (mode === "saved" && !active) {
      home();
      paint();
    }
  }
  if (b.closest("#list")) back = scrollY;
  if (b.closest("header")) {
    q = "";
    filter = -1;
    back = 0;
    if (b.hash === location.hash) draw();
  }
});
window.onhashchange = draw;
draw();
