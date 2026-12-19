# Thrayee Studio

Static, responsive website for Thrayee Studio, built with HTML, CSS, and vanilla JavaScript. The accepted public URL for this site is **https://architecture-studio-website-nine.vercel.app/**.

The original wordmark PNG has an opaque white background. The shared header now blends that background into the warm page surface, and the footer no longer applies a filter that erased the colored logo artwork.

## Pages

- Home: `/`
- About: `/about-thrayee-studio/` (`/about/` redirects to this page)
- Projects: `/projects/`
- Services: `/services/`
- Portfolio: `/portfolio/`
- Contact: `/contact/`

Each route uses its directory's `index.html`; `404.html` provides the not-found page. There is no build step or package dependency.

## Migration audit

- Preserved the published studio story, founder and team profiles, service descriptions, project categories, all 35 project descriptions, phone, email, WhatsApp, and available social links.
- Retained the 51 original page images, local wordmark and crest, and portfolio PDF. Images are served locally; project galleries use native lazy loading. The original PNG files are kept intact rather than lossy-recompressed.
- Restored the Contact page's original Google Maps embed URL. A Google Maps address-search link is also provided.
- Added the requested Name, Email, Country code, Phone number, and Message fields. The original page content exposed no form submission endpoint. The form therefore prepares an email draft with `mailto:`; the visitor must review and send it in their email app. The site does not send, store, or claim to submit messages. If a hosted form is preferred, configure a free form provider and verify its endpoint before changing the form action.
- The source homepage contained generic theme filler and unrelated imagery, so it was not copied. The studio homepage uses exact content from the published About, Services, and Projects pages instead.
- The source lists two address variants: `603, Prabath Signature, Kuakatpally, Hyderabad` on Contact and `603, Prabhath Signature, HMT Shathavahana Colony, Kukatpally, Hyderabad` in the homepage footer. These have not been independently reconciled; the fuller homepage-footer version is displayed.
- Original pages used inconsistent social URLs: Instagram `thrayeestudio` and `thrayee_studio`; LinkedIn company/profile links; and YouTube `@thrayeestudio` and `@Thrayee-Studio`. The available links are retained on the site; confirm the preferred official accounts before launch.
- The source project names and descriptions were preserved, but have not been independently verified as completed client projects. Several names/descriptions read as generic concepts, and claims such as “award-worthy aesthetics” and “decades of combined expertise” need owner verification before being treated as factual.
- Services currently retains two differently worded five-step process sections from the source page. Review whether both are intentional before launch.
- The original map embed points to 17.45, 78.4 (a broad Hyderabad-area location); its precise match to the studio address has not been independently verified.
- Canonicals, Open Graph URLs, sitemap, and robots sitemap use only the accepted Vercel URL below. No custom domain is configured. GitHub Pages/Jekyll workflows and domain configuration have been removed.

## Vercel deployment

Accepted URL: **https://architecture-studio-website-nine.vercel.app/**. No deployment, Vercel project settings, DNS, or domain settings were changed during this audit. Do not create another Vercel project or change the accepted URL.

The existing Vercel project should continue using the repository root, Framework Preset **Other**, no Build or Install Command, repository root as Output Directory, and the existing production branch. This is a static website; there is no build step or dependency installation. Only deploy the approved repository changes to the existing project after approval.

Vercel's normal static-file routing serves the root `index.html`, nested directory `index.html` routes, and `404.html`. No `vercel.json` rewrite is needed.

## Local preview and checks

Run a static server from the repository root:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. There are no package dependencies.
