const { chromium } = require("playwright"),
  assert = require("node:assert");
const base = require("node:url").pathToFileURL(
  process.cwd() + "/dist/index.html",
).href;
(async () => {
  let b = await chromium.launch({ channel: "msedge", headless: true });
  try {
    let theme = await b.newPage({ viewport: { width: 390, height: 844 } });
    await theme.emulateMedia({ colorScheme: "dark" });
    await theme.goto(base);
    const themeButton = theme.getByRole("button", { name: "Dark mode" });
    assert.equal(await theme.locator("html").getAttribute("data-theme"), "dark");
    assert.equal(await themeButton.getAttribute("aria-pressed"), "true");
    assert.ok(await themeButton.isVisible());
    const favicon = await theme.locator('link[rel="icon"]').getAttribute("href");
    assert.ok(
      require("node:fs").existsSync(
        require("node:url").fileURLToPath(new URL(favicon, base)),
      ),
    );
    await theme.emulateMedia({ colorScheme: "light" });
    await theme.waitForFunction(
      () => document.documentElement.dataset.theme === "light",
    );
    assert.equal(await theme.locator("html").getAttribute("data-theme"), "light");
    await theme.emulateMedia({ colorScheme: "dark" });
    await theme.waitForFunction(
      () => document.documentElement.dataset.theme === "dark",
    );
    await themeButton.click();
    await theme.reload();
    assert.equal(await theme.locator("html").getAttribute("data-theme"), "light");
    await themeButton.click();
    await theme.goto(base + "#path/p1/2");
    assert.equal(await theme.locator("html").getAttribute("data-theme"), "dark");
    assert.equal(
      await theme
        .locator(".system")
        .first()
        .evaluate((el) => getComputedStyle(el).backgroundColor),
      "rgb(247, 249, 244)",
    );
    await theme.locator("[data-tick]").click();
    await themeButton.click();
    assert.equal(await theme.locator("[data-tick]").innerText(), "Stop click");
    await themeButton.click();
    await theme.locator("[data-tick]").click();
    await theme.goto(base + "#path/intro/2");
    assert.equal(
      await theme
        .locator(".piano .white")
        .first()
        .evaluate((el) => getComputedStyle(el).color),
      "rgb(32, 47, 41)",
    );
    await theme.close();

    let volume = await b.newPage({ viewport: { width: 1376, height: 970 } });
    await volume.addInitScript(() => {
      const connect = AudioNode.prototype.connect;
      window.connections = new Map();
      AudioNode.prototype.connect = function (node, ...args) {
        if (!window.connections.has(this)) window.connections.set(this, []);
        window.connections.get(this).push(node);
        if (this instanceof OscillatorNode) window.clickEnvelope = node;
        if (this === window.clickEnvelope) window.clickOutput = node;
        if (this instanceof AudioBufferSourceNode) window.noteEnvelope = node;
        if (this === window.noteEnvelope) window.noteOutput = node;
        return connect.call(this, node, ...args);
      };
    });
    await volume.goto(base + "#path/p1/2");
    const volumeSlider = volume.locator(".controls [data-click-volume]");
    const playbackSlider = volume.locator(".controls [data-playback-volume]");
    const setVolume = async (slider, value) =>
      slider.evaluate((input, next) => {
        input.value = next;
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }, value);
    assert.equal(await volumeSlider.inputValue(), "100");
    assert.equal(await playbackSlider.inputValue(), "100");
    await setVolume(playbackSlider, "35");
    await setVolume(volumeSlider, "0");
    await volume.locator("[data-tick]").click();
    await volume.waitForFunction(() => window.clickOutput);
    assert.equal(await volume.evaluate(() => window.clickOutput.gain.value), 0);
    await volume.locator("#hear").click();
    await volume.waitForFunction(() => window.noteOutput);
    assert.ok(
      await volume.evaluate(() => window.noteOutput !== window.clickOutput),
    );
    assert.ok(
      Math.abs(
        (await volume.evaluate(
          () =>
            window.connections
              .get(window.noteOutput)
              .find((node) => node instanceof GainNode).gain.value,
        )) - 0.35,
      ) < 0.001,
    );
    await setVolume(volumeSlider, "50");
    await volume.waitForFunction(() => window.clickOutput.gain.value === 0.5);
    assert.equal(await volume.evaluate(() => window.clickOutput.gain.value), 0.5);
    await setVolume(playbackSlider, "0");
    await volume.waitForFunction(
      () =>
        window.connections
          .get(window.noteOutput)
          .find((node) => node instanceof GainNode).gain.value === 0,
    );
    assert.equal(
      await volume.evaluate(
        () =>
          window.connections
            .get(window.noteOutput)
            .find((node) => node instanceof GainNode).gain.value,
      ),
      0,
    );
    assert.equal(await volume.evaluate(() => window.clickOutput.gain.value), 0.5);
    assert.equal(await volume.locator("#hear").innerText(), "Pause");
    assert.equal(await volume.locator("[data-tick]").innerText(), "Stop click");
    await volume.reload();
    assert.equal(await volumeSlider.inputValue(), "50");
    assert.equal(await playbackSlider.inputValue(), "0");
    await volume.locator("#hear").click();
    await volume.waitForFunction(() => window.noteOutput);
    await volume.evaluate(() => (window.playbackTestBus = window.noteOutput));
    await volume.evaluate(() => (location.hash = "#path/intro/2"));
    await volume.locator(".piano .white").first().click();
    await volume.waitForFunction(
      () => window.noteOutput && window.noteOutput !== window.playbackTestBus,
    );
    assert.equal(await playbackSlider.inputValue(), "0");
    await volume.locator('header [data-tool="tempo"]').click();
    const dialogVolume = volume.locator("dialog [data-click-volume]");
    assert.equal(await dialogVolume.inputValue(), "50");
    await setVolume(dialogVolume, "0");
    await volume.locator('dialog button[aria-label="Close"]').click();
    assert.equal(await volumeSlider.inputValue(), "0");
    await volume.reload();
    assert.equal(await volumeSlider.inputValue(), "0");
    await volume.close();

    let floating = await b.newPage({ viewport: { width: 390, height: 600 } });
    await floating.goto(base + "#path/p1/2");
    const originalPlay = floating.locator("#hear");
    const floatingPlay = floating.locator(".floating-play");
    await originalPlay.scrollIntoViewIfNeeded();
    await floatingPlay.waitFor({ state: "hidden" });
    await originalPlay.click();
    assert.equal(await originalPlay.innerText(), "Pause");
    await floating.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await floatingPlay.waitFor({ state: "visible" });
    assert.equal(await floatingPlay.getAttribute("aria-label"), "Pause playback");
    await floatingPlay.click();
    assert.equal(await originalPlay.innerText(), "Play");
    await floating.getByRole("button", { name: "Play playback" }).click();
    assert.equal(await originalPlay.innerText(), "Pause");
    await floatingPlay.click();
    assert.equal(await originalPlay.innerText(), "Play");
    await originalPlay.scrollIntoViewIfNeeded();
    await floatingPlay.waitFor({ state: "hidden" });
    await floating.locator("#focus").click();
    await floating.locator(".expanded").evaluate((el) => {
      el.scrollTop = el.scrollHeight;
    });
    await floatingPlay.waitFor({ state: "visible" });
    await floatingPlay.click();
    assert.equal(await originalPlay.innerText(), "Pause");
    await floating.evaluate(() => (location.hash = "#path"));
    await floating.waitForSelector(".floating-play", { state: "detached" });
    await floating.evaluate(() => (location.hash = "#path/intro/2"));
    await floating.locator("#play").waitFor();
    await floating.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await floatingPlay.waitFor({ state: "visible" });
    await floatingPlay.click();
    assert.equal(await floating.locator("#play").innerText(), "Pause");
    await floating.close();

    let piano = await b.newPage({ viewport: { width: 1376, height: 970 } });
    await piano.addInitScript(() => {
      let allowDecode;
      const gate = new Promise((resolve) => (allowDecode = resolve));
      window.allowDecode = allowDecode;
      const decode = OfflineAudioContext.prototype.decodeAudioData;
      OfflineAudioContext.prototype.decodeAudioData = function (...args) {
        return gate.then(() => decode.apply(this, args));
      };
      const gains = new WeakMap(),
        entries = new WeakMap(),
        connect = AudioNode.prototype.connect,
        start = AudioBufferSourceNode.prototype.start,
        stop = AudioBufferSourceNode.prototype.stop;
      window.pianoNotes = [];
      AudioNode.prototype.connect = function (node, ...args) {
        if (this instanceof AudioBufferSourceNode) gains.set(this, node);
        return connect.call(this, node, ...args);
      };
      AudioBufferSourceNode.prototype.start = function (when, ...args) {
        const note = { gain: gains.get(this), start: when, stops: [] };
        entries.set(this, note);
        window.pianoNotes.push(note);
        return start.call(this, when, ...args);
      };
      AudioBufferSourceNode.prototype.stop = function (when, ...args) {
        entries.get(this)?.stops.push(when);
        return stop.call(this, when, ...args);
      };
    });
    await piano.goto(base);
    await piano.locator('.practice [data-tool="keys"]').click();
    const c4 = piano.locator('dialog [data-note="60"]');
    const d4 = piano.locator('dialog [data-note="62"]');
    const point = async (key) => {
      const rect = await key.boundingBox();
      return { x: rect.x + rect.width / 2, y: rect.y + rect.height * 0.85 };
    };
    const moveTo = async (key) => {
      const { x, y } = await point(key);
      await piano.mouse.move(x, y);
    };
    await moveTo(c4);
    await piano.mouse.down();
    assert.ok(await c4.evaluate((key) => key.classList.contains("pressed")));
    await piano.mouse.up();
    assert.equal(await piano.evaluate(() => window.pianoNotes.length), 0);
    await piano.evaluate(() => window.allowDecode());
    await piano.waitForFunction(() => window.pianoNotes.length === 1);
    assert.ok(
      Math.abs(
        (await piano.evaluate(
          () => window.pianoNotes[0].stops[0] - window.pianoNotes[0].start,
        )) - 0.44,
      ) < 0.001,
    );
    await piano.mouse.down();
    await piano.waitForFunction(() => window.pianoNotes.length === 2);
    assert.ok(await c4.evaluate((key) => key.classList.contains("pressed")));
    assert.ok(
      (await piano.evaluate(
        () => window.pianoNotes[1].stops[0] - window.pianoNotes[1].start,
      )) >= 24,
    );
    await piano.waitForTimeout(100);
    const initialGain = await piano.evaluate(
      () => window.pianoNotes[1].gain.gain.value,
    );
    await piano.waitForTimeout(1000);
    const heldGain = await piano.evaluate(
      () => window.pianoNotes[1].gain.gain.value,
    );
    assert.ok(heldGain > 0 && heldGain < initialGain);
    await piano.mouse.move(1, 1);
    await piano.mouse.up();
    await piano.waitForFunction(() => window.pianoNotes[1].stops.length === 2);
    assert.ok(!(await c4.evaluate((key) => key.classList.contains("pressed"))));
    await piano.waitForTimeout(250);
    assert.ok(
      (await piano.evaluate(() => window.pianoNotes[1].gain.gain.value)) <
        heldGain * 0.1,
    );
    await c4.focus();
    await piano.keyboard.down("Space");
    await piano.keyboard.down("Space");
    await piano.waitForFunction(() => window.pianoNotes.length === 3);
    await moveTo(d4);
    await piano.mouse.down();
    await piano.waitForFunction(() => window.pianoNotes.length === 4);
    await piano.keyboard.up("Space");
    assert.ok(!(await c4.evaluate((key) => key.classList.contains("pressed"))));
    assert.ok(await d4.evaluate((key) => key.classList.contains("pressed")));
    await piano.mouse.up();
    await piano.waitForFunction(
      () =>
        window.pianoNotes[2].stops.length === 2 &&
        window.pianoNotes[3].stops.length === 2,
    );
    assert.equal(await piano.evaluate(() => window.pianoNotes.length), 4);
    await moveTo(c4);
    await piano.mouse.down();
    await piano.waitForFunction(() => window.pianoNotes.length === 5);
    await piano.evaluate(() => document.querySelector("dialog").close());
    await piano.waitForFunction(() => window.pianoNotes[4].stops.length === 2);
    await piano.mouse.up();
    await piano.locator('.practice [data-tool="keys"]').click();
    const touch = await piano.context().newCDPSession(piano);
    await touch.send("Emulation.setTouchEmulationEnabled", {
      enabled: true,
      maxTouchPoints: 2,
    });
    const firstTouch = { ...(await point(c4)), id: 1 };
    const secondTouch = { ...(await point(d4)), id: 2 };
    await touch.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [firstTouch, secondTouch],
    });
    await piano.waitForFunction(() => window.pianoNotes.length === 7);
    assert.ok(await c4.evaluate((key) => key.classList.contains("pressed")));
    assert.ok(await d4.evaluate((key) => key.classList.contains("pressed")));
    await touch.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [firstTouch],
    });
    assert.ok(!(await c4.evaluate((key) => key.classList.contains("pressed"))));
    assert.ok(await d4.evaluate((key) => key.classList.contains("pressed")));
    await touch.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await piano.waitForFunction(
      () =>
        window.pianoNotes[5].stops.length === 2 &&
        window.pianoNotes[6].stops.length === 2,
    );
    await touch.detach();
    await c4.focus();
    await piano.keyboard.down("Enter");
    await piano.waitForFunction(() => window.pianoNotes.length === 8);
    assert.ok(await c4.evaluate((key) => key.classList.contains("pressed")));
    await piano.keyboard.up("Enter");
    await piano.waitForFunction(() => window.pianoNotes[7].stops.length === 2);
    assert.equal(await piano.evaluate(() => window.pianoNotes.length), 8);
    await piano.close();

    let localized = await b.newPage({ viewport: { width: 390, height: 844 } });
    const localeErrors = [];
    localized.on("pageerror", (error) => localeErrors.push(error.message));
    await localized.goto(base);
    await localized.selectOption("[data-language]", "hu");
    assert.equal(await localized.locator("html").getAttribute("lang"), "hu");
    assert.equal(await localized.locator("h1").innerText(), "Ismerkedés a zongorával");
    assert.equal(await localized.locator("article").count(), 71);
    await localized.setViewportSize({ width: 320, height: 844 });
    const languageBox = await localized.locator("[data-language]").boundingBox();
    assert.ok(languageBox.x >= 0 && languageBox.x + languageBox.width <= 320);
    await localized.setViewportSize({ width: 390, height: 844 });
    await localized.goto(base + "#path/intro/0");
    assert.equal(await localized.locator(".content h2").innerText(), "A középső C megtalálása");
    await localized.locator("#finish").click();
    await localized.waitForURL(/intro\/1$/);
    await localized.reload();
    assert.equal(await localized.locator("html").getAttribute("lang"), "hu");
    assert.match(await localized.locator(".outline").innerText(), /1 \/ 4/);
    await localized.goto(base + "#path/intro/2");
    assert.equal(await localized.locator('#abc svg[aria-label="Kotta"]').count() > 0, true);
    await localized.locator("#play").click();
    assert.equal(await localized.locator("#play").innerText(), "Szünet");
    await localized.locator("#play").click();
    await localized.goto(base + "#path/s0/0");
    assert.match(await localized.locator(".title h2").innerText(), /C-dúr skála/);
    await localized.goto(base + "#path/p30/2");
    assert.equal(await localized.locator("#hands option").first().innerText(), "Mindkét kéz");
    assert.match(await localized.locator(".source p").textContent(), /Szerkesztő/);
    await localized.locator("#to").selectOption({ index: 2 });
    await localized.locator("#from").selectOption({ index: 1 });
    const from = await localized.locator("#from").inputValue();
    const to = await localized.locator("#to").inputValue();
    await localized.locator("#hands").selectOption({ index: 1 });
    await localized.locator("#letters").uncheck();
    await localized.locator("#loop").check();
    await localized.locator(".transport input").evaluate((slider) => {
      slider.value = Number(slider.max) / 4;
      slider.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await localized.locator("#hear").click();
    assert.equal(await localized.locator("#hear").innerText(), "Szünet");
    const playbackPosition = Number(await localized.locator(".transport input").inputValue());
    await localized.selectOption("[data-language]", "en");
    assert.equal(await localized.locator("html").getAttribute("lang"), "en");
    assert.equal(await localized.locator(".content h2").innerText(), "Practice the passage");
    assert.equal(await localized.locator("#hear").innerText(), "Pause");
    assert.equal(await localized.locator("#from").inputValue(), from);
    assert.equal(await localized.locator("#to").inputValue(), to);
    assert.ok(Number(await localized.locator(".transport input").inputValue()) >= playbackPosition - 0.1);
    assert.equal(await localized.locator("#hands").evaluate((el) => el.selectedIndex), 1);
    assert.equal(await localized.locator("#letters").isChecked(), false);
    assert.equal(await localized.locator("#loop").isChecked(), true);
    await localized.locator("#hear").click();
    await localized.selectOption("[data-language]", "hu");
    for (let n = 1; n <= 46; n++) {
      await localized.goto(base + "#path/p" + n + "/1");
      assert.ok(await localized.locator(".instruction").innerText());
      assert.doesNotMatch(await localized.locator(".outline").innerText(), /undefined/);
    }
    assert.deepEqual(localeErrors, []);
    await localized.close();

    let letters = await b.newPage();
    await letters.goto(base + "#path/p1/0");
    assert.equal(await letters.locator("#letters").isChecked(), true);
    assert.ok(await letters.locator("#abc .abcjs-lyric").count());
    await letters.locator("#letters").uncheck();
    assert.equal(await letters.locator("#abc .abcjs-lyric").count(), 0);
    await letters.locator("#finish").click();
    await letters.waitForURL(/p1\/1$/);
    assert.equal(await letters.locator("#letters").isChecked(), false);
    assert.equal(await letters.locator("#abc .abcjs-lyric").count(), 0);
    await letters.goto(base + "#path/p1/2");
    assert.equal(await letters.locator("#letters").isChecked(), false);
    assert.equal(await letters.locator("#staff .abcjs-lyric").count(), 0);
    await letters.reload();
    assert.equal(await letters.locator("#letters").isChecked(), false);
    await letters.goto(base + "#path/p2/0");
    assert.equal(await letters.locator("#letters").isChecked(), false);
    assert.equal(await letters.locator("#abc .abcjs-lyric").count(), 0);
    await letters.locator("#letters").check();
    assert.ok(await letters.locator("#abc .abcjs-lyric").count());
    await letters.goto(base + "#path/p1/2");
    assert.equal(await letters.locator("#letters").isChecked(), true);
    assert.ok(await letters.locator("#staff .abcjs-lyric").count());
    await letters.close();

    let fullPiece = await b.newPage();
    const assertFullPiece = async () => {
      const lastBar = await fullPiece.locator("#to option").last().getAttribute("value");
      assert.equal(await fullPiece.locator("#from").inputValue(), "0");
      assert.equal(await fullPiece.locator("#to").inputValue(), lastBar);
      assert.ok((await fullPiece.locator(".reader .controls b").innerText()).includes(`1–${Number(lastBar) + 1}`));
    };
    await fullPiece.goto(base + "#pieces/p30/4");
    assert.equal(await fullPiece.locator("#openScore").innerText(), "Full piece");
    await fullPiece.locator("#openScore").click();
    await fullPiece.waitForURL(/pieces\/p30\/6$/);
    await fullPiece.locator("#hear").waitFor();
    await assertFullPiece();
    await fullPiece.locator("#passage").click();
    assert.notEqual(await fullPiece.locator("#from").inputValue(), "0");
    await fullPiece.locator("#openScore").click();
    await assertFullPiece();
    await fullPiece.goto(base + "#path/p1/0");
    await fullPiece.selectOption("[data-language]", "hu");
    assert.equal(await fullPiece.locator("#openScore").innerText(), "Teljes darab");
    await fullPiece.locator("#openScore").click();
    await fullPiece.waitForURL(/path\/p1\/2$/);
    await fullPiece.locator("#hear").waitFor();
    await assertFullPiece();
    // Verify new chord & arpeggio submodule renders and plays multi-note chords in EN & HU
    await fullPiece.goto(base + "#path/p12/1");
    assert.match(await fullPiece.locator(".content h2").innerText(), /Akkordok/);
    assert.ok(await fullPiece.locator("#abc .abcjs-note").count());
    await fullPiece.locator("#abc .abcjs-note").first().click();
    assert.ok((await fullPiece.locator(".piano .playing").count()) >= 3);
    await fullPiece.selectOption("[data-language]", "en");
    assert.match(await fullPiece.locator(".content h2").innerText(), /Chords & arpeggios/);
    await fullPiece.goto(base + "#path/read/5");
    assert.match(await fullPiece.locator(".content h2").innerText(), /Chords and arpeggios/);
    assert.ok(await fullPiece.locator("#abc .abcjs-note").count());
    // Verify Jazz 2-version switcher (Main melody vs Piano accompaniment) in EN & HU
    await fullPiece.goto(base + "#path/p40/2");
    assert.equal(await fullPiece.locator("#version").inputValue(), "melody");
    await fullPiece.selectOption("#version", "accomp");
    assert.ok(await fullPiece.locator("#staff .abcjs-note.abcjs-v0").count());
    assert.ok(await fullPiece.locator("#staff .abcjs-note.abcjs-v1").count());
    await fullPiece.selectOption("[data-language]", "hu");
    assert.equal(await fullPiece.locator("#version option").nth(1).innerText(), "Zongorakíséret");
    // Verify expression symbols (dynamics, articulations, tempo, slurs) render on jazz & classical pieces
    await fullPiece.goto(base + "#path/p43/2");
    await fullPiece.selectOption("#version", "accomp");
    assert.ok(await fullPiece.locator("#staff .abcjs-tempo").count());
    assert.ok(await fullPiece.locator("#staff .abcjs-decoration").count());
    await fullPiece.goto(base + "#path/p3/2");
    assert.ok(await fullPiece.locator("#staff .abcjs-slur").count());
    await fullPiece.close();

    let p = await b.newPage({ viewport: { width: 1376, height: 970 } });
    let errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    p.setDefaultTimeout(12000);

    await p.addInitScript(() => {
      window.attacks = [];
      const connect = AudioNode.prototype.connect;
      AudioNode.prototype.connect = function (node, ...args) {
        if (
          this instanceof DynamicsCompressorNode &&
          node instanceof AudioDestinationNode
        ) {
          window.meter = this.context.createAnalyser();
          connect.call(this, window.meter);
        }
        return connect.call(this, node, ...args);
      };
      const stop = AudioBufferSourceNode.prototype.stop;
      AudioBufferSourceNode.prototype.stop = function (t) {
        if (this.attack) this.attack.stop = t;
        return stop.call(this, t);
      };
      for (let [type, proto] of [
        ["click", OscillatorNode.prototype],
        ["key", AudioBufferSourceNode.prototype],
      ]) {
        let start = proto.start;
        proto.start = function (t, ...args) {
          this.attack = { type, t, rate: this.playbackRate?.value };
          window.attacks.push(this.attack);
          return start.call(this, t, ...args);
        };
      }
    });
    await p.goto(base);
    await p.waitForTimeout(300);
    console.log(errors);
    assert.equal(await p.locator("article").count(), 71);
    await p.selectOption("select[data-genre]", "jazz");
    const jazzPathCount = await p.locator("article").count();
    assert.ok(jazzPathCount > 15 && jazzPathCount < 45);
    await p.selectOption("select[data-genre]", "classical");
    assert.equal(await p.locator("article").count(), 49);
    await p.selectOption("select[data-genre]", "all");
    assert.equal(await p.locator("article").count(), 71);
    for (const k of ["keys", "tempo", "guide"]) {
      await p.click(`.practice [data-tool="${k}"]`);
      await p.waitForSelector("dialog[open]");
      await p.click('dialog button[aria-label="Close"]');
      await p.waitForTimeout(50);
    }
    await p.screenshot({ path: "home.png" });
    await p.click(".hero a");
    await p.click("#finish");
    await p.reload();
    await p.click(".back");
    await p.click(".hero a");
    assert.match(p.url(), /intro\/1$/);
    await p.click("nav a:last-child");
    await p.waitForSelector(".search");
    assert.equal(await p.locator("article").count(), 46);
    await p.selectOption("select[data-genre]", "jazz");
    assert.equal(await p.locator("article").count(), 15);
    await p.selectOption("select[data-genre]", "classical");
    assert.equal(await p.locator("article").count(), 31);
    await p.selectOption("select[data-genre]", "all");
    await p.fill(".search input", "clair");
    assert.equal(await p.locator("article").count(), 1);
    await p.click("article .mark");
    await p.click("header .tools a");
    await p.waitForSelector("article .mark.on");
    let open = async (hash) => {
      await p.goto(base + "#path/" + hash);
      await p.waitForTimeout(100);
    };
    await open("p31/2");
    assert.equal(await p.inputValue("[data-bpm]"), "44");
    await p.fill("[data-bpm]", "35");
    await p.press("[data-bpm]", "Tab");
    await open("p30/2");
    assert.equal(await p.inputValue("[data-bpm]"), "50");
    await open("p31/6");
    assert.equal(await p.inputValue("[data-bpm]"), "35");
    await p.getByRole("button", { name: "Default 44" }).click();
    assert.equal(await p.inputValue("[data-bpm]"), "44");
    await open("p1/2");
    assert.ok(await p.locator(".abcjs-note.abcjs-v1").count());
    await open("intro/2");
    assert.equal(await p.inputValue("[data-bpm]"), "60");

    const seek = p.locator(".transport input");
    const position = async () => Number(await seek.inputValue());
    await p.locator("#abc .abcjs-note").nth(4).click();
    assert.match(await p.innerText(".transport output"), /Note 5 /);
    await p.click("#play");
    await p.waitForTimeout(140);
    await p.click("#play");
    const paused = await position();
    assert.ok(paused >= 4);
    await p.waitForTimeout(140);
    assert.equal(await position(), paused);
    await p.fill("[data-bpm]", "120");
    await p.press("[data-bpm]", "Tab");
    await p.selectOption("#from", "1");
    await p.selectOption("#to", "1");
    await p.click("#play");
    await p.waitForSelector(".playing");
    await p.waitForTimeout(670);
    assert.equal(await p.innerText("#play"), "Play");
    await p.check("#loop");
    await p.click("#play");
    await p.waitForTimeout(720);
    assert.equal(await p.innerText("#play"), "Pause");
    assert.ok((await position()) < 2);
    await p.click("#play");
    await p.uncheck("#loop");
    await p.click("[data-tick]");
    await p.click("[data-tick]");
    await open("intro/2");
    await p.click("#focus");
    await p.fill("[data-bpm]", "60");
    await p.press("[data-bpm]", "Tab");
    await p.click("#play");
    await p.waitForSelector(".playhead");
    await p.waitForTimeout(2250);
    await p.screenshot({ path: "practice.png" });
    await p.click("#play");
    await p.keyboard.press("Escape");
    await open("p27/2");

    assert.match(await p.innerText("#rangeNote"), /Outside/);
    await p.selectOption("#low", "28");
    if (!(await p.isVisible("#low"))) await p.click("#rangeNote summary");
    await p.selectOption("#low", "36");
    await p.click("#focus");
    await p.waitForTimeout(100);
    await p.click("#hear");
    await p.waitForSelector(".playing");
    await p.screenshot({ path: "piano-score.png" });
    await p.click("#hear");
    await p.keyboard.press("Escape");
    await p.click("#showAll");
    await p.click("#next");

    assert.match(await p.innerText(".transport output"), /Bar 5 /);
    await p.click("#hear");
    await seek.scrollIntoViewIfNeeded();
    const rail = await seek.boundingBox();
    await p.mouse.move(rail.x + 20, rail.y + 10);
    await p.mouse.down();
    await p.mouse.move(rail.x + rail.width * 0.65, rail.y + 10, { steps: 5 });
    await p.mouse.up();
    await p.waitForTimeout(150);
    assert.equal(await p.innerText("#hear"), "Pause");
    assert.ok(
      (await position()) > Number(await seek.getAttribute("max")) * 0.55,
    );
    await p.click("#hear");
    await p.click("#passage");
    await p.locator("#staff .abcjs-note.abcjs-v0").nth(5).click();
    assert.equal(await position(), 20);
    await p.click("#hear");
    await p.locator("#staff .abcjs-note.abcjs-v0").nth(9).click();
    assert.ok((await position()) >= 36);
    await p.click("#hear");
    await p.click(".transport button");
    assert.equal(await position(), 0);
    await p.selectOption("#hands", { label: "Left hand" });
    await p.click("#hear");
    await p.waitForSelector(".playing");
    await p.click("#hear");

    await open("p30/6");
    await p.click("#showAll");
    for (let i = 0; i < 4; i++) await p.click("#next");
    assert.match(await p.innerText("#page"), /17–20/);
    await p.click("#hear");
    await p.waitForTimeout(200);
    assert.match(await p.innerText(".transport output"), /Bar 17 /);
    await p.click("#hear");
    await p.click('[data-bar="18"]');
    await p.click("#hear");
    await p.waitForTimeout(200);
    assert.match(await p.innerText(".transport output"), /Bar 19 /);
    await p.click("#hear");
    await p.click("#passage");
    assert.ok(await p.isChecked("#sustain"));
    await p.selectOption("#hands", { label: "Left hand" });
    await p.fill("[data-bpm]", "120");
    await p.press("[data-bpm]", "Tab");
    await p.click("[data-tick]");
    await p.waitForTimeout(210);
    await p.evaluate(() => (window.attacks = []));
    await p.click("#hear");
    await p.waitForTimeout(1180);
    const verifyClick = async (min) => {
      let events = await p.evaluate(() => window.attacks);
      const ticks = events.filter((e) => e.type === "click");
      const keys = events.filter((e) => e.type === "key");
      console.log(
        "Metronome verification",
        ticks.length,
        "beats",
        keys.length,
        "notes",
      );
      assert.ok(ticks.length >= min);
      for (let [i, event] of ticks.entries()) {
        assert.ok(
          keys.some((k) => Math.abs(k.t - event.t) < 0.002),
          JSON.stringify(events),
        );
        if (i) assert.ok(Math.abs(event.t - ticks[i - 1].t - 0.5) < 0.002);
      }
    };
    await verifyClick(3);
    const audio = await p.evaluate(() => {
      const buf = new Float32Array(window.meter.fftSize);
      window.meter.getFloatTimeDomainData(buf);
      const key = window.attacks.find((e) => e.type === "key");
      return {
        duration: key.stop - key.t,
        peak: Math.max(...buf.map(Math.abs)),
      };
    });
    console.log("Sustained bass", audio);
    assert.ok(audio.duration > 2 && audio.peak > 0.001 && audio.peak < 1);
    await p.click("[data-tick]");
    await p.evaluate(() => (window.attacks = []));
    await p.waitForTimeout(300);
    await p.click("[data-tick]");
    await p.waitForTimeout(1220);
    await verifyClick(2);
    await p.click("#hear");
    await p.click("[data-tick]");
    await p.uncheck("#sustain");
    await p.click(".transport button");
    await p.evaluate(() => (window.attacks = []));
    await p.click("#hear");
    await p.waitForTimeout(300);
    const dryLength = await p.evaluate(
      () => window.attacks[0].stop - window.attacks[0].t,
    );
    assert.ok(dryLength < audio.duration - 1);
    await p.click("#hear");
    await p.check("#sustain");
    let tally = 0;
    for (let n = 1; n <= 46; n++) {
      await open("p" + n + "/2");
      assert.match(await p.locator(".controls").innerText(), /Default [0-9]+/);

      assert.ok(await p.locator("#staff svg").count(), n + " missing");
      let issues = await p.evaluate(() => {
        let $ = (s) => document.querySelector(s);
        $("#showAll").click();
        let hands = [0, 0],
          measures = {},
          warnings = [],
          total = 0;
        do {
          total += document.querySelectorAll(".system").length;
          for (let g of document.querySelectorAll(".system")) {
            for (let h of [0, 1])
              for (let note of g.querySelectorAll(
                ".abcjs-note.abcjs-v" + h + "[aria-label]",
              )) {
                hands[h]++;
                const bar = note.dataset.measure;
                measures[bar] ??= [0, 0];
                measures[bar][h]++;
              }
            if (
              !g.querySelector("svg") ||
              !g.querySelector(".abcjs-note[aria-label]")
            )
              warnings.push(g.querySelector("small").innerText);
          }
          if ($("#next").disabled) break;
          $("#next").click();
        } while (total < 150);
        return [warnings, total, hands, measures];
      });

      assert.deepEqual(issues[0], []);
      assert.ok(
        issues[2].every((count) => count > 0),
        "Missing hand " + n,
      );
      if (n === 27)
        for (let k = 1; k <= 69; k++)
          assert.ok(issues[3][k]?.[1], "Missing bass at " + k);
      if (n === 30) {
        console.log(
          "Trill and runs",
          [11, 58, 59, 60, 61].map((k) => issues[3][k]),
        );
        assert.deepEqual(
          [11, 58, 59, 60, 61].map((k) => issues[3][k][0]),
          [14, 19, 36, 13, 14],
        );
      }
      tally += issues[1];
    }
    console.log("Systems", tally);
    await p.setViewportSize({ width: 390, height: 844 });
    for (let route of ["intro/0", "p31/2", "p27/2", "s12/1", "p1/2", "p12/1"]) {
      await open(route);
      assert.equal(await p.evaluate(() => document.body.scrollWidth), 390);
    }
    console.log("Errors", errors);
    assert.equal(errors.length, 0);
    console.log("Passed");
  } finally {
    await b.close();
  }
})();
