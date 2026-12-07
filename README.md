<div align="center">

<h1>ReadmeGen</h1>

<p><strong>Professional README files, generated in minutes.</strong></p>

<a href="https://github.com/esnaidinkanakan/readmegen/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue?style=flat" alt="License" /></a>
<a href="https://github.com/esnaidinkanakan/readmegen/releases"><img src="https://img.shields.io/badge/version-1.0.0-0A7BBB?style=flat" alt="Version" /></a>

<p>
  <a href="https://esnaidinkanakan.github.io/readmegen/">Live Demo</a> &middot;
  <a href="https://github.com/esnaidinkanakan/readmegen/issues/new?labels=bug">Report Bug</a> &middot;
  <a href="https://github.com/esnaidinkanakan/readmegen/issues/new?labels=enhancement">Request Feature</a>
</p>

</div>

## 📑 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Usage](#-usage)
- [Environment Variables](#-environment-variables)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

## 📖 About

ReadmeGen is a README generator with a live Markdown preview. Fill in your project details, installation steps, features, tech stack, screenshots and badges, then export a ready-to-commit `README.md`.

## ✨ Features

- **Project information** — Name, tagline, description, logo, repository, demo link and license
- **Installation builder** — Prerequisites, numbered steps with copy-ready code blocks and env variables
- **Tech stack picker** — 50+ technologies shown as badges, a grouped list or a table
- **Screenshots & badges** — Stacked or grid screenshots plus shields.io badges in four styles
- **Live preview** — GitHub-style rendered view and raw Markdown with line numbers
- **One-click export** — Download README.md or copy it to the clipboard (Ctrl+S)
- **Templates** — Start from web app, CLI tool, JavaScript library or REST API presets
- **Smart import** — Prefill from a package.json or a public GitHub repository
- **Layout control** — Toggle and reorder sections, table of contents and emoji headings
- **Autosave** — Your work is kept in the browser

## 🧰 Tech Stack

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or later
- npm 9 or later

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/esnaidinkanakan/readmegen.git
   cd readmegen
   ```
2. Install all dependencies
   ```bash
   npm run install:all
   ```
3. Create the server environment file
   ```bash
   copy server\.env.example server\.env
   ```
4. Start the client and API together
   ```bash
   npm run dev
   ```

## 💡 Usage

Open http://localhost:5173, fill in each tab and click Export README.md (or press Ctrl+S).

```bash
npm run build
npm start
```

## 🔐 Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000
GITHUB_TOKEN=
```

| Variable | Description | Default |
| --- | --- | --- |
| `PORT` | Port for the Express API | `5000` |
| `GITHUB_TOKEN` | Optional token that raises the GitHub API rate limit for repo imports | — |

## 🤝 Contributing

Contributions are welcome! To get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a pull request

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

## 📬 Contact

- **Author:** [Edin](https://github.com/esnaidinkanakan)
- **Email:** <kanakanesnaidin@gmail.com>
- **Project link:** [https://github.com/esnaidinkanakan/readmegen](https://github.com/esnaidinkanakan/readmegen)
