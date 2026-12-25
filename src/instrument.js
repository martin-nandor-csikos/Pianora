// Each file is an isolated CC0 key from FreePats Upright Piano KW, recorded at 44.1 kHz.
const decoded = new Map();
const decoder = new OfflineAudioContext(2, 1, 32000);
export const ready = Promise.all(
  Object.entries(window.pianoSamples).map(
    async ([root, [start, end, encoded]]) => {
      const data = Uint8Array.fromBase64
        ? Uint8Array.fromBase64(encoded)
        : Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
      const buffer = await decoder.decodeAudioData(data.buffer);
      // Balance uneven recording levels without compressing the decay of individual keys.
      const wave = buffer.getChannelData(0);
      const count = Math.min(wave.length, Math.floor(buffer.sampleRate * 0.32));
      let energy = 0;
      for (let i = 0; i < count; i++) energy += wave[i] * wave[i];
      decoded.set(+root, {
        buffer,
        start: start / 44100,
        end: (end + 1) / 44100,
        gain: 0.058 / Math.max(0.001, Math.sqrt(energy / count)),
      });
    },
  ),
);
let ctx,
  bus,
  playbackBus,
  playbackOutput,
  clickTimer,
  clickOutput,
  clickVolume = 1,
  playbackVolume = 1;
const voices = new Set(),
  clicks = new Set();
export function audio() {
  if (!ctx) {
    ctx = new AudioContext();
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -12;
    limiter.ratio.value = 5;
    limiter.knee.value = 9;
    limiter.release.value = 0.24;
    limiter.connect(ctx.destination);
    clickOutput = ctx.createGain();
    clickOutput.gain.value = clickVolume;
    clickOutput.connect(ctx.destination);
    bus = ctx.createGain();
    bus.connect(limiter);
    playbackOutput = ctx.createGain();
    playbackOutput.gain.value = playbackVolume;
    playbackOutput.connect(limiter);
    playbackBus = ctx.createGain();
    playbackBus.connect(playbackOutput);
    const room = ctx.createConvolver(),
      wet = ctx.createGain(),
      playbackRoom = ctx.createConvolver(),
      playbackWet = ctx.createGain();
    const impulse = ctx.createBuffer(
      2,
      Math.floor(ctx.sampleRate * 1.35),
      ctx.sampleRate,
    );
    for (let i = 0; i < 2; i++) {
      const channel = impulse.getChannelData(i);
      for (let j = Math.floor(ctx.sampleRate * 0.018); j < channel.length; j++)
        channel[j] =
          (Math.random() * 2 - 1) * Math.exp((-5 * j) / channel.length);
    }
    room.buffer = impulse;
    playbackRoom.buffer = impulse;
    wet.gain.value = 0.15;
    playbackWet.gain.value = 0.15;
    bus.connect(room).connect(wet).connect(limiter);
    playbackBus.connect(playbackRoom).connect(playbackWet).connect(playbackOutput);
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
export function setClickVolume(volume) {
  clickVolume = volume;
  if (clickOutput) clickOutput.gain.setValueAtTime(volume, ctx.currentTime);
}
export function setPlaybackVolume(volume) {
  playbackVolume = volume;
  if (playbackOutput)
    playbackOutput.gain.setValueAtTime(volume, ctx.currentTime);
}
export function damp() {
  if (!ctx) return;
  const now = ctx.currentTime;
  for (let { src, gain } of voices) {
    gain.gain.cancelScheduledValues(now);
    gain.gain.setTargetAtTime(0, now, 0.008);
    if (src.buffer) src.stop(now + 0.045);
  }
  voices.clear();
}
export function sound(
  note,
  duration = 0.55,
  level = 1,
  when,
  release = 0.24,
  playback = false,
) {
  const c = audio(),
    src = c.createBufferSource(),
    gain = c.createGain();
  const key = Math.max(21, Math.min(108, Math.round(note / 3) * 3));
  const t = when ?? c.currentTime;
  const voice = { src, gain };
  voices.add(voice);
  function trigger() {
    if (!voices.has(voice)) return;
    const sample = decoded.get(key);
    src.buffer = sample.buffer;
    src.playbackRate.value = 2 ** ((note - key) / 12);
    if (sample.start) {
      src.loop = true;
      src.loopStart = sample.start;
      src.loopEnd = sample.end;
    }
    const vol = level * sample.gain;
    const start = Math.max(c.currentTime, t);
    gain.gain.setValueAtTime(vol, start);
    gain.gain.setTargetAtTime(0, start + duration, release / 5);
    src.connect(gain).connect(playback ? playbackBus : bus);
    src.onended = () => voices.delete(voice);
    src.start(start);
    src.stop(start + release * 1.6 + duration);
  }
  if (decoded.has(key)) trigger();
  else ready.then(trigger);
}
export function click(time) {
  const c = audio(),
    o = c.createOscillator(),
    g = c.createGain();
  o.frequency.value = 1320;
  g.gain.setValueAtTime(0.13, time);
  g.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);
  o.connect(g).connect(clickOutput);
  clicks.add(o);
  o.onended = () => clicks.delete(o);
  o.start(time);
  o.stop(time + 0.06);
}
export function cancelClicks() {
  clearInterval(clickTimer);
  for (const o of clicks) o.stop();
  clicks.clear();
}
export function standalone(speed, immediate = false) {
  cancelClicks();
  if (!speed) return;
  let c = audio(),
    next = c.currentTime + (immediate ? 0.01 : 60 / speed);
  function schedule() {
    if (next < c.currentTime - 0.05) next = c.currentTime;
    while (next <= c.currentTime + 0.09) {
      click(next);
      next += 60 / speed;
    }
  }
  schedule();
  clickTimer = setInterval(schedule, 25);
}
