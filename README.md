# RealMapSize

Drag countries and US states across the globe to compare true land area without Mercator distortion. Export 9:16 posters, play Daily Atlas Duel, and explore 44+ territories.

**Live Web App:** [https://realmapsize.com/](https://realmapsize.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://realmapsize.com/mcp` (server card: `https://realmapsize.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://realmapsize.com/
