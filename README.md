# Perigee online

Game server, invite page, browser version and Android download, all in one Cloudflare Worker.

## Put it online from GitHub (no Node needed)
1. Put these files in a GitHub repo, with `wrangler.jsonc` at the top level.
2. In the Cloudflare dashboard: Workers & Pages, Create, import the repo. Name it `perigee`, leave the build command empty, and keep the deploy command as `npx wrangler deploy`.
3. Open the address it gives you on your phone.

## Or from a PC with Node
Double-click `deploy.cmd`.
