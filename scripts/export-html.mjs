import { readFile, readdir, writeFile } from "node:fs/promises"
import { get } from "node:https"
import { extname, join } from "node:path"
import { build } from "vite"

const site = JSON.parse(await readFile(".figma/make/site.json", "utf8"))
const outputPath = process.argv[2] ?? "portfolio.html"
const mimeTypes = {
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
}

const result = await build({
  mode: "standalone-html",
  base: "/",
  build: {
    write: false,
    cssCodeSplit: false,
    modulePreload: false,
    rollupOptions: {
      input: "src/main.tsx",
      output: { format: "es", codeSplitting: false },
    },
  },
})

const files = Array.isArray(result) ? result.flatMap(({ output }) => output) : result.output
const bundle = files.find((file) => file.type === "chunk" && file.isEntry)
const stylesheet = files.find((file) => file.type === "asset" && file.fileName.endsWith(".css"))
if (!bundle || !stylesheet) throw new Error("The standalone build did not produce JavaScript and CSS.")
if (bundle.imports.length || bundle.dynamicImports.length) {
  throw new Error("The standalone JavaScript still references separate files.")
}

async function listFiles(folder, prefix = "") {
  const files = await readdir(join(folder, prefix), { withFileTypes: true })
  const paths = await Promise.all(files.map((file) => {
    const name = `${prefix}${file.name}`
    return file.isDirectory() ? listFiles(folder, `${name}/`) : name
  }))
  return paths.flat().sort()
}

function dataUrl(bytes, type) {
  return `data:${type};base64,${Buffer.from(bytes).toString("base64")}`
}

async function inlineFile(path) {
  const type = mimeTypes[extname(path).toLowerCase()]
  if (!type) throw new Error(`No MIME type configured for ${path}`)
  return dataUrl(await readFile(path), type)
}

const assetFolder = "public/assets"
const assets = {}
for (const file of await listFiles(assetFolder)) {
  const directory = file.slice(0, file.lastIndexOf("/") + 1)
  // Literal paths survive bundling; galleries with computed names retain their directory prefix.
  if (bundle.code.includes(file) || (directory && bundle.code.includes(directory))) {
    assets[file] = await inlineFile(join(assetFolder, file))
  }
}

async function fetchFontFile(url) {
  const response = await new Promise((resolve, reject) => {
    get(url, {
      headers: { "User-Agent": "Mozilla/5.0 AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36" },
      signal: AbortSignal.timeout(8000),
    }, resolve).on("error", reject)
  })
  if (response.statusCode !== 200) {
    response.resume()
    throw new Error(`HTTP ${response.statusCode}`)
  }
  const chunks = []
  for await (const chunk of response) chunks.push(chunk)
  return Buffer.concat(chunks)
}

let css = String(stylesheet.source)
for (const [rule, url] of css.matchAll(/@import\s+(?:url\(\s*)?["']?(https?:\/\/[^\s"')]+)["']?\s*\)?\s*;/gi)) {
  try {
    css = css.replace(rule, (await fetchFontFile(url)).toString("utf8"))
  } catch {
    css = css.replace(rule, "")
    console.warn(`Could not embed ${url}; installed fonts will be used instead.`)
  }
}

// Keep SF Pro a local system font in the exported document.
css = css.replace(/@font-face\s*\{[^}]*\/font\/SF-Pro_1[^}]*\}/gi,
  '@font-face{font-family:"SF Pro:Regular";src:local("SF Pro Text"),local("Arial");font-weight:400}')

const cssUrls = /url\(\s*(?:"([^"]+)"|'([^']+)'|([^'")\s]+))\s*\)/gi
const references = new Map([...css.matchAll(cssUrls)].map(([rule, double, single, plain]) =>
  [rule, double ?? single ?? plain],
))
const embed = await Promise.all([...references].map(async ([rule, url]) => {
  if (url.startsWith("/assets/")) {
    return [rule, `url("${await inlineFile(`public${url}`)}")`]
  }
  if (!url.startsWith("https://")) return [rule, rule]
  try {
    const bytes = await fetchFontFile(url)
    return [rule, `url("${dataUrl(bytes, "font/woff2")}")`]
  } catch {
    console.warn(`Could not embed ${url}; installed fonts will be used instead.`)
    return [rule, 'local("Arial")']
  }
}))
const embeddedCssUrls = new Map(embed)
css = css.replace(cssUrls, (rule) => embeddedCssUrls.get(rule) ?? rule)
  .replace(/local\("Arial"\)\s+format\([^)]*\)/g, 'local("Arial")')

function escapeHtml(text) {
  return text.replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char])
}

const favicon = site.icons?.icon ?? "/favicon.svg"
const faviconUrl = await inlineFile(favicon.startsWith("/.figma/") ? `.${favicon}` : `public${favicon}`)
const html = `<!doctype html>
<html lang="${escapeHtml(site.language ?? "en")}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(site.title ?? "Portfolio")}</title>
  <meta name="description" content="${escapeHtml(site.description ?? "")}">
  <link rel="icon" href="${faviconUrl}">
  <style>${css.replace(/<\/style\b/gi, "<\\/style")}</style>
</head>
<body>
  <div id="root"></div>
  <noscript>Enable JavaScript to use the keyboard and browse the portfolio.</noscript>
  <script id="portfolio-assets" type="application/json">${JSON.stringify(assets)}</script>
  <script type="module">${bundle.code.replace(/<\/script\b/gi, "<\\/script")}</script>
</body>
</html>
`

await writeFile(outputPath, html)
console.log(`Wrote ${outputPath} (${(Buffer.byteLength(html) / 1e6).toFixed(1)} MB; ${Object.keys(assets).length} embedded images and videos).`)
