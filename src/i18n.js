import en from "./locales/en";
import hu from "./locales/hu";
import * as content from "./locales/hu-content";
import { chordText } from "./chords";

let language = "en";
const originals = new WeakMap();

export function setLanguage(value) {
  language = value === "hu" ? "hu" : "en";
  document.documentElement.lang = language;
}

export function t(key, values = {}) {
  const message = (language === "hu" ? hu : en)[key];
  if (message === undefined) throw new Error("Missing translation: " + key);
  return message.replace(/\{(\w+)\}/g, (_, name) => values[name]);
}

export function keyName(key) {
  if (language === "en" || !key) return key;
  const [root, ...kind] = key.split(" ");
  const note = root === "B" ? "H" : root === "B♭" ? "B" : root;
  return note + "-" + content.modes[kind.join(" ")];
}

export function typeName(type) {
  return language === "hu" ? content.types[type] : type;
}
export function sourceInfo(value) {
  if (language === "en") return value;
  return content.sourceTerms.reduce(
    (text, [from, to]) => text.replaceAll(from, to),
    value,
  );
}

export function levelName(level, original) {
  return language === "hu" ? content.levels[level] : original;
}

export function localizeModules(modules) {
  for (const m of modules) {
    if (!originals.has(m))
      originals.set(m, {
        title: m.title,
        desc: m.desc,
        tip: m.tip,
        steps: m.steps.map((step) => ({ ...step })),
      });
    const original = originals.get(m);
    m.title = original.title;
    m.desc = original.desc;
    m.tip = original.tip;
    m.steps = original.steps.map((step) => ({ ...step }));
    if (language === "en") continue;
    if (m.n) {
      const [title, detail, tip] = content.pieces[m.n];
      const composer = content.composerNames[m.composer] || m.composer;
      m.title = title;
      m.desc = composer + " · " + detail;
      m.tip = tip;
      m.steps.forEach((step, index) => {
        const part = step.part;
        const section = content.sections[m.n][part];
        step.section = section;
        step.region = [1, 2, 4].includes(m.n)
          ? content.labels.phrase + " " + (part + 1)
          : t("section", { number: part + 1 }) + " · " + section;
        if (index % 4 === 0) {
          const [name, text] = content.skills[part % content.skills.length];
          step.title = content.labels.prepare + " · " + name;
          step.text = text + " " + content.labels.warmup.replace("{key}", keyName(m.key));
        } else if (index % 4 === 1) {
          step.title = step.chordSpec?.arp
            ? content.labels.chordsArp
            : content.labels.chords;
          step.text = chordText(step.chordSpec, "hu");
        } else if (index % 4 === 2) {
          step.title = content.labels.practice;
          step.text =
            content.custom[m.n]?.[part] ||
            content.practiceText[part % 4] ||
            tip;
        } else if (part === content.sections[m.n].length - 1) {
          step.title = content.labels.playWhole;
          step.text = content.reviewLast;
        } else {
          step.title = content.labels.connect;
          step.text =
            content.reviewSection +
            " " +
            (part ? content.labels.transition : content.labels.withoutLetters);
        }
      });
    } else if (content.foundation[m.id]) {
      const data = content.foundation[m.id];
      m.title = data.title;
      m.desc = data.desc;
      m.steps.forEach((step, index) => {
        [step.title, step.text] = data.steps[index];
      });
    } else {
      m.title = keyName(m.key) + " " + content.labels.scale;
      m.desc = content.scaleDescription;
      m.steps.forEach((step, index) => {
        [step.title, step.text] = content.scaleSteps[index];
        if (index === 0 && content.scaleHints[m.key])
          step.text = content.scaleHints[m.key] + " " + step.text;
        if (index === 2 && m.key.includes("melodic"))
          step.text += " " + content.labels.melodicDescent;
      });
    }
  }
}
