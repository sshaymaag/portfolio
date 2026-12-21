# Dev Portfolio (React + Vite)

A single-page portfolio structured like a database you're browsing —
content that's naturally document-shaped (bio, MERN projects) renders as
MongoDB-style document cards; content that's naturally tabular (skills,
Laravel projects, work history as migration files) renders as relational
tables. The mix is the point: it mirrors how a MERN + Laravel developer
actually thinks about data. Built to be free to run and free to host.

## 1. Customize your content

Everything you need to edit lives in `src/components/`:

- `Hero.jsx` — your name, one-line pitch, the query console text
- `About.jsx` — bio, edit the fields directly in the JSX
- `Skills.jsx` — the `ROWS` array (add/remove tech tags per category)
- `Projects.jsx` — the `PROJECTS` array — **this is the main section to fill in**.
  Give MERN projects `kind: 'doc'` and Laravel projects `kind: 'row'` and it'll
  render in the matching style automatically.
- `Experience.jsx` — the `HISTORY` array (the `file` field mimics Laravel
  migration filenames — keep the format or drop it, your call)
- `Contact.jsx` — your email / GitHub / LinkedIn links

Colors and fonts are all defined as CSS variables at the top of
`src/index.css` under `:root` if you want to tweak the palette.

## 2. Run it locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## 3. Deploy for free

Pick one — all are free for a static portfolio:

### Vercel (recommended, easiest)
1. Push this project to a GitHub repo.
2. Go to vercel.com, "Add New Project", import the repo.
3. Framework preset: Vite. Click Deploy. Done — you get a free `*.vercel.app` URL.

### Netlify
1. Push to GitHub.
2. netlify.com → "Add new site" → "Import an existing project".
3. Build command: `npm run build`, publish directory: `dist`.

### GitHub Pages
1. `npm install --save-dev gh-pages`
2. In `package.json`, add: `"homepage": "https://<username>.github.io/<repo>"`
   and a script: `"deploy": "vite build && gh-pages -d dist"`
3. In `vite.config.js`, set `base: '/<repo>/'`
4. Run `npm run deploy`.

## 4. Contact form (optional)

The current contact section uses a plain `mailto:` link, so it needs no
backend. If you want an actual form later, Formspree (free tier) lets you
POST a form to their endpoint with zero backend code.

## 5. About the projects you list

If any project was built for an employer, don't deploy the original app
or push their real repo/data. Either link to a version with fake/seed
data, or rebuild a generic version from scratch that shows the same
skills. See the `desc` field in `Projects.jsx` for a placeholder example
of how to phrase that.
