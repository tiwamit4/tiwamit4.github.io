# Amit Ranjan — AI Engineer portfolio

A responsive portfolio prepared for **https://tiwamit4.github.io**. Built with plain HTML, CSS, and JavaScript; no package installation, API key, or build step is needed.

## Preview

Open `index.html` directly in your browser, or serve this folder:

```powershell
cd D:\code\tiwamit4
python -m http.server 8000 --bind 127.0.0.1
```

Then visit http://127.0.0.1:8000. Stop the server with Ctrl+C.

## Publish on GitHub Pages

1. Create a **public** repository under `tiwamit4` named **`tiwamit4.github.io`**.
2. Upload `index.html`, `styles.css`, `script.js`, `favicon.ico`, `.nojekyll`, and the **entire `assets` folder**, keeping this folder structure. GitHub's **Add file → Upload files** supports dragging the files and folder into the upload area. Alternatively, push this folder using Git.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose **main** and **/ (root)**, then **Save**.
6. After deployment succeeds, open **https://tiwamit4.github.io**.

Official instructions: https://docs.github.com/en/pages/quickstart

If the repository uses another default branch name, select that branch instead of `main`.

## Edit the portfolio

- `index.html`: biography, project cards, professional experience, skills, education, and contact links.
- `styles.css`: colors, layout, illustrations, mobile layout, and print styles.
- `script.js`: project detail descriptions, category filters, mobile navigation, and copy-email behavior.
- `assets/Amit-Ranjan-Resume.pdf`: downloadable résumé. Replace this file to update it.
- `assets/favicon.svg`: source portrait icon.
- `assets/favicon-32.png` and `favicon.ico`: browser tab icons; PNG is used explicitly and ICO also supports automatic browser requests.

The blog-generation project was refreshed on **14 December 2026** using the latest `multi-agent-blog-writing` repository README, frontend/backend documentation, and the supplied `Amit_Ranjan_2yrs.pdf`. Its card and detail view reflect React/TypeScript, FastAPI, topic discovery, citation checks, human approval, autosaved edits, section regeneration, provider fallback, and article exports. Other project descriptions retain their earlier repository review. Professional experience, skills, education, and employment benchmark figures are based on the current supplied résumé. The Llama BERTScore figure is also documented in its repository. Update employment dates and benchmark results when the résumé changes.

Project links open the source repositories. The project illustrations are conceptual diagrams, not application screenshots. The portfolio itself does not run the linked AI applications.

The included résumé is publicly downloadable when the site is published and contains the contact details in the source PDF.

Temporary browser-check dependencies and screenshots, if present, are excluded by `.gitignore`; do not upload `.portfolio-tools` or `.preview` to GitHub. The résumé and source code are the only assets the site needs, and the UI uses system fonts without external font requests.

## Project preview refresh - 30 December 2026

The Blog Writer, Interview Coach, and StreamMind cards include screenshots of local application interfaces. They show empty workspaces with isolated sample API configuration and no generated AI outputs or personal data. Blog Writer and Interview Coach were captured from their local development frontends; StreamMind was captured from its existing local frontend build. The preview badge is added only for the screenshot; the application repositories are not changed.

The screenshots live in `assets/previews/` and open at full size from the cards. They are interface previews, not demonstrations of backend availability or AI output quality. Interview Coach descriptions now reflect its React frontend, daily practice, follow-up questions, progress tracking, and data controls. Employment benchmarks retain their supplied figures and now expose their measurement scope and missing test conditions.
