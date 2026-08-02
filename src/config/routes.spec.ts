import { describe, it, expect } from 'vitest';
import Fastify from 'fastify';
import { configRoutes } from './routes.js';
import { ConfigService } from './service.js';
import { ConfigRepository } from './repository.js';

describe('GET /api/config', () => {
  it('returns the app title', async () => {
    const app = Fastify();
    await app.register(configRoutes);
    const response = await app.inject({ method: 'GET', url: '/api/config' });
    expect(response.statusCode).toBe(200);
    const body = JSON.parse(response.body);
    expect(body).toHaveProperty('title');
    expect(typeof body.title).toBe('string');
  });

  it('returns a custom title via injected service', async () => {
    const mockRepo = {
      getAppConfig: () => ({ title: 'Custom Title' }),
    } as unknown as ConfigRepository;
    const service = new ConfigService(mockRepo);
    const app = Fastify();
    await app.register(configRoutes, { configService: service });
    const response = await app.inject({ method: 'GET', url: '/api/config' });
    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.body)).toEqual({ title: 'Custom Title' });
  });
});
