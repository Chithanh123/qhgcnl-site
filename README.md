# QHGCNL · Quan hệ giữa các nước lớn sau Chiến tranh Lạnh

An independent Vietnamese resource on major-power relations since the Cold War. Explore ten topics, dedicated U.S. and China sections, a world map and economic indicators for 15 bilateral relationships.

Nội dung chỉ mang tính chất minh họa, người tạo website không chịu trách nhiệm về nội dung

Select **Chỉ văn bản** on any topic for a continuous sample presentation. For example, `#q9-read` opens the reading view for topic 9. Select text to highlight it or attach a note. Annotations and progress stay in the current browser and origin. Hover over a source label, focus it with the keyboard or tap it to see the references.

Open **Đại sự ký** at `#history` for a chronology of each of the 15 pairs. Compare the US, Russia and China at `#history-triangle` or start with US foreign policy at `#history-1` and select another actor. The atlas uses one year per period (2000, 2007 and 2025). Trade values are reported in each year's dollars, with separate sources for sector data and fiscal years. An example link to the 2007 China–Russia figures is `#map-cn-ru-1`.

## Preview and check

Run these commands from the repository root with Node.js 24 and Python 3 installed.

```sh
node check.cjs
python -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open [the U.S. module](http://127.0.0.1:8080/#us) or [the study guide](http://127.0.0.1:8080/). Press Ctrl+C to stop serving. No package install or build step is required.

## Publish on GitHub Pages

1. [Create an empty repository](https://github.com/new). Choose the visibility you intend and leave the README, license and gitignore options unchecked. A Pages site can be public even if its repository is private.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. If this option is unavailable until your first push, do it after step 3 and rerun the workflow in step 4.
3. From the local Git checkout, replace `OWNER` and `REPOSITORY` with your GitHub account and repository name, then run the two commands below.

   ```sh
   git remote add origin https://github.com/OWNER/REPOSITORY.git
   git push -u origin main
   ```

4. Open **Actions → GitHub Pages**. The successful deployment shows the site URL. To retry after changing Pages settings, select **Run workflow** on `main`.

The usual project address is `https://OWNER.github.io/REPOSITORY/`. Test `#us`, `#china` and `#q4` after the trailing slash. Browser progress is local to the site origin and will start fresh on a different host.

**Starting from a ZIP** — Extract it first. In the folder containing this README, ensure `.github/workflows/pages.yml` is present. Before step 3, run the following commands once to create the Git checkout.

```sh
git init -b main
git add .
git commit -m "Prepare QHGCNL for GitHub Pages"
```

See [GitHub’s guide to choosing a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) for availability and visibility settings.

## Maintain the site

- Edit the files in `dist/` directly. GitHub Actions checks pull requests to `main` and deploys only `dist/` after a successful push or manual run on `main`.
- Keep asset paths relative to the document or stylesheet so the site also works under a repository name. Hash links support direct navigation without server rewrites.
- The ten interactive topics live in `dist/assets/js/data/q1.js` through `q10.js`. The country modules are `us.js` and `china.js`. Edit `reading.js` for spoken versions, `evidence.js` for bilateral indicators and `practice.js` for the general practice bank.
- Run `node check.cjs` before pushing. It checks content consistency, scoring, timer behavior and project-relative assets, including filename case.
- Keep image credits in `dist/assets/js/credits.js` and font licenses in `dist/assets/fonts/`. The **Nguồn tư liệu** dialog lists sources. Videos and linked readings use external services.
