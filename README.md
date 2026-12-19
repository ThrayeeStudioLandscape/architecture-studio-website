# Thrayee Studio

A static, responsive website migration for Thrayee Studio, built with HTML, CSS, and vanilla JavaScript for GitHub Pages.

## Pages and routes

- Home: `/`
- About: `/about-thrayee-studio/` (the `/about/` route redirects here)
- Projects: `/projects/`
- Services: `/services/`
- Portfolio: `/portfolio/`
- Contact: `/contact/`

The original project, services, contact, and portfolio routes are retained. The About page keeps the requested `/about-thrayee-studio/` URL and also accepts the `/about/` link used in the original homepage navigation.

## Migration checklist

- [x] Retrieved the published About, Projects, Services, Portfolio, and Contact page content from the public WordPress REST API.
- [x] Preserved the original project titles, categories, descriptions, service descriptions, five-step process, studio story, team profiles, contact channels, and social links.
- [x] Downloaded and stored all 51 image files referenced by those pages, plus the published wordmark and crest, under `assets/images/`.
- [x] Downloaded the original portfolio PDF to `assets/documents/thrayee-studio-portfolio.pdf`; the Portfolio page embeds it and provides download/open links.
- [x] Added responsive navigation, page metadata, canonical URLs, Open Graph tags, business structured data, sitemap, robots file, 404 page, and the custom-domain `CNAME`.
- [x] Added direct email, phone, WhatsApp, and Google Maps search links. The source contact page exposed a form placeholder, not a configured submission endpoint; no non-working form was copied.
- [ ] The current WordPress homepage is a generic Twenty Twenty-Four/“Études” starter page with unrelated placeholder copy, stock theme photography, and a testimonial. It does not expose a Thrayee-specific homepage story or sections. Those unrelated placeholders were intentionally not migrated. The new home uses the exact studio story, service descriptions, founder introduction, and project descriptions available on the published studio pages.
- [ ] The Contact page did not expose a Google Maps embed or map URL. The Maps link on this site searches Google Maps for the full Hyderabad address shown in the original homepage footer.
- [ ] Before launch, confirm the business address spelling and the inconsistent original Instagram, LinkedIn, and YouTube profile URLs. The website retains the contact-page social links and also records original footer/about links where available.

No page-image or portfolio-PDF URL from the requested source pages remained unavailable during download. The source page descriptions and images are preserved locally rather than loaded from WordPress at runtime.

## Deploy to GitHub Pages

1. Push the repository to the `main` branch.
2. In **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.
3. Add the custom domain `thrayeestudio.com` in Pages settings if it is not already set. The repository includes a `CNAME` file for this domain.
4. Configure the domain DNS at your registrar to point to GitHub Pages. For an apex domain, use GitHub’s current Pages A/AAAA records; for a `www` host, use the CNAME target shown in the Pages settings.
5. After DNS verification and certificate provisioning, enable **Enforce HTTPS** in Pages settings.

The workflow in `.github/workflows/pages.yml` publishes the repository root whenever changes are pushed to `main` and can also be started manually.

## Local preview

Serve the repository root with any static-file server, for example:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. There are no package dependencies or build step.
