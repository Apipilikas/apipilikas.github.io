# Personal Website & Portofolio

My personal website built with React and TypeScript, featuring a custom CI/CD pipeline that automatically generates my resumes directly from the site's translation data.

## Key Features

- **Single Source of Truth:** Both the portfolio website and the resumes retrieve data from the same translation files, eliminating duplicate content maintenance.
- **Custom Translation Resolver:** Decoupled from React hooks (`useTranslation`), a standalone resolver loads translations files and resolves keys (`[pageId].[key].[nextKey]`) in Node.js. This feature is utilized mostly in generating the resumes.
- **Automated Resune Generation:** Compiles a dedicated React resume template with the SCSS styles to static HTML and renders A4 PDFs via **Playwright** (Chromium).
- **Live Dev Preview:** Isolated preview mode (`npm run watch:resumes`) watches resume template changes and live reloads an embedded `<iframe>`.
- **CI/CD Deployment:** GitHub Actions automatically regenerates the PDF resumes on push to `main` branch, commits the generated resumes back to the repository, and build and deployes the site to `gh-pages`.

## Tech Stack

- **Frontend:** React, TypeScript, SCSS
- **Resume generator:** Playwright, `tsx`, Sass, Node.js
- **CI/CD:** GitHub Actions, GitHub Pages (`gh-pages`)

## Commands

The supported and available scripts are the following:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm run start:resumes`

Runs `npm start` alongside `npm run watch:resumes` for live resume previewing.

### `npm run watch:resumes`

Watches resume template files and regenerates preview HTML.

### `npm run build:resumes`

Compiles `Resume.tsx` and exports PDF resumes to `public/resumes/`

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run deploy`

Publishes the compiled `build` directory to the `gh-pages` branch alongside with `npm run predeploy` that runs `npm run build`.
