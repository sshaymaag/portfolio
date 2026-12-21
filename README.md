# Chaymae Agardouh | Portfolio

My personal portfolio, built with React and Vite to share my work, experience, and the systems I've built for clients in Europe and Morocco.

I used a database-inspired theme throughout the site: document-style cards for narrative content (like my bio and Node/Express projects) and table-style views for structured info (skills, Laravel/MySQL projects, and work history formatted like migration entries).

## Projects featured

- **CAproces:** B2B compliance website and authenticated client portal built with Laravel 12, Blade, React 18 (Inertia.js), Tailwind, Ant Design, ReactFlow, and MySQL. Includes a detail page with screenshots.
- **Marabes Group:** Internal operations and HR web apps built with React, Express, MySQL, and PHP to replace manual Excel workflows.
- **LeGreenz:** Omnichannel restaurant platform in Laravel 10 and MySQL with a 4-language RTL kiosk, POS, kitchen display, online storefront, loyalty wallets, and ERP. Includes a detail page with screenshots.
- **NovaSkill Academy:** 3-role MVC training portal (Node.js, Express, MySQL, EJS, Bootstrap) with encrypted PDF courses and offline payment validation.

Projects can be filtered by stack (`All`, `Laravel & MySQL`, `Node / Express & MySQL`).

## Sections

- **Hero:** quick intro, stack summary, and highlights.
- **About:** background, location (Nador, Morocco, open to remote), languages, and what I work on.
- **Skills:** full-stack web, frontend/UI, databases, QA/delivery, and certifications.
- **Projects:** filterable project cards with case-study views and screenshots for CAproces and LeGreenz.
- **Experience:** dev and teaching roles from 2021 to present.
- **Contact:** email, GitHub, and phone links.

## Built with

- React 18
- Vite 5
- Plain CSS (custom properties in `src/index.css`)

## Structure

```text
public/
  screenshots/   # Project screenshots (caproces, legreenz)
src/
  components/    # Hero, About, Skills, Projects, ProjectDetail, Experience, Contact, Sidebar
  data/          # Case-study data for CAproces and LeGreenz
  App.jsx
  index.css
  main.jsx
```

## Run locally

```bash
npm install
npm run dev
```

Starts the dev server at `http://localhost:5173`.

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Contact

- Email: [ch.agardouh@hotmail.com](mailto:ch.agardouh@hotmail.com)
- GitHub: [@sshaymaag](https://github.com/sshaymaag)
- Phone: +212 687631676
