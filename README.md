# QHGCNL · Quan hệ giữa các nước lớn sau Chiến tranh Lạnh

An independent Vietnamese resource on major-power relations since the Cold War. Explore ten topics, dedicated U.S. and China sections, a world map and economic indicators for 15 bilateral relationships.

Nội dung chỉ mang tính chất minh họa, người tạo website không chịu trách nhiệm về nội dung

Select **Chỉ văn bản** on any topic for a continuous sample presentation. For example, `#q9-read` opens the reading view for topic 9. Select text to highlight it or attach a note. Annotations and progress stay in the current browser and origin. Hover over a source label, focus it with the keyboard or tap it to see the references.

Open **Đại sự ký** at `#history` for a chronology of each of the 15 pairs. Compare the US, Russia and China at `#history-triangle` or start with US foreign policy at `#history-1` and select another actor. The atlas uses one year per period (2000, 2007 and 2025). Trade values are reported in each year's dollars, with separate sources for sector data and fiscal years. An example link to the 2007 China–Russia figures is `#map-cn-ru-1`.

## Preview and check

Run these commands from the repository root with Node.js 24 and Python 3 installed.

```sh
node check.cjs
python -m http.server 8080 --bind 127.0.0.1 --directory .
```

Open [the U.S. module](http://127.0.0.1:8080/#us) or [the study guide](http://127.0.0.1:8080/). Press Ctrl+C to stop serving. No package install or build step is required.

## Publish on GitHub Pages

[Open the website](https://chithanh123.github.io/qhgcnl-site/)

Use **Settings → Pages → Deploy from a branch → main → / (root)**. The homepage and assets are at the repository root. GitHub Pages publishes pushes to this branch automatically. The workflow in this repository checks content and paths. The old `dist/` URL redirects to the root and preserves links to individual topics.

## Maintain the site

- Edit `index.html` and `assets/` directly. Keep `.nojekyll` so Pages serves the static website unchanged.
- Keep asset paths relative to the document or stylesheet so the site also works under a repository name. Hash links support direct navigation without server rewrites.
- The ten interactive topics live in `assets/js/data/q1.js` through `q10.js`. The country modules are `us.js` and `china.js`. Edit `reading.js` for spoken versions, `evidence.js` for bilateral indicators and `practice.js` for the general practice bank.
- Run `node check.cjs` before pushing. It checks content consistency, scoring, timer behavior and project-relative assets, including filename case.
- Keep image credits in `assets/js/credits.js` and font licenses in `assets/fonts/`. The **Nguồn tư liệu** dialog lists sources. Videos and linked readings use external services.
