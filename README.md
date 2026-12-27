# Petaluna Tales — Free Books Website 🌸

Premium static site for Hosna's free kids books. **Download FREE Coloring Book & Story Book Here! 🎁**
Tiny stories. Big hearts.

## Publish on GitHub Pages
1. Create a GitHub repo (e.g. `petaluna-free-books`) and push this folder's contents to `main`.
2. Repo **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main` / `(root)`. Save.
3. Site goes live at `https://<username>.github.io/petaluna-free-books/` in a minute or two.
   - Tip: name the repo `<username>.github.io` for a root URL with no path.
4. `.nojekyll` is included so GitHub serves files as-is.

## Daily books update
Each day, replace/add PDFs in `books/` and update the two book cards in `index.html`
(title, page count, cover image in `assets/`), then commit & push. Keep filenames stable
(`petaluna-free-coloring-book.pdf`, `petaluna-free-story-book.pdf`) so download links never break.

## Structure
- `index.html` — hero, today's free books, daily promise, friends, New Year specials, channels, parents
- `styles.css` — garden-gradient premium design, responsive, reduced-motion friendly
- `script.js` — floating petals + scroll reveal
- `assets/` — logo, banners, book covers, friend cards (optimized JPGs)
- `books/` — free PDFs (36-page coloring book, story book)

## Channels
- English: https://www.youtube.com/@PetalunaTales
- Hindi: https://www.youtube.com/@PetalunaKahani

Books are free for personal, home and classroom use.
