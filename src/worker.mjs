// The Worker Cloudflare runs for the site (wrangler.jsonc). The pages are static files, which Cloudflare serves without
// running this; only /mcp comes here, the MCP server an AI assistant reads the site through (DEVELOPMENT.md, “The MCP
// server”). It reads the data the build wrote to dist/mcp-data/ from the same static files, so it needs no storage.
import { handleMcp } from './mcp/server.mjs';

let index; // mcp-data/index.json, read by every call: kept for the life of this copy of the Worker (a deploy starts another)

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/mcp' && url.pathname !== '/mcp/') return env.ASSETS.fetch(request);
    const read = async (file) => {
      const res = await env.ASSETS.fetch(new Request(`${url.origin}/${file}`));
      return res.ok && (res.headers.get('content-type') ?? '').includes('json') ? res.json() : null;
    };
    const load = (file) => (file === 'mcp-data/index.json' ? (index ??= read(file).then((v) => { if (!v) index = undefined; return v; })) : read(file));
    return handleMcp(request, { load, origin: url.origin });
  },
};
