import { describe, it, expect, vi } from 'vitest';
import { ConfigService } from './service.js';
import { ConfigRepository } from './repository.js';

describe('ConfigService', () => {
  it('delegates to the repository', () => {
    const mockRepo = {
      getAppConfig: vi.fn().mockReturnValue({ title: 'Test Title' }),
    } as unknown as ConfigRepository;
    const service = new ConfigService(mockRepo);
    expect(service.getAppConfig()).toEqual({ title: 'Test Title' });
    expect(mockRepo.getAppConfig).toHaveBeenCalledOnce();
  });
});
