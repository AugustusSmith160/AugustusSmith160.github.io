# Gus Smith — Static HTML Engineering Portfolio

This version is plain HTML, CSS, and JavaScript. It does not need Node.js, npm, React, or a build step.

## Edit the content

Open `script.js`. The first part contains editable data:
- `site`: email, location, LinkedIn, GitHub, resume.
- `projects`: project titles, descriptions, images, software, skills, GitHub links, report links.
- `skillGroups`: technical skills.
- `experience`: education and work history.

Replace sample information with Gus's real details. Remove anything that is not accurate.

## Add files

- Put project images in `assets/` and set the project's `image` value, e.g. `assets/robotic-arm.jpg`.
- Put Gus's resume at `assets/resume.pdf`.
- Put reports in `assets/` and set a project's `report` value, e.g. `assets/robotic-arm-report.pdf`.

## Publish with GitHub Pages

1. Create a public repository named `gus-smith-portfolio` under Gus's GitHub account.
2. Upload the contents of this folder to the repository root (not the folder itself and not a ZIP).
3. Open repository Settings → Pages.
4. Under Build and deployment → Source, choose **GitHub Actions**.
5. The included `.github/workflows/deploy.yml` publishes the files without a build.
6. Open Actions and wait for `Deploy static HTML to GitHub Pages` to finish.
7. The site URL will be `https://GITHUB-USERNAME.github.io/gus-smith-portfolio/`.

Every push to `main` automatically redeploys.

If the repository has a different name, this static site does not need a Vite base-path change. Keep the workflow's upload path set to `.`.
