# Thrayee Studio

Static, responsive website for Thrayee Studio, built with HTML, CSS, and vanilla JavaScript. The public website is **https://thrayeestudio.com/**. The repository also has a Vercel deployment at **https://architecture-studio-website-nine.vercel.app/**.

The original wordmark PNG has an opaque white background. The shared header now blends that background into the warm page surface, and the footer no longer applies a filter that erased the colored logo artwork.

## Pages

- Home: `/`
- About: `/about-thrayee-studio/` (`/about/` redirects to this page)
- Projects: `/projects/`
- Services: `/services/`
- Service detail pages: `/services/architecture-design-hyderabad/`, `/services/interior-design-hyderabad/`, `/services/landscape-design-hyderabad/`, `/services/design-and-execution/`
- Project detail pages: `/projects/jubilee-hills-penthouse/`, `/projects/aparna-zenith/`, `/projects/gulmohar-residency/`
- Portfolio: `/portfolio/`
- Contact: `/contact/`
- Terms: `/terms/`

Each route uses its directory's `index.html`; `404.html` provides the not-found page. There is no build step or package dependency. The Vercel deployment exposes a read-only MCP endpoint at `/api/mcp`.

## Migration audit

- Preserved the published studio story, founder and team profiles, service descriptions, project categories, all 35 project descriptions, phone, email, WhatsApp, and available social links. The contact email is shruthi@thrayeestudio.com.
- Retained the 51 original page images, local wordmark and crest, and portfolio PDF. Images are served locally; project galleries use native lazy loading. The original PNG files are kept intact rather than lossy-recompressed.
- Restored the Contact page's original Google Maps embed URL. A Google Maps address-search link is also provided.
- Added the Name, Email, Country code, Phone number, and Message fields. The contact form submits to FormSubmit, which forwards messages to shruthi@thrayeestudio.com. FormSubmit processes the submitted details; the first submission requires confirming the activation email it sends to the studio address. The consultation button links to the contact form.
- The source homepage contained generic theme filler and unrelated imagery, so it was not copied. The studio homepage uses exact content from the published About, Services, and Projects pages instead.
- The owner-confirmed studio address is FCW2+VGC, Kalamandir Ln, Hmt Sathavahana Nagar, Kukatpally, Hyderabad, Telangana 500072.
- The YouTube link is set to the confirmed channel `https://www.youtube.com/@thrayee-studio`. Instagram (`thrayeestudio` vs `thrayee_studio`) and LinkedIn (company/profile links) remain inconsistent in the source and still require confirmation.
- Founder Shruthi Antharam's 6+ years of experience is owner-confirmed and published on Home and About. Team names and designations remain unpublished pending owner details. The current repository and live snapshot previously showed 6+ years in both Home and About; no 15-year claim was found, despite the earlier brief describing one.
- Project category totals are intentionally unpublished; current project category labels conflict with the owner-provided totals.
- Unverified homepage claims about decades of combined expertise, awards, guaranteed delivery, pricing, and client outcomes were replaced with neutral descriptions.
- Services currently retains two differently worded five-step process sections from the source page. Review whether both are intentional before launch.
- The original map embed points to 17.45, 78.4 (a broad Hyderabad-area location); its precise match to the studio address has not been independently verified.
- The custom domain is used as the canonical host, in the sitemap, and in the robots sitemap. GitHub Pages/Jekyll workflows have been removed.

## Agent discovery

- `llms.txt` and `index.md` provide concise text representations, and `.well-known/mcp/server-card.json` describes the read-only MCP tools.
- `.htaccess` enables Markdown negotiation and the homepage `Link` header on Apache-compatible hosting. `vercel.json` provides equivalent Vercel routing and headers.
- `robots.txt` declares `Content-Signal: search=yes, ai-train=no`.

## Vercel deployment

Vercel deployment: **https://architecture-studio-website-nine.vercel.app/**. No deployment, Vercel project settings, DNS, or domain settings were changed during this audit.

The existing Vercel project should continue using the repository root, Framework Preset **Other**, no Build or Install Command, repository root as Output Directory, and the existing production branch. The static site has no build step or dependency installation; `/api/mcp` is a Vercel serverless function.

Vercel's normal static-file routing serves the root `index.html`, nested directory `index.html` routes, and `404.html`. `vercel.json` selects the Markdown homepage for Markdown Accept requests and emits the homepage `Link` header.

## Local preview and checks

Run a static server from the repository root for page content:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. This static preview does not exercise hosting headers or the Vercel MCP function. There are no package dependencies.
