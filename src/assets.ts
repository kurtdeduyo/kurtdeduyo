const embeddedAssets: Record<string, string> | undefined =
  import.meta.env.MODE === "standalone-html"
    ? JSON.parse(document.getElementById("portfolio-assets")!.textContent!)
    : undefined

export function assetUrl(file: string) {
  if (!embeddedAssets) return `${import.meta.env.BASE_URL}assets/${file}`

  const url = embeddedAssets[file]
  if (!url) throw new Error(`Missing embedded portfolio asset: ${file}`)
  return url
}
