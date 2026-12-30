import { describe, expect, it } from 'vitest';
import { negotiate, stripLang, withLang } from './config';

describe('locale paths', () => {
  it('strips and adds the language segment', () => {
    expect(stripLang('/ar/search')).toBe('/search');
    expect(stripLang('/en')).toBe('/');
    expect(stripLang('/vehicles/x')).toBe('/vehicles/x');
    expect(withLang('en', '/')).toBe('/en');
    expect(withLang('ar', '/bookings/VY-1')).toBe('/ar/bookings/VY-1');
    expect(withLang('ar', '/?deleted=1')).toBe('/ar?deleted=1');
    expect(withLang('en', 'search?x=1')).toBe('/en/search?x=1');
  });
  it('negotiates by quality, defaults to Arabic', () => {
    expect(negotiate('en-US,en;q=0.9,ar;q=0.8')).toBe('en');
    expect(negotiate('fr-FR,ar;q=0.5,en;q=0.4')).toBe('ar');
    expect(negotiate('de')).toBe('ar');
    expect(negotiate('tr-TR,tr;q=0.9,en;q=0.8')).toBe('tr');
    expect(withLang('tr', '/blog')).toBe('/tr/blog');
    expect(negotiate(null)).toBe('ar');
  });
});
