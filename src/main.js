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
import { setLanguage, t, keyName, typeName, levelName, localizeModules } from "./i18n";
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
setLanguage(db.language);
localizeModules(modules);
document.title = t("pageTitle");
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
  genreFilter = "all",
  q = "",
  mode = "path",
  active,
  idx,
  met,
  back = 0,
  fullScoreTarget;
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
  '" aria-label="' +
  t("bookmark", { title: m.title }) +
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
    const playing = play.textContent === t("pause");
    button.textContent = playing ? t("pause") : t("play");
    button.setAttribute(
      "aria-label",
      playing ? t("pausePlayback") : t("playPlayback"),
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
  const openFullScore = fullScoreTarget === location.hash;
  fullScoreTarget = undefined;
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
      ["path", "route", t("path")],
      ["pieces", "music", t("pieces")],
    ]
      .map(
        ([key, i, t]) =>
          `<a href="#${key}" class="${mode === key ? "current" : ""}">${icon(i)}${t}</a>`,
      )
      .join(
        "",
      )}</nav><div class="tools"><button data-tool="tempo" title="${t("metronome")}">${icon("metronome")}<span>${t("metronome")}</span></button><label class="language-control"><span class="sr-only">${t("language")}</span><select data-language aria-label="${t("language")}"><option value="en" ${db.language !== "hu" ? "selected" : ""}>English</option><option value="hu" ${db.language === "hu" ? "selected" : ""}>Magyar</option></select></label><button data-theme-toggle aria-label="${t("darkMode")}" title="${t("darkMode")}" aria-pressed="${document.documentElement.dataset.theme === "dark"}">${icon(document.documentElement.dataset.theme === "dark" ? "sun" : "moon")}</button><a aria-label="${t("saved")}" title="${t("saved")}" class="${mode === "saved" ? "current" : ""}" href="#saved">${icon("bookmark")}</a></div></div>`;
  if (active && !active.steps[idx]) idx = 0;
  if (active) lesson();
  else home();
  paint();
  updateTempo();
  window.scrollTo(0, active ? 0 : back);
  if (openFullScore) $("#showAll").click();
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
    `<div class="wrap home">${path ? `<section class="hero"><div class="eyebrow"><b></b>${t(last || passed ? "continueLearning" : "startHere")}</div><h1>${next.title}</h1><p>${next.desc}</p><a class="primary" href="${url(next, db.cursor?.[next.id] ?? resume(next))}">${t(done(next).length || last === next ? "continue" : "startLearning")} ${icon("arrow-right")}</a></section>` : `<h1>${t(saved ? "saved" : "pieces")}</h1><p>${t(saved ? "savedDescription" : "piecesDescription")}</p>`}
