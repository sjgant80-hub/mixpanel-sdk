/**
 * mixpanel-sdk · sovereign wrapper for Mixpanel
 * Analytics
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://developer.mixpanel.com/reference/overview
 * Homepage: https://mixpanel.com
 */

export class Mixpanel {
  constructor({ apiKey, baseURL = 'https://mixpanel.com', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://developer.mixpanel.com/reference/overview. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('mixpanel ' + res.status);
    return res.json();
  }
}

export default Mixpanel;

// Metadata
export const meta = {
  "name": "Mixpanel",
  "category": "Analytics",
  "homepage": "https://mixpanel.com",
  "docs_url": "https://developer.mixpanel.com/reference/overview",
  "endpoints_count": 0
};
