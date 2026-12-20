# Navid Golchin — Control Systems & Traffic Dynamics

[Visit the portfolio](https://navid1995g.github.io/NavidGolchin.github.io/) · [One-page résumé](assets/Navid_Golchin_Resume.pdf) · [Academic CV](assets/Navid-Golchin-Resume.pdf) · [Engineering portfolio](assets/Navid_Golchin_Portfolio.pdf)

I am a Ph.D. candidate in mechanical engineering at UNC Charlotte. My research focuses on model predictive control for highway traffic and the performance of autonomous shuttles in mixed traffic.

## Selected projects

- [Highway traffic control](traffic-control.html) compares variable speed limit strategies in simulation. A learning-based controller reduced total delay by 70.2% over 90 minutes compared with uncontrolled traffic.
- [Autonomous shuttle research](https://doi.org/10.3390/machines12110796) examines GPS and operator records for 825 trips on the UNC Charlotte campus.
- [Robotics](robotics.html) covers mechanical design and mobile platforms.
- [Laboratory hardware](hardware.html) presents mechatronics projects for hands-on teaching.
- [Soft robotics](soft-robotics.html) covers my earlier work on pneumatic actuators with shape memory alloy wires. The experimental results are described in [this preprint](https://arxiv.org/abs/2506.05741).

## Site maintenance

The site uses static HTML, CSS and JavaScript. GitHub Pages publishes the root of the main branch. Run `python3 -m http.server 8000` from the repository root for a local preview. The optional `python3 scripts/build_static.py` command creates a separate preview in `dist/`.

- `index.html` contains the homepage, research summary, publications, teaching and contact links. Its link preview uses `assets/highway-control.png`.
- `assets/style.css` and `portfolio.css` style the site. The navigation and project interactions use `assets/main.js` and `portfolio.js`.
- `assets/navid-golchin.jpg` is the portrait.
- [Résumé in Markdown](resume.md) provides a readable summary. The PDFs are separate exports. Preserve the distinct underscore and hyphen filenames when replacing them.
- The legacy ReportLab script `scripts/generate_resume.py` writes to the full CV path. Run it in a separate copy for experiments to preserve the three-page academic CV.

The original sidebar and section navigation drew inspiration from [this portfolio](https://adaneshp.github.io/).