<div class="columns"><div><div class="heading">${path ? "<h2>" + t("path") + "</h2>" : '<label class="search">' + icon("search") + '<input placeholder="' + t("searchPlaceholder") + '" aria-label="' + t("search") + '" /></label>'}<label class="select"><select data-genre aria-label="${t("allStyles")}"><option value="all">${t("allStyles")}</option><option value="classical">${t("classical")}</option><option value="jazz">${t("jazz")}</option></select>${icon("chevron-down")}</label><label class="select"><select data-level aria-label="${t("difficulty")}"><option value="-1">${t("allLevels")}</option>${levels.map((x, i) => '<option value="' + i + '">' + levelName(i, x) + "</option>").join("")}</select>${icon("chevron-down")}</label></div><div id="list"></div></div>
<aside><section class="box progress"><h3>${t("progress")}</h3><div class="stats"><div class="ring" style="--pct:${percent}%"><b>${percent}%</b></div><div><strong>${finished} <small>${t("of", { count: pool.length })}</small></strong><p>${t(mode === "pieces" ? "piecesCompleted" : "modulesCompleted")}</p></div></div><div class="metric">${icon("check")}${t("lessonsCompleted")} <b>${passed}</b></div><div class="metric">${icon("music")}${t("piecesLearned")} <b>${pool.filter((m) => m.n && complete(m)).length}</b></div></section>
<section class="box practice"><h3>${t("practiceTools")}</h3>${[
      ["keys", "keyboard-music", t("virtualPiano")],
      ["tempo", "metronome", t("metronome")],
      ["guide", "book-open", t("noteGuide")],
    ]
      .map(
        ([k, i, t]) =>
          `<button data-tool="${k}">${icon(i)}${t}${icon("chevron-right")}</button>`,
      )
      .join("")}</section></aside></div></div>`;
  function list() {
    let html = "";
    const neededScales =
      genreFilter === "all"
        ? null
        : new Set(
            modules
              .filter((m) => m.n && m.genre === genreFilter)
              .flatMap((m) => m.deps),
          );
    levels.forEach((name, l) => {
      let ms = pool.filter(
        (m) =>
          m.level === l &&
          (genreFilter === "all" ||
            (m.n
              ? m.genre === genreFilter
              : m.type === "Scale"
                ? neededScales.has(m.id)
                : true)) &&
          [m.title, m.key, keyName(m.key), m.desc, m.genre].join(" ").toLowerCase().includes(q),
      );
      if (!ms.length || (filter >= 0 && filter !== l)) return;
      html += `<section class="level"><div class="levelhead"><small>${t("level", { number: l + 1 })}</small><b>${levelName(l, name)}</b><span>${ms.filter(complete).length} / ${ms.length}</span></div><div class="rows">${ms.map((m) => `<div class="row ${path && m === next ? "next" : ""} ${complete(m) ? "complete" : ""}">${path ? '<div class="marker">' + (complete(m) ? icon("check") : "") + "</div>" : ""}<article><a href="${url(m)}">${tile(m)}<div class="info"><div><strong>${m.title}</strong>${path ? '<em class="' + m.type + '">' + typeName(m.type) + "</em>" : ""}${m.genre === "jazz" ? '<em class="Jazz">' + t("jazz") + "</em>" : ""}</div><p>${m.n ? m.desc + " · " + keyName(m.key) : t("lessonsCount", { count: m.steps.length, minutes: m.steps.length * 4 })}</p>${done(m).length ? bar((done(m).length * 100) / m.steps.length) : ""}</div>${m.n ? "<small>" + t("sectionsCount", { count: m.steps.length / 4 }) + "</small>" : ""}</a>${mark(m)}<a class="go" aria-label="${t("open", { title: m.title })}" href="${url(m)}">${icon("chevron-right")}</a></article></div>`).join("")}</div></section>`;
    });
    $("#list").innerHTML =
      html ||
      '<p class="box">' +
        (saved && !pool.length
          ? t("savedEmpty")
          : t("noMatches")) +
        "</p>";
    paint();
  }
  $("main select[data-level]").value = filter;
  $("main select[data-level]").onchange = (e) => {
    filter = +e.target.value;
    list();
  };
  $("main select[data-genre]").value = genreFilter;
  $("main select[data-genre]").onchange = (e) => {
    genreFilter = e.target.value;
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
    `<div class="wrap lesson"><a class="back" href="#${mode}">${icon("arrow-left")}${t(mode === "path" ? "path" : mode === "saved" ? "saved" : "pieces")}</a><div class="title">${tile(m)}<div><h2>${m.title} ${mark(m)}</h2><p>${m.n ? m.desc + " · " + keyName(m.key) + " · " : ""}${levelName(m.level, levels[m.level])}</p></div></div>
