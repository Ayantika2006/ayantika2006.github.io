# Ayantika Jana — Personal Developer Portfolio

Personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**, hosted on **GitHub Pages** at `https://ayantika2006.github.io/`.

## Local Setup (Windows 11 / PowerShell)

1. Install dependencies:
   ```powershell
   npm install
   ```

2. Add your resume PDF:
   Place your compiled resume inside the `public/` folder with the exact filename:
   ```text
   public/Ayantika_Jana_Resume.pdf
   ```

3. Start the local development server:
   ```powershell
   npm run dev
   ```

4. Test production build locally:
   ```powershell
   npm run build
   npm run preview
   ```

## Deployment to GitHub Pages

Push changes to the `main` branch of `Ayantika2006/ayantika2006.github.io`. The included `.github/workflows/deploy.yml` workflow automatically builds and deploys the site.
