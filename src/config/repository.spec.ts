import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { ConfigRepository } from './repository.js';

describe('ConfigRepository', () => {
  let repo: ConfigRepository;

  beforeEach(() => {
    repo = new ConfigRepository();
  });

  it('returns the default title when APP_TITLE is not set', () => {
    delete process.env['APP_TITLE'];
    expect(repo.getAppConfig()).toEqual({ title: 'PolyShopping' });
  });

  it('returns the APP_TITLE env var when set', () => {
    process.env['APP_TITLE'] = 'My Custom Shop';
    expect(repo.getAppConfig()).toEqual({ title: 'My Custom Shop' });
  });

  afterEach(() => {
    delete process.env['APP_TITLE'];
  });
});
