import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { siteMeta, staticRoutes } from "../src/data/siteMeta.js";

const distDir = join(process.cwd(), "dist");
const indexPath = join(distDir, "index.html");
const baseHtml = readFileSync(indexPath, "utf8");

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`Could not find metadata tag: ${pattern}`);
  return html.replace(pattern, replacement);
}

function renderMetadata(html, route) {
  const canonical = new URL(route.path, siteMeta.url).href;
  let output = replaceTag(html, /<title>.*?<\/title>/s, `<title>${route.title}</title>`);
  output = replaceTag(
    output,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
    `<meta name="description" content="${route.description}" />`,
  );
  output = replaceTag(
    output,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/s,
    `<link rel="canonical" href="${canonical}" />`,
  );
  output = replaceTag(
    output,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/s,
    `<meta property="og:title" content="${route.title}" />`,
  );
  output = replaceTag(
    output,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/s,
    `<meta property="og:description" content="${route.description}" />`,
  );
  output = replaceTag(
    output,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/s,
    `<meta property="og:url" content="${canonical}" />`,
  );
  output = replaceTag(
    output,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/s,
    `<meta name="twitter:title" content="${route.title}" />`,
  );
  output = replaceTag(
    output,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/s,
    `<meta name="twitter:description" content="${route.description}" />`,
  );
  return output;
}

for (const route of staticRoutes) {
  const html = renderMetadata(baseHtml, route);
  if (route.path === "/") {
    writeFileSync(indexPath, html);
    continue;
  }

  const routeDir = join(distDir, ...route.path.split("/").filter(Boolean));
  mkdirSync(routeDir, { recursive: true });
  writeFileSync(join(routeDir, "index.html"), html);
}

const notFoundHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Page retired - Ruochen Feng</title>
    <style>
      :root { font-family: Arial, sans-serif; color: #15251f; background: #f4f7f5; }
      * { box-sizing: border-box; }
      body { min-height: 100vh; display: grid; place-items: center; margin: 0; padding: 24px; }
      main { width: min(620px, 100%); border-top: 4px solid #18392e; padding-top: 28px; }
      p { color: #52645d; line-height: 1.65; }
      a { color: #245a47; font-weight: 700; }
    </style>
  </head>
  <body>
    <main>
      <p>404</p>
      <h1>This page is no longer available.</h1>
      <p>The portfolio has been reorganized. Retired research pages do not preserve earlier content.</p>
      <a href="/">Return to Ruochen Feng's portfolio</a>
    </main>
  </body>
</html>`;

writeFileSync(join(distDir, "404.html"), notFoundHtml);
