<div align="center">

<h1>ReadmeGen</h1>

<p><strong>Professional README files, generated in minutes.</strong></p>

<img src="https://img.shields.io/badge/license-MIT-blue" alt="License" />
<img src="https://img.shields.io/badge/version-1.0.0-0A7BBB" alt="Version" />

</div>

## About

ReadmeGen is a README generator with a live Markdown preview. Fill in your project details, installation steps, features, tech stack, screenshots and badges, then export a ready-to-commit `README.md`.

## Features

- **Project information** — name, tagline, description, logo, repository, demo link, author and license
- **Installation & usage** — prerequisites, numbered steps with code blocks, usage example and environment variables
- **Features & tech stack** — feature list plus a searchable catalog of 50+ technologies (badges, list or table)
- **Screenshots & badges** — stacked or grid screenshots, shields.io badges for license, version, stars, issues and more
- **Live preview** — rendered GitHub-style preview and raw Markdown view with line numbers
- **Export** — download `README.md` (Ctrl+S) or copy to clipboard
- **Templates** — web app, CLI tool, JavaScript library and REST API starters
- **Import** — prefill from a `package.json` or a public GitHub repository
- **Layout control** — toggle and reorder sections, table of contents, emoji headings, centered header
- **Autosave** — your work is kept in the browser

## Tech Stack

- **Frontend:** React 18, Vite, marked, DOMPurify, lucide-react
- **Backend:** Node.js, Express
- **Language:** JavaScript

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm 9 or later

### Installation

1. Install all dependencies (root, server and client)
   ```bash
   npm run install:all
   ```
2. (Optional) Create the server environment file
   ```bash
   cp server/.env.example server/.env
   ```
3. Start the API and the client together
   ```bash
   npm run dev
   ```
4. Open http://localhost:5173

### Production

```bash
npm run build   # builds client/dist
npm start       # Express serves the API and the built app on http://localhost:5000
```

### Deploy to GitHub Pages

Every push to `main` builds the app in **static mode** and publishes it with GitHub Actions (`.github/workflows/deploy.yml`). In static mode, templates, imports and export run in the browser, so no server is needed.

1. Push the project to a GitHub repository
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**
3. The site goes live at `https://<your-username>.github.io/<repo-name>/`

To test a static build locally:

```bash
cd client
VITE_STATIC=true npm run build
npm run preview
```

## Environment Variables

Set in `server/.env`:

| Variable | Description | Default |
| --- | --- | --- |
| `PORT` | Port for the Express API | `5000` |
| `GITHUB_TOKEN` | Optional token to raise the GitHub API rate limit for repo imports | — |

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/templates` | List templates |
| `GET` | `/api/templates/:id` | Get one template |
| `POST` | `/api/import/package` | Parse `{ content }` (a package.json string) |
| `GET` | `/api/import/github?repo=owner/repo` | Read a public GitHub repository |
| `POST` | `/api/export` | Return `{ markdown, filename }` as a `.md` download |

The client keeps working if the API is offline: Markdown is generated in the browser and export falls back to a local download.

## Folder Structure

```
readmegen/
├── package.json              # root scripts (dev, build, start)
├── client/                   # React + Vite frontend
│   ├── index.html
│   ├── public/favicon.svg
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── components/
│       │   ├── editor/       # Project, Install, Features, Tech stack, Media, Layout panels
│       │   ├── layout/       # Topbar, Sidebar, EditorPanel, PreviewPanel, Footer
│       │   ├── modals/       # Import & confirm dialogs
│       │   └── ui/           # Field, Repeater, Modal, Panel, Logo
│       ├── context/          # README state + toasts
│       ├── data/             # default state, sections, licenses, tech & badge catalogs
│       ├── hooks/
│       ├── lib/
│       │   ├── markdown/     # generate.js, badges.js, render.js, utils.js
│       │   ├── api.js
│       │   └── score.js
│       └── styles/
└── server/                   # Express API
    └── src/
        ├── index.js / app.js
        ├── routes/
        ├── controllers/
        ├── services/         # package.json parser, GitHub client, tech detection
        ├── data/templates.js
        ├── middleware/
        └── utils/
```

## License

Distributed under the MIT License.

---

<p align="center">Designed &amp; built by Edin</p>
