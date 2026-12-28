# Resume Forge

A responsive resume builder and career toolkit built with React, Vite, Tailwind CSS, and Capacitor.

## Getting started

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. Run the focused utility tests and production build with:

```powershell
npm test
npm run build
```

On Windows PowerShell, use `npm.cmd` if the `npm` script is blocked by execution policy.

## Features

- Responsive landing page, dashboard, guided resume editor, and local resume library.
- Ten professional resume templates with live preview, editable layout, section ordering, accent colors, and fonts.
- Browser-local autosaving, resume duplication, rename, delete, and restore.
- A4 PDF export through the browser print dialog or direct selectable-text PDF download, with multi-page support.
- Share PDFs through compatible apps; Gmail opens a draft and downloads the PDF for the user to attach.
- Profile, experience, internships, education, technical and soft skills, certifications, projects, and social links.
- Grounded summary, description, cover-letter, interview-preparation, ATS keyword, skill-gap, and career-path tools.
- Portfolio page generator and job application tracker.
- Installable desktop and mobile web app with branded icons and offline app-shell caching.

AI-style writing helpers run locally using deterministic text and user-provided resume/job information. No external AI service is connected. ATS results are keyword comparisons and readiness estimates, not a third-party ATS evaluation. No login or account is required; resume and preference data stay in the browser's local storage.

## Android

Install a JDK and Android Studio with the Android SDK, then configure `JAVA_HOME` and `ANDROID_HOME` (or `ANDROID_SDK_ROOT`). From this directory:

```powershell
npm run android:add
npm run android:sync
npm run android:open
```

To build a debug APK from Windows:

```powershell
npm run android:apk
```

The generated APK is at `android\app\build\outputs\apk\debug\app-debug.apk`.

## Install on desktop

For local installation, run `npm run build` followed by `npm run preview`, then open the preview URL Vite prints. The development server does not enable the offline service worker required for installation. In Chrome, choose **Install Resume Forge** from the address-bar install icon or **⋮ → Cast, save, and share → Install page as app**. In Microsoft Edge, choose **Settings and more → Apps → Install this site as an app**. Select the desktop shortcut option if offered, or create one from the browser's installed-app options. The installed app opens in its own window with the Resume Forge icon.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` builds, tests, and deploys the app when changes are pushed to `main`. Enable GitHub Pages with **GitHub Actions** as the build and deployment source in the repository settings.

## Project structure

```text
src/
  components/    Reusable page, editor, and preview UI
  data/          Starter resume and editor section definitions
  utils/         Resume storage, writing helpers, and analysis
  App.jsx        Application state and page composition
  index.css      Tailwind layers and app styles
  main.jsx       React entry point
```
