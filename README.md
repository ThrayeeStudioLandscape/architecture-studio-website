# Thrayee Studio

Static, responsive website for Thrayee Studio, built with HTML, CSS, and vanilla JavaScript. The project is prepared for Vercel at **https://thrayee-studio.vercel.app/**.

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
- Canonicals, Open Graph URLs, sitemap, and robots sitemap reference only the Vercel deployment. No custom domain is configured. GitHub Pages workflows and domain configuration have been removed.

## Deploy to Vercel

No deployment has been triggered. To deploy after approving the project in Vercel:

1. In Vercel, choose **Add New → Project** and import `thrayee-studio/architecture-studio-website`.
2. Set the project name to `thrayee-studio`.
3. Use the repository root as the **Root Directory** (`.`) and select **Other** as the Framework Preset.
4. Leave **Build Command** and **Install Command** empty; there is no build or dependency installation.
5. Set **Output Directory** to the repository root (`.`), then deploy. Keep the production branch on `main`.
6. Confirm the production URL is `https://thrayee-studio.vercel.app/`. Do not add a custom domain or change DNS.

Vercel's normal static-file routing serves the root `index.html`, nested directory `index.html` routes, and `404.html`. No `vercel.json` rewrite is needed.

## Local preview and checks

Run a static server from the repository root:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. There are no package dependencies.
