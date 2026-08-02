import { AppConfig } from './types.js';

export class ConfigRepository {
  getAppConfig(): AppConfig {
    return {
      title: process.env['APP_TITLE'] ?? 'PolyShopping',
    };
  }
}

export const configRepository = new ConfigRepository();
