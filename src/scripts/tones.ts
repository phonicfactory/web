/**
 * Placeholder audio for the three takes, until real recordings replace it.
 * Each syllable is [start, length, pitch from, pitch to, loudness].
 */
export const RATE = 22050;
export type Syllable = readonly [number, number, number, number, number];
export interface Take { name: string; syllables: readonly Syllable[] }

export const TAKES: readonly Take[] = [
  { name: 'Keen', syllables: [[0, 0.3, 230, 390, 1], [0.36, 0.15, 300, 330, 0.8], [0.53, 0.3, 360, 430, 1], [0.85, 0.14, 330, 300, 0.7], [1, 0.42, 320, 440, 0.95]] },
  { name: 'Reluctant', syllables: [[0, 0.62, 190, 140, 0.7], [0.92, 0.2, 150, 146, 0.5], [1.16, 0.32, 152, 138, 0.55], [1.5, 0.16, 136, 130, 0.4], [1.68, 0.44, 130, 104, 0.4]] },
  { name: 'Dry', syllables: [[0, 0.24, 152, 150, 0.8], [0.32, 0.16, 150, 150, 0.75], [0.5, 0.24, 151, 149, 0.8], [0.76, 0.14, 149, 149, 0.7], [0.92, 0.26, 150, 146, 0.75]] },
];

export function synthesize(syllables: readonly Syllable[]): Float32Array<ArrayBuffer> {
  const end = Math.max(...syllables.map(([start, length]) => start + length));
  const out = new Float32Array(Math.ceil((end + 0.12) * RATE));
  for (const [start, length, from, to, loud] of syllables) {
    const count = Math.floor(length * RATE);
    const offset = Math.floor(start * RATE);
    let phase = 0;
    for (let i = 0; i < count; i++) {
      const u = i / count;
      const pitch = from + (to - from) * u;
      phase += (2 * Math.PI * pitch) / RATE;
      let y = 0;
      for (let n = 1; n <= 12; n++) {
        const hz = n * pitch;
        const vowel = 0.25 + Math.exp(-(((hz - 600) / 260) ** 2)) + 0.6 * Math.exp(-(((hz - 1250) / 300) ** 2));
        y += (Math.sin(n * phase) / n) * vowel;
      }
      const at = offset + i;
      out[at] = (out[at] ?? 0) + y * loud * 0.3 * Math.min(1, u * 9) * Math.min(1, (1 - u) * 4);
    }
  }
  return out;
}

export function peaks(samples: Float32Array, bins: number): number[] {
  const size = samples.length / bins;
  return Array.from({ length: bins }, (_, b) => {
    let top = 0;
    for (let i = Math.floor(b * size); i < (b + 1) * size; i++) top = Math.max(top, Math.abs(samples[i] ?? 0));
    return top;
  });
}
