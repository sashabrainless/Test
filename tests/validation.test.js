import { describe, it, expect } from 'vitest';
import { normalizeTitle } from '../validation.js';

describe('normalizeTitle', () => {
  it.each([2, 61])('rejects length %i', n => {
    expect(normalizeTitle('a'.repeat(n))).toBeNull();
  });

  it.each([3, 4, 59, 60])('accepts length %i', n => {
    const title = 'a'.repeat(n);
    expect(normalizeTitle(title)).toBe(title);
  });

  it('trims whitespace', () => {
    expect(normalizeTitle('  HTML  ')).toBe('HTML');
  });

  it('preserves internal whitespace', () => {
    expect(normalizeTitle('  Вивчити   HTML  ')).toBe('Вивчити   HTML');
  });

  it.each(['', '   ', null, 42])('rejects invalid input', value => {
    expect(normalizeTitle(value)).toBeNull();
  });
});