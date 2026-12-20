const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = path.resolve(__dirname, "..");
const imageRoot = path.join(root, "assets", "images", "design-styles");
const searches = [
  ["architecture", "modern", "Modern Architecture Villa", "modern-villa", "modern-residential-exterior"],
  ["architecture", "contemporary", "Contemporary House Architecture", "contemporary-house", "contemporary-residential-facade"],
  ["architecture", "minimalist", "Minimalist House Architecture", "minimalist-house", "minimalist-concrete-residence"],
  ["architecture", "japanese", "Japanese Modern House Architecture", "japanese-house", "japanese-timber-residence"],
  ["architecture", "traditional-indian", "Indian Haveli Courtyard Architecture", "haveli-courtyard", "traditional-indian-house"],
  ["architecture", "mediterranean", "Mediterranean Villa Architecture", "mediterranean-villa", "mediterranean-courtyard"],
  ["architecture", "tropical", "Tropical House Architecture", "tropical-villa", "tropical-veranda"],
  ["architecture", "classical", "Classical Architecture Columns", "classical-facade", "classical-columns"],
  ["architecture", "neoclassical", "Neoclassical House Architecture", "neoclassical-facade", "neoclassical-residence"],
  ["architecture", "industrial", "Industrial Brick Architecture", "industrial-building", "industrial-warehouse"],
  ["interior", "modern", "Modern Living Room Interior", "modern-living-room", "modern-kitchen-interior"],
  ["interior", "contemporary", "Contemporary Living Room Interior", "contemporary-living-room", "contemporary-interior"],
  ["interior", "minimalist", "Minimalist Living Room Interior", "minimalist-living-room", "minimalist-interior"],
  ["interior", "japandi", "Japandi Interior Natural Wood", "japandi-living-room", "japandi-interior"],
  ["interior", "scandinavian", "Scandinavian Living Room Interior", "scandinavian-living-room", "scandinavian-interior"],
  ["interior", "industrial", "Industrial Loft Interior", "industrial-loft", "industrial-loft-interior"],
  ["interior", "traditional-indian", "Indian Traditional Interior", "traditional-indian-interior", "indian-carved-furniture"],
  ["interior", "mediterranean", "Mediterranean Interior Arched", "mediterranean-interior", "mediterranean-arched-room"],
  ["interior", "mid-century-modern", "Mid-Century Modern Interior", "mid-century-living-room", "mid-century-furniture"],
  ["interior", "luxury-contemporary", "Luxury Contemporary Interior", "luxury-contemporary-interior", "luxury-residential-interior"],
  ["landscape", "tropical", "Tropical Residential Garden", "tropical-garden", "tropical-residential-landscape"],
  ["landscape", "japanese-zen", "Japanese Zen Garden Gravel", "japanese-zen-garden", "zen-stone-garden"],
  ["landscape", "mediterranean", "Mediterranean Garden Olive", "mediterranean-garden", "olive-garden"],
  ["landscape", "contemporary-minimalist", "Modern Minimalist Garden", "minimalist-garden", "contemporary-garden"],
  ["landscape", "formal", "Formal Garden Symmetry", "formal-garden", "formal-geometric-garden"],
  ["landscape", "naturalistic", "Naturalistic Meadow Garden", "naturalistic-garden", "meadow-landscape"],
  ["landscape", "traditional-indian", "Mughal Garden India", "mughal-garden", "traditional-indian-garden"],
  ["landscape", "courtyard", "Courtyard Garden Landscape", "courtyard-garden", "residential-courtyard"],
  ["landscape", "resort", "Luxury Resort Garden Pool", "resort-garden", "tropical-resort-pool"],
  ["landscape", "sustainable", "Rain Garden Native Plants", "rain-garden", "sustainable-landscape"]
];

function safeName(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
}

function allowedLicence(meta) {
  const text = [meta.LicenseShortName?.value, meta.UsageTerms?.value].filter(Boolean).join(" ").toLowerCase();
  return text.includes("cc") || text.includes("creative commons") || text.includes("public domain");
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function run() {
  for (const [discipline, styleName, query, prefix] of searches) {
    const folder = path.join(imageRoot, discipline, styleName);
    fs.mkdirSync(folder, { recursive: true });
    const manifestPath = path.join(folder, "manifest.json");
    const existing = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : { images: [] };
    const seenHashes = new Set();
    let additions = 0;

    const params = new URLSearchParams({
      action: "query",
      generator: "search",
      gsrsearch: `${query} filetype:bitmap`,
      gsrlimit: "12",
      prop: "imageinfo",
      iiprop: "url|extmetadata",
      iiurlwidth: "1800",
      format: "json",
      origin: "*"
    });
    const data = await fetchJson(`https://commons.wikimedia.org/w/api.php?${params}`);
    const pages = data.query?.pages ? Object.values(data.query.pages) : [];

    for (const page of pages) {
      if (additions >= 3) break;
      const info = page.imageinfo?.[0];
      if (!info?.thumburl) continue;
      const meta = info.extmetadata || {};
      if (!allowedLicence(meta)) continue;
      const type = meta.ImageDescription?.value ? "bitmap" : "";
      if (!/\.(jpg|jpeg|png|webp)$/i.test(info.thumburl)) continue;

      const response = await fetch(info.thumburl);
      if (!response.ok) continue;
      const buffer = Buffer.from(await response.arrayBuffer());
      if (buffer.length < 50000) continue;
      const hash = crypto.createHash("sha256").update(buffer).digest("hex");
      if ([...fs.readdirSync(folder).filter((name) => /\.(jpg|jpeg|png|webp)$/i.test(name))].some((name) => {
        try { return crypto.createHash("sha256").update(fs.readFileSync(path.join(folder, name))).digest("hex") === hash; } catch (_) { return false; }
      })) continue;

      const extension = path.extname(new URL(info.thumburl).pathname).toLowerCase() || ".jpg";
      const filename = `${prefix}-${String(additions + 1).padStart(2, "0")}${extension === ".jpeg" ? ".jpg" : extension}`;
      fs.writeFileSync(path.join(folder, filename), buffer);
      seenHashes.add(hash);
      const creator = meta.Artist?.value?.replace(/<[^>]+>/g, "").trim() || "Not recorded";
      const license = meta.LicenseShortName?.value || meta.UsageTerms?.value || "Licence verification required";
      existing.images.push({
        filename,
        alt: `${prefix.replace(/-/g, " ")} reference`,
        status: "review",
        source_url: `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
        source: "Wikimedia Commons",
        creator,
        license,
        attribution: meta.Attribution?.value?.replace(/<[^>]+>/g, "").trim() || "",
        downloaded: new Date().toISOString().slice(0, 10),
        intended_use: "Commercial editorial reference; pending visual and licence approval"
      });
      additions++;
    }
    fs.writeFileSync(manifestPath, JSON.stringify(existing, null, 2));
    console.log(`${discipline}/${styleName}: collected ${additions}`);
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