<div class="study"><aside class="box outline"><h3>${t(m.n ? "pieceSections" : "lessons")} <small>${done(m).length} / ${m.steps.length}</small></h3>${bar((done(m).length * 100) / m.steps.length)}
${m.steps.map((t, i) => `${m.n && i % 4 === 0 ? `<a class="section" href="${url(m, i)}">${t.part + 1}. ${t.section} ${icon("chevron-down")}</a>` : ""}${!m.n || t.part === s.part ? `<a class="step ${idx === i ? "selected" : ""}" href="${url(m, i)}"><span>${done(m).includes(i) ? icon("check") : m.n ? (i % 4) + 1 : i + 1}</span>${t.title}</a>` : ""}`).join("")}
${m.n ? '<button class="secondary" id="openScore">' + icon("book-open") + t("openScore") + "</button>" : ""}</aside>
<section class="box content"><div class="eyebrow">${m.n ? t("section", { number: s.part + 1 }) + " · " + s.section : t("lesson", { number: idx + 1, total: m.steps.length })}</div><h2>${s.title}</h2>
<div class="deps">${t("buildsOn")} ${idx ? '<a href="' + url(m, idx - 1) + '">' + (s.prep ? t("section", { number: s.part }) : t("previousStep")) + "</a>" : ""}${deps.map((id) => '<a href="' + url(byId(id)) + '">' + (complete(byId(id)) ? "✓ " : "") + byId(id).title + "</a>").join("") || (!idx ? t("noPrerequisites") : "")}</div>
${s.score ? '<p class="location">' + (idx === m.steps.length - 1 ? t("allSections") : s.region) + "</p>" : ""}${m.n ? rangeNote(m, s, db) : ""}<p class="instruction">${s.text}</p>${m.n && s.score && s.part === 0 && s.text !== m.tip ? "<p>" + m.tip + "</p>" : ""}
${s.notes && !s.score ? notation(s, m) : ""}${s.score ? reader(m, s) : ""}
<div class="actions">${idx ? '<a class="secondary" href="' + url(m, idx - 1) + '">' + icon("chevron-left") + t("back") + "</a>" : ""}${checked ? '<button id="undo">' + t("undo") + "</button>" : ""}<a id="finish" class="primary" href="${dest}">${t(checked ? "next" : idx === m.steps.length - 1 ? "finish" : "completeContinue")}${icon("arrow-right")}</a></div></section></div></div>`;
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
      else {
        fullScoreTarget = url(m, s.part * 4 + 2);
        location.hash = fullScoreTarget;
      }
    };
  if (document.querySelector("#low"))
    document.querySelector("#low").onchange = (e) => {
      db.low = +e.target.value;
      save();
      draw();
    };
  if ($("#letters")) $("#letters").checked = db.letters ?? true;
  setupMusic(s, m, db);
  setupFloatingPlay();
  if (m.n) {
    const field = document.querySelector("[data-bpm]");
    if (field) {
      const reset = document.createElement("button");
      reset.textContent = t("defaultTempo", { tempo: m.tempo });
      reset.title = t("restoreTempo");
      reset.onclick = () => changeTempo(m.tempo);
      field.parentElement.after(reset);
      field.before(m.beatSize === 1.5 && !s.prep ? "♩. = " : "♩ = ");
      field.parentElement.title =
        m.beatSize === 1.5 && !s.prep
          ? t("dottedTempo")
          : t("quarterTempo");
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
    x.textContent = t(met ? "stopClick" : "metronome");
    x.classList.toggle("running", !!met);
  });
  let top = document.querySelector("header .tools button span");
  top.textContent = met ? t("bpmStop", { speed: db.speed }) : t("metronome");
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
  let playing = document.querySelector("#play,#hear")?.textContent === t("pause");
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
function capturePractice() {
  const root = document.querySelector(".notation");
  if (!root) return { scroll: scrollY };
  return {
    scroll: scrollY,
    expanded: root.classList.contains("expanded"),
    expandedScroll: root.scrollTop,
    playing: root.querySelector("#play,#hear")?.textContent === t("pause"),
    position: root.querySelector(".transport input")?.value,
    from: root.querySelector("#from")?.value,
    to: root.querySelector("#to")?.value,
    hands: root.querySelector("#hands")?.selectedIndex,
    letters: root.querySelector("#letters")?.checked,
    loop: root.querySelector("#loop")?.checked,
  };
}
function restorePractice(state) {
  const root = document.querySelector(".notation");
  if (root) {
    const change = (selector, property, value) => {
      const element = root.querySelector(selector);
      if (!element || value === undefined || element[property] === value) return;
      element[property] = value;
      element.dispatchEvent(new Event("change", { bubbles: true }));
    };
    change("#letters", "checked", state.letters);
    change("#to", "value", state.to);
    change("#from", "value", state.from);
    change("#hands", "selectedIndex", state.hands);
    change("#loop", "checked", state.loop);
    if (state.expanded) root.querySelector("#focus").click();
    const slider = root.querySelector(".transport input");
    if (slider && state.position !== undefined) {
      slider.value = state.position;
      slider.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (state.playing) root.querySelector("#play,#hear").click();
    if (state.expanded) root.scrollTop = state.expandedScroll;
  }
  window.scrollTo(0, state.scroll);
}
document.addEventListener("change", (e) => {
  if (e.target.hasAttribute("data-bpm")) changeTempo(e.target.value);
  if (e.target.id === "letters") {
    db.letters = e.target.checked;
    save();
  }
  if (e.target.hasAttribute("data-language")) {
    const practice = capturePractice();
    db.language = e.target.value;
    save();
    setLanguage(db.language);
    localizeModules(modules);
    document.title = t("pageTitle");
    draw();
    restorePractice(practice);
  }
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
    `<div class="heading"><h2>${t({ keys: "virtualPiano", guide: "noteGuide", tempo: "metronome" }[k])}</h2><button aria-label="${t("close")}">${icon("x")}</button></div>` +
    (k === "tempo"
      ? `<div class="tempo"><p>${t("keepClick")}</p><h1>${db.speed} BPM</h1><input aria-label="${t("beatsPerMinute")}" type="range" min="30" max="200" value="${db.speed}">${metronomeVolumeControl()}<button class="primary">${t("start")}</button></div>`
      : k === "keys"
        ? keyboard(48, 83)
        : `<p>${t("guideIntro")}</p><h3>${t("trebleClef")}</h3><p>${t("lines")} · E G B D F<br>${t("spaces")} · F A C E</p><h3>${t("bassClef")}</h3><p>${t("lines")} · G B D F A<br>${t("spaces")} · A C E G</p><p>${t("accidentals")}</p>`);
  dialog.querySelector("button").onclick = () => dialog.close();
  if (k === "tempo") {
    let btn = dialog.querySelector(".primary");
    function updateButton() {
      btn.textContent = t(met ? "stop" : "start");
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
