<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/banner-light.svg">
    <img alt="ResumeForge. Build a resume, preview it live, download the PDF." src="docs/media/banner-light.svg" width="880">
  </picture>
</p>

<p align="center">
  A resume builder that runs entirely in your browser. Fill in six sections, watch the resume update as you type, switch between three templates, and download a text-based PDF. No account, and nothing is uploaded.
</p>

<p align="center">
  <a href="https://resumeforge-sam.netlify.app/"><strong>Open ResumeForge</strong></a> ·
  <a href="#run-it-locally">Run it locally</a>
</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-15181c?style=flat-square">
  <img alt="Tailwind CSS 3" src="https://img.shields.io/badge/Tailwind%20CSS-3-15181c?style=flat-square">
  <img alt="PDF via @react-pdf/renderer" src="https://img.shields.io/badge/PDF-%40react--pdf%2Frenderer-15181c?style=flat-square">
  <img alt="No account, no upload" src="https://img.shields.io/badge/your%20data-stays%20in%20the%20browser-0f766e?style=flat-square">
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-15181c?style=flat-square"></a>
</p>

<p align="center">
  <img alt="The preview page. On the left, the Modern, Classic and Minimal templates, with Modern selected. On the right, a sample resume for Jordan Lee, a frontend developer, with summary, work experience, education, skill bars and a project." src="docs/media/resumeforge-preview.webp" width="880">
</p>

## Why

Most online resume builders ask for an account before you can download anything, and some keep your work history on their servers. ResumeForge keeps everything in your browser's local storage and builds the PDF on your machine, so there is nothing to sign up for and nothing to delete afterwards.

## Contents

- [How it works](#how-it-works)
- [The six sections](#the-six-sections)
- [Templates](#templates)
- [Privacy](#privacy)
- [Run it locally](#run-it-locally)
- [Project structure](#project-structure)

## How it works

1. **Build.** The builder walks you through six sections, one step at a time, with a live preview beside the form.
2. **Preview.** The preview page shows the full resume and lets you switch templates. Your content stays the same when you switch.
3. **Download.** The PDF is drawn with `@react-pdf/renderer`, so it contains real text rather than a screenshot of the page. The file is named after you and the template, for example `Jordan Lee_modern.pdf`.

<p align="center">
  <img alt="The builder. A step indicator shows step 1 of 6, cards for Personal Info, Summary and Work Experience, and a live preview of the resume on the right." src="docs/media/resumeforge-builder.webp" width="880">
</p>

## The six sections

| Section | What you enter |
|---|---|
| Personal info | Name, job title, email, phone, location, website and an optional photo |
| Summary | A short professional summary |
| Work experience | Company, position, dates (or "current") and responsibilities, as many entries as you need |
| Education | Institution, degree, field and years |
| Skills | Each skill with a level: Beginner, Intermediate, Advanced or Expert |
| Projects | Title, description, link and technologies |

## Templates

| Template | Look |
|---|---|
| Modern | Blue accents, skill bars, a clear section rule |
| Classic | Serif type and a centered header |
| Minimal | Black and white, monospace type |

Each template has a matching PDF layout, so the download looks like the preview.

## Privacy

Everything you type is saved to `localStorage` under the key `cvMakerData` as you go, so a refresh does not lose your work. Nothing is sent to a server: the site is static files on Netlify and the PDF is generated in the browser. To start over, clear the site's data in your browser.

## Run it locally

You need Node.js 18 or newer.

```sh
git clone https://github.com/SamisDone/ResumeForge.git
cd ResumeForge
npm install
npm start          # development server on http://localhost:3000
npm run build      # production build in build/
```

The live site is deployed from `main` on Netlify with the settings in [`netlify.toml`](netlify.toml).

## Project structure

```
src/
├── pages/          HomePage, CVBuilderPage, PreviewPage
├── components/
│   ├── forms/      one form per section
│   ├── templates/  the on-screen templates
│   └── pdf/        the matching PDF templates
└── context/        CVContext: the resume state, its reducer and the local-storage sync
```

Built with React 19, React Router 7, Tailwind CSS 3, `@react-pdf/renderer` and Lucide icons, on Create React App.

## License

[MIT](LICENSE)
