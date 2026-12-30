import { describe, expect, it } from 'vitest';
import { PARTS, PRODUCTS } from './data';
import { TAKES, peaks, synthesize } from './scripts/tones';

describe('site data', () => {
  it('only lists parts that exist, and every product uses at least one today', () => {
    const codes = PARTS.map((p) => p.code);
    for (const product of PRODUCTS) {
      const entries = Object.entries(product.parts);
      expect(entries.every(([code]) => codes.includes(code as never))).toBe(true);
      expect(entries.some(([, state]) => state === 'used')).toBe(true);
    }
  });

  it('links to https or to a part page that exists', () => {
    for (const { href } of PRODUCTS) expect(new URL(href).protocol).toBe('https:');
    for (const { href, spec } of PARTS) {
      if (spec) expect(href).toBe(`/parts/${spec.slug}/`);
      else expect(new URL(href).protocol).toBe('https:');
    }
  });
});

describe('placeholder takes', () => {
  it('are short, audible and never clip', () => {
    for (const take of TAKES) {
      const samples = synthesize(take.syllables);
      const top = Math.max(...peaks(samples, 60));
      expect(samples.length / 22050).toBeLessThan(3);
      expect(top).toBeGreaterThan(0.1);
      expect(top).toBeLessThanOrEqual(1);
    }
  });
});
