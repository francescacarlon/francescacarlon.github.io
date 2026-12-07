# Francesca Carlon

Personal research website: https://francescacarlon.github.io/

Research, interactive paper explanations, talks, a notebook, and background.
The website uses HTML, CSS, and JavaScript. All interactions run in the browser;
there is no database, paid API, or server application.

## Edit and preview

Use Python 3.12 or later (the publishing workflow uses Python 3.14).
No additional Python packages are needed.

```sh
python3 build.py
python3 -m http.server 8765 --directory dist
```

Open http://localhost:8765/ to preview.

- `content/home.html`: homepage and contact links.
- `content/notebook.html`: notebook articles.
- `build.py`: shared layout, About, talks, papers, and two interactive essays.
- `content/shorter-reasoning.html` and `content/covert-deception.html`: the other interactive essays.
- `content/research-data.json`: reported values for those essays and their CSV downloads.
- `dist/assets/academic.css` and `dist/assets/style.css`: website styling.
- `dist/assets/main.js`, `papers.js`, and `notebook.js`: browser interactions.
- `dist/assets/francesca-carlon-cv.pdf`: the downloadable CV. Replace this file to update the existing link.

Edit the sources, then run `python3 build.py`. Generated HTML in `dist/` is
replaced on each build. Assets in `dist/assets/` are retained; chart data files
are regenerated from the research data.

## Publish

The public repository publishes through GitHub Pages. Every push to `main`
runs `.github/workflows/pages.yml`, builds the website, and publishes `dist/`.
Check the repository's Actions tab for progress. No personal access token or
extra repository secret is needed by the workflow.

Review new notebook articles before committing them for publication.

## Change the address later

Add the domain in the repository's Pages settings and configure its DNS.
The publishing workflow reads the configured site address automatically for
the sitemap and social metadata. For local builds, set `SITE_URL` to the new
address, or update the default in `build.py`.

The website code does not add analytics or tracking cookies. It stores only
the colour-theme preference in the visitor's browser. GitHub's hosting privacy
policy applies separately.
