# Personal website

A static site written in plain HTML and CSS: no build step and no dependencies.

## Preview locally

```bash
cd myweb
python3 -m http.server 8000
# open http://localhost:8000
```

(Opening `index.html` directly in the browser also works.)

## Files

| File | What it is |
|---|---|
| `index.html` | Home: full-screen animated hero, then "About me / My research / My interests" cards, interests, latest news |
| `about.html` | Details page: photo, links, bio, education, CV download |
| `js/hero.js` | The hero animation (phonons travelling from a crystal into a glass). Tweak `SPACING` or the colours in `color()` |
| `research.html` | Research topic cards |
| `publications.html` | Selected and full publication list |
| `news.html` | Full news list |
| `css/style.css` | All styling. Change `--accent` at the top to change the color |
| `img/` | Photo, figures, favicon |
| `files/cv.pdf` | Your CV. Replace it with the real file and keep the name |

`old_CV/`, `cv_source/` and `notes/` are listed in `.gitignore`, so they are never published (they contain personal data).
The CV is built from `cv_source/` (see its README): `cv_source/build.sh --publish` updates `files/cv.pdf`.

Search for `TODO` to find anything left to fill in:
`grep -n TODO *.html`

## Common edits

- **Add a news item:** copy the top `<li>` in `news.html` and edit it. Update the 3 items on `index.html` too.
- **Add a publication:** copy a `<li>` block in `publications.html`. Add `class="selected"` to highlight it.
- **Add a research topic:** copy an `<article class="card">` block in `research.html`.
- **Research of the day:** the home page features one selected work per day. Edit the list at the top of `js/research-of-the-day.js` (copy a `{ ... }` block; `img` is optional).
- **Change your photo:** overwrite `img/profile.jpg` (square, about 400×400 px).
- **Add a new page:** copy `news.html`, rename it, change the content, and add a `<li>` to the `<nav>` in **every** page.

## Deploy on GitHub Pages

1. Create a public repo on GitHub named exactly `<your-username>.github.io`.
2. Push this folder to it:
   ```bash
   git init && git add . && git commit -m "First version of website"
   git branch -M main
   git remote add origin git@github.com:<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. On GitHub, go to Settings → Pages and set Source to "Deploy from a branch", branch `main`, folder `/ (root)`.
4. After about a minute the site is live at `https://<your-username>.github.io`.

Updates: edit the files, then `git commit -am "update" && git push`.

### Optional: custom domain
Buy a domain (e.g. `yourname.com` / `.ch`) and add a file `CNAME` containing just the domain.
Configure the DNS records as described in the GitHub Pages docs ("Managing a custom domain"),
then enable "Enforce HTTPS" in Settings → Pages.
