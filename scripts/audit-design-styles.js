const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = path.resolve(__dirname, "..");
const imageRoot = path.join(root, "assets", "images", "design-styles");
const centralManifestPath = path.join(imageRoot, "manifest.json");
const styles = {
  architecture: ["modern", "contemporary", "minimalist", "japanese", "traditional-indian", "mediterranean", "tropical", "classical", "neoclassical", "industrial"],
  interior: ["modern", "contemporary", "minimalist", "japandi", "scandinavian", "industrial", "traditional-indian", "mediterranean", "mid-century-modern", "luxury-contemporary"],
  landscape: ["tropical", "japanese-zen", "mediterranean", "contemporary-minimalist", "formal", "naturalistic", "traditional-indian", "courtyard", "resort", "sustainable"]
};

const report = [];
const exactHashes = new Map();
const repeated = [];
let total = 0;
let missingHeroes = 0;
let missingSourceRecords = 0;
let unregistered = 0;
let invalidPaths = 0;
let licenceReview = 0;
const disciplineCounts = { architecture: 0, interior: 0, landscape: 0 };
const mappedImages = new Map();
let centralManifest = {};

try {
  centralManifest = JSON.parse(fs.readFileSync(centralManifestPath, "utf8"));
} catch (_) {
  report.push("- Missing or invalid central image manifest.");
}

for (const [discipline, styleNames] of Object.entries(styles)) {
  for (const styleName of styleNames) {
    const folder = path.join(imageRoot, discipline, styleName);
    if (!fs.existsSync(folder)) {
      report.push(`- Missing style folder: ${discipline}/${styleName}`);
      missingHeroes++;
      continue;
    }
    const manifestPath = path.join(folder, "manifest.json");
    let manifest = { images: [] };
    if (fs.existsSync(manifestPath)) {
      try { manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")); } catch (_) {
        report.push(`- Invalid manifest JSON: ${discipline}/${styleName}/manifest.json`);
      }
    } else {
      report.push(`- Missing manifest: ${discipline}/${styleName}/manifest.json`);
    }
    const entries = Array.isArray(manifest.images) ? manifest.images : [];
    const approved = entries.filter((image) => image.status === "approved");
    if (!approved.length) missingHeroes++;

    const slug = Object.entries(centralManifest).find(([, image]) => image.category === discipline && image.hero === path.relative(imageRoot, path.join(folder, entries[0]?.filename || "")).split(path.sep).join("/"))?.[0];
    if (!slug) {
      missingHeroes++;
      report.push(`- No central hero mapping: ${discipline}/${styleName}`);
    }

    const registered = new Set(entries.map((image) => image.filename).filter(Boolean));
    for (const file of fs.readdirSync(folder).filter((name) => /\.(jpe?g|png|webp|avif)$/i.test(name))) {
      total++;
      disciplineCounts[discipline]++;
      if (!registered.has(file)) unregistered++;
      const filePath = path.join(folder, file);
      if (!fs.existsSync(filePath)) invalidPaths++;
      const hash = crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
      if (exactHashes.has(hash)) repeated.push(`${exactHashes.get(hash)} and ${discipline}/${styleName}/${file}`);
      else exactHashes.set(hash, `${discipline}/${styleName}/${file}`);
    }

    for (const image of entries) {
      if (!image.filename) continue;
      const filePath = path.join(folder, image.filename);
      if (!fs.existsSync(filePath)) invalidPaths++;
      if (!image.source_url || /not supplied/i.test(image.source_url) || !image.license || /not supplied|verify|unclear|unknown/i.test(image.license) || !image.creator || /not supplied/i.test(image.creator)) missingSourceRecords++;
      if (!image.license || /not supplied|verify|unclear|unknown/i.test(image.license)) licenceReview++;
      if (image.status === "review") licenceReview++;
    }
  }
}

for (const [slug, image] of Object.entries(centralManifest)) {
  const file = path.join(imageRoot, image.hero || "");
  if (!image.hero || !fs.existsSync(file)) {
    invalidPaths++;
    report.push(`- Missing central hero file for ${slug}: ${image.hero || "(empty)"}`);
  }
  if (image.hero && mappedImages.has(image.hero)) {
    report.push(`- Image path is mapped to multiple styles: ${mappedImages.get(image.hero)} and ${slug}`);
  } else if (image.hero) {
    mappedImages.set(image.hero, slug);
  }
  if (!Array.isArray(image.gallery)) report.push(`- Invalid gallery mapping for ${slug}`);
  for (const galleryPath of Array.isArray(image.gallery) ? image.gallery : []) {
    if (!fs.existsSync(path.join(imageRoot, galleryPath))) {
      invalidPaths++;
      report.push(`- Missing gallery image for ${slug}: ${galleryPath}`);
    }
  }
}

const assignmentSections = Object.keys(styles).map((discipline) => {
  const entries = Object.entries(centralManifest)
    .filter(([, image]) => image.category === discipline)
    .map(([slug, image]) => `- ${image.name} (\`${slug}\`): \`${image.hero}\``);
  return `### ${discipline[0].toUpperCase()}${discipline.slice(1)}\n\n${entries.join("\n") || "- No image mappings"}`;
}).join("\n\n");

const output = `# Design Styles Image Audit

## Summary

- Total style-specific image files found: ${total}
- Architecture: ${disciplineCounts.architecture}
- Interior: ${disciplineCounts.interior}
- Landscape: ${disciplineCounts.landscape}
- Missing approved hero images: ${missingHeroes}
- Missing source or licence records: ${missingSourceRecords}
- Unregistered image files: ${unregistered}
- Missing or invalid image paths: ${invalidPaths}
- Images requiring licence or visual approval: ${licenceReview}
- Central manifest entries: ${Object.keys(centralManifest).length}

## Duplicate images

${repeated.length ? repeated.map((item) => `- ${item}`).join("\n") : "- None detected"}

## Validation notes

${report.length ? report.join("\n") : "- Folder structure and manifests are present."}

This report is generated by scripts/audit-design-styles.js. Exact duplicates are detected with SHA-256 hashes. Visual similarity and visual style accuracy require manual review.

## Style image assignments

${assignmentSections}
`;

fs.writeFileSync(path.join(root, "design-styles-image-audit.md"), output);
console.log(output);
