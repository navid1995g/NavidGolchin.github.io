# Navid Golchin — Portfolio & Résumé

Personal portfolio for Mohammadnavid (Navid) Golchin, a Ph.D. candidate and instructor in Mechanical Engineering at UNC Charlotte.

The website includes projects, experience, education, publications, teaching, service, contact links, and a downloadable résumé. Its original design draws on the fixed dark sidebar, blue accents, and section navigation of https://adaneshp.github.io/.

## GitHub Pages

The public files live in the repository root. In **Settings → Pages**, use **Deploy from a branch**, select **main** and **/ (root)**, and save. The project URL for this repository is:

https://navid1995g.github.io/NavidGolchin.github.io/

## Editing

- `index.html`: page content, publications, projects, and contact links.
- `assets/style.css`: responsive layout and theme.
- `assets/main.js`: mobile navigation and current-section highlighting.
- `assets/navid-golchin.jpg`: portrait supplied in prior work.
- `assets/Navid-Golchin-Resume.pdf`: downloadable résumé.
- `resume.md`: readable résumé source.
- `scripts/generate_resume.py`: PDF generation using ReportLab.

The website uses plain HTML, CSS, and JavaScript with local assets. No package installation, server, API keys, or form service is required.

To serve locally, run `python3 -m http.server 8000` from the repository root. For the separate Sites preview, `python3 scripts/build_static.py` prepares `dist/` using the same public files.

## Content provenance

Professional information was assembled from the owner's résumé and CV and updated with September 2026 teaching and graduation information shared by the owner. Publication links point to publisher or preprint records. MECC 2026 is labeled **accepted**, and arXiv is labeled **preprint**. Soft-robotics numerical results refer to the experiments reported in https://arxiv.org/abs/2506.05741.

The résumé and website use an institutional email and city-level location.
