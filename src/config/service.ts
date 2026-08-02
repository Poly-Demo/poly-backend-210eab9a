import { ConfigRepository, configRepository } from './repository.js';
import { AppConfig } from './types.js';

export class ConfigService {
  constructor(private readonly repository: ConfigRepository) {}

  getAppConfig(): AppConfig {
    return this.repository.getAppConfig();
  }
}

export const configService = new ConfigService(configRepository);
