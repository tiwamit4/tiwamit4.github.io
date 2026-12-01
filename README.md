# Amit Ranjan — AI Engineer portfolio

A responsive portfolio prepared for **https://tiwamit4.github.io**. Built with plain HTML, CSS, and JavaScript; no package installation, API key, or build step is needed.

## Preview

Open `index.html` directly in your browser, or serve this folder:

```powershell
cd D:\project\tiwamit4
python -m http.server 8000 --bind 127.0.0.1
```

Then visit http://127.0.0.1:8000. Stop the server with Ctrl+C.

## Publish on GitHub Pages

1. Create a **public** repository under `tiwamit4` named **`tiwamit4.github.io`**.
2. Upload `index.html`, `styles.css`, `script.js`, `.nojekyll`, and the **entire `assets` folder**, keeping this folder structure. GitHub's **Add file → Upload files** supports dragging the files and folder into the upload area. Alternatively, push this folder using Git.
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
- `assets/favicon.svg`: browser tab icon.

Project descriptions are based on public repository READMEs/file lists reviewed on **6 October 2026**. Professional experience, skills, education, and employment benchmark figures come from the provided résumé. The Llama BERTScore figure is also documented in its repository. Employment dates and benchmark results should be updated when the résumé changes.

Project links open the source repositories. The project illustrations are conceptual diagrams, not application screenshots. The portfolio itself does not run the linked AI applications.

The included résumé is publicly downloadable when the site is published and contains the contact details in the source PDF.

Temporary browser-check dependencies and screenshots, if present, are excluded by `.gitignore`; do not upload `.portfolio-tools` or `.preview` to GitHub. The résumé and source code are the only assets the site needs, and the UI uses system fonts without external font requests.
