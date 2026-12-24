# Brasil Submerso Digital

The attached zip is a FINISHED, tested static website (235 files: 5 HTML pages, robots.txt, sitemap.xml and an assets/ folder). Host it exactly as it is. Do NOT redesign, rewrite, convert to React, re-encode, rename or "improve" anything. This is only a hosting task.

Steps:
1. Unzip the archive into the project's public/ folder, keeping the folder structure (public/index.html, public/privacidade.html, public/termos.html, public/reembolso.html, public/creditos.html, public/robots.txt, public/sitemap.xml, public/assets/...). Overwrite any existing robots.txt, favicon or similar. Commit the real binary files, with unchanged bytes.
2. Make "/" return the exact contents of the zip's index.html as the full HTML document in the first server response (no React app, no iframe, no client-side redirect, no wrapper, no extra CSS, fonts or meta tags). /privacidade.html, /termos.html, /reembolso.html and /creditos.html must likewise return their own files, and also /index.html. If the framework's root route or its own index.html takes precedence over public/index.html, change the routing (for example a server route that returns the raw HTML with Content-Type text/html; charset=utf-8, or removing the conflicting route) so the static document wins, both in preview and in the published build.
3. Query strings such as ?utm_source=youtube must be preserved.
4. Do not add a database, auth, analytics, cookies, a payment integration or any other feature. The purchase buttons already link to an external checkout; leave them unchanged.
5. Verify the production build passes, that public/assets contains 228 files or the same count as in the zip, and that the HTML served at "/" is identical to the zip's index.html. Tell me briefly how "/" is served.

Do not publish; I will do that after checking.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://brasil-submerso-digital.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/de0b1e81-6a5c-45a2-919f-70ecd7bda8a6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
