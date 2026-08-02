import { FastifyInstance } from 'fastify';
import { ConfigService, configService as defaultConfigService } from './service.js';

export async function configRoutes(
  fastify: FastifyInstance,
  options: { configService?: ConfigService } = {}
) {
  const service = options.configService ?? defaultConfigService;

  fastify.get(
    '/api/config',
    {
      schema: {
        response: {
          200: {
            type: 'object',
            properties: {
              title: { type: 'string' },
            },
            required: ['title'],
          },
        },
      },
    },
    async (_request, _reply) => {
      return service.getAppConfig();
    }
  );
}
