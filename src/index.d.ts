/**
 * mixpanel-sdk TypeScript declarations
 */
export interface MixpanelOptions {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class Mixpanel {
  constructor(options?: MixpanelOptions);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default Mixpanel;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
