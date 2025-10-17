export * from './types';
export * from './client';

// 便利函数，用于创建 Redmine 客户端
import { RedmineClient } from './client';
import { RedmineConfig } from './types';

export function createRedmineClient(config: RedmineConfig): RedmineClient {
  return new RedmineClient(config);
}