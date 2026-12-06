import { describe, expect, it } from 'vitest';
import { content } from '../src/data/content';

describe('site content integrity', () => {
  it('provides matching top-level sections in zh and en', () => {
    expect(Object.keys(content.zh).sort()).toEqual(Object.keys(content.en).sort());
  });

  it('keeps skills and projects counts aligned across locales', () => {
    expect(content.zh.skills.items.length).toBe(content.en.skills.items.length);
    expect(content.zh.projects.items.length).toBe(content.en.projects.items.length);
    expect(content.zh.experience.items.length).toBe(content.en.experience.items.length);
  });

  it('ensures every project entry has required fields and valid URLs', () => {
    for (const locale of ['zh', 'en']) {
      for (const project of content[locale].projects.items) {
        expect(project.title.trim().length).toBeGreaterThan(0);
        expect(project.desc.trim().length).toBeGreaterThan(0);
        expect(Array.isArray(project.tags)).toBe(true);
        expect(project.tags.length).toBeGreaterThan(0);
        expect(project.url).toMatch(/^https:\/\//);
      }
    }
  });
});
