import { describe, expect, it } from 'vitest';
import { content } from '../src/data/content';

describe('site content integrity', () => {
  it('provides matching top-level sections in zh and en', () => {
    expect(Object.keys(content.zh).sort()).toEqual(Object.keys(content.en).sort());
  });

  it('keeps skills, projects, and works counts aligned across locales', () => {
    expect(content.zh.skills.items.length).toBe(content.en.skills.items.length);
    expect(content.zh.projects.items.length).toBe(content.en.projects.items.length);
    expect(content.zh.works.items.length).toBe(content.en.works.items.length);
    expect(content.zh.experience.items.length).toBe(content.en.experience.items.length);
  });

  it('ensures every project and work entry has required fields and valid URLs', () => {
    for (const locale of ['zh', 'en']) {
      for (const entry of [...content[locale].projects.items, ...content[locale].works.items]) {
        expect(entry.title.trim().length).toBeGreaterThan(0);
        expect(entry.desc.trim().length).toBeGreaterThan(0);
        expect(Array.isArray(entry.tags)).toBe(true);
        expect(entry.tags.length).toBeGreaterThan(0);
        expect(entry.url).toMatch(/^https:\/\//);
      }
    }
  });
});
