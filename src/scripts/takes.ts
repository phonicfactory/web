/** Play and scrub the three takes. The logo moves only while one is playing. */
import { RATE, TAKES, peaks, synthesize } from './tones';

const BINS = 60;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const logo = [...document.querySelectorAll<SVGRectElement>('#logo rect')];
let audio: AudioContext | undefined;
let playing: { index: number; source: AudioBufferSourceNode } | undefined;

const takes = [...document.querySelectorAll<HTMLElement>('.take')].map((el, index) => {
  const samples = synthesize(TAKES[index]!.syllables);
  return {
    el,
    samples,
    name: TAKES[index]!.name.toLowerCase(),
    levels: peaks(samples, BINS),
    length: samples.length / RATE,
    position: 0,
    button: el.querySelector('button')!,
    range: el.querySelector('input')!,
    bars: [...el.querySelectorAll<SVGRectElement>('.wave rect')],
  };
});
type Loaded = (typeof takes)[number];

function paint(take: Loaded, index: number) {
  const on = playing?.index === index;
  const done = take.position / take.length;
  take.el.classList.toggle('on', on);
  take.bars.forEach((bar, b) => bar.classList.toggle('done', b / BINS < done));
  take.range.value = String(done * 100);
  take.button.setAttribute('aria-label', `${on ? 'Pause' : 'Play'} ${take.name} take`);
}

function halt() {
  if (!playing) return;
  const { index, source } = playing;
  playing = undefined;
  source.onended = null;
  source.stop();
  paint(takes[index]!, index);
  for (const bar of logo) bar.style.transform = '';
}

async function start(index: number) {
  halt();
  const take = takes[index]!;
  if (take.position >= take.length - 0.05) take.position = 0;
  audio ??= new AudioContext();
  await audio.resume();
  halt();
  const buffer = audio.createBuffer(1, take.samples.length, RATE);
  buffer.copyToChannel(take.samples, 0);
  const source = audio.createBufferSource();
  source.buffer = buffer;
  source.connect(audio.destination);
  source.start(0, take.position);
  const began = audio.currentTime - take.position;
  const me = { index, source };
  playing = me;
  source.onended = () => {
    if (playing !== me) return;
    take.position = 0;
    halt();
  };
  const top = Math.max(...take.levels);
  const frame = () => {
    if (playing !== me) return;
    take.position = Math.min(take.length, Math.max(0, audio!.currentTime - began));
    paint(take, index);
    const level = (take.levels[Math.min(BINS - 1, Math.floor((take.position / take.length) * BINS))] ?? 0) / top;
    if (!still) logo.forEach((bar, n) => (bar.style.transform = `scaleY(${0.45 + level * (0.6 + 0.25 * Math.sin(take.position * 17 + n * 2))})`));
    requestAnimationFrame(frame);
  };
  frame();
}

takes.forEach((take, index) => {
  paint(take, index);
  take.button.addEventListener('click', () => (playing?.index === index ? halt() : void start(index).catch(halt)));
  take.range.addEventListener('input', () => {
    const value = take.range.valueAsNumber;
    const wasPlaying = playing?.index === index;
    if (wasPlaying) halt();
    take.position = (value / 100) * take.length;
    if (wasPlaying) void start(index).catch(halt);
    else paint(take, index);
  });
});
