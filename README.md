# Alejandro Lozano: portfolio

Source of [ndrolp.tech](https://ndrolp.tech), built with Astro in Spanish (`/`) and English (`/en/`).

## Commands

| Command | Action |
| :-- | :-- |
| `npm run dev` | Start the local server at `localhost:4321` |
| `npm run build` | Build the site to `dist/` |
| `npm run cv` | Build the site and regenerate both CV PDFs (needs Chromium and the Liberation Sans font) |

## Where to edit

- `src/data/experience.json`: work experience, used by the site and the CV
- `src/data/profile.json`: links, skills, languages, and CV summary
- `src/content/projects/<name>/{es,en}.md`: one case study per project
- `src/i18n/home.ts`: home page text

Run `npm run cv` after changing experience, profile, or project data. Otherwise the PDFs in `public/cv/` will be out of date.

## Deployment

Every push to `main` builds the site and uploads `dist/` to the server (`.github/workflows/deploy.yml`). Files in the server's site folder that are not in the build are deleted. CI does not regenerate the CV PDFs, so commit them after running `npm run cv`.
