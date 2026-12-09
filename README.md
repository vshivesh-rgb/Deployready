# DeployReady

The site presents the company’s proposition, assessment pages, legal pages, and conversion paths for adoption services.

## Overview

This project is a lightweight static website built with plain HTML, CSS, and JavaScript. There is no frontend framework, package install, or build step required. It is intended to be hosted as a static site, with GitHub Pages or any other static hosting provider.

The custom domain is already configured in the repository via the `CNAME` file:

- `deployready.ai`

## Project structure

- `index.html` — main landing page
- `assessment.html` — AI readiness assessment and scorecard page
- `privacy-policy.html` — privacy policy
- `terms-of-service.html` — terms of service
- `cookie-policy.html` — cookie policy
- `clarity_ai_real_demo.html` — demo embed / sample case study page
- `sample-report.html` — example report page
- `robots.txt` — SEO crawler rules
- `sitemap.xml` — XML sitemap
- `CNAME` — custom domain entry for GitHub Pages
- `og-image.png` — social preview image
- `hero-bg.mp4` — background video asset

## Local preview

Because this is a static site, you can preview it locally without installing dependencies:

```bash
cd /path/to/deploy-ready
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/
```

A local health check was also verified successfully:

```bash
curl -I http://localhost:8000/
```

This returned an HTTP 200 OK response.

## Deploying with GitHub Pages

This repository is already set up for a custom domain by including a `CNAME` file with:

```text
deployready.ai
```

To publish the site:

1. Push the repository to GitHub.
2. Open the GitHub repository settings.
3. Go to Pages.
4. Select the branch to deploy, typically `main`.
5. Set the folder as `/root` for a static site.
6. Save the configuration.
7. After GitHub publishes the site, ensure custom domain enforcement is enabled.

## Custom domain configuration

For a GitHub Pages custom domain, configure the DNS records at your registrar.

If you want the apex root domain (`deployready.ai`) to work, use these A records:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

If you also want `www.deployready.ai`, add a `CNAME` record pointing to:

```text
vshivesh-rgb.github.io
```

GitHub Pages will also require the custom domain to be verified and HTTPS enabled.

## Notes

- This is a static HTML project; there is no build pipeline or application server.
- The site is designed for SEO, lead generation, and marketing content rather than a dynamic web app.
- If you want to add a contact form, analytics, or CMS integration later, the current structure can be extended without changing the hosting model.

## Recommended next step

The most likely deployment path is:

- keep this repository as the source of truth,
- push to GitHub,
- enable GitHub Pages,
- verify the DNS records for `deployready.ai`, and
- confirm the published site resolves correctly at the live custom domain.
