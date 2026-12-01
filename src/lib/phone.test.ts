import { describe, expect, it } from 'vitest';
import { formatLocalPhone, normalizePhone, telHref } from './phone';

describe('normalizePhone', () => {
  it('accepts the local format people dial', () => {
    expect(normalizePhone('0803 385 8033')).toBe('+2348033858033');
  });

  it('accepts the international format', () => {
    expect(normalizePhone('+234 803 385 8033')).toBe('+2348033858033');
    expect(normalizePhone('2348033858033')).toBe('+2348033858033');
  });

  it('rejects numbers that are too short or not mobile numbers', () => {
    expect(normalizePhone('0803 385')).toBeNull();
    expect(normalizePhone('0111 222 3333')).toBeNull();
    expect(normalizePhone('')).toBeNull();
  });
});

describe('formatLocalPhone', () => {
  it('formats a stored number the way people dial it', () => {
    expect(formatLocalPhone('+2348033858033')).toBe('0803 385 8033');
  });

  it('leaves an unexpected value alone', () => {
    expect(formatLocalPhone('+44 20 7946 0958')).toBe('+44 20 7946 0958');
  });
});

describe('telHref', () => {
  it('builds a tel link', () => {
    expect(telHref('+2348034891880')).toBe('tel:+2348034891880');
  });
});
