# Iman Suleyman — Portfolio

## Run
Requires Node.js 20+.

    npm install
    npm run dev        # open http://localhost:5173
    npm run build      # production files in dist/
    npm run preview

## Before publishing (src/data.js)
1. Add your email. Until then, the form opens a draft with no recipient.
2. Replace the GitHub and LinkedIn URLs with your profiles.
3. Set each project's `repo` and `demo` URLs.
4. Put your photo and project screenshots in `public/`, then set `photo` and `image` (e.g. '/forum.png').
5. Check the project descriptions and tech tags.
6. Replace `public/Iman-Suleyman-CV.pdf` with your full CV (same name).

The contact form uses `mailto:`, so it sends through the visitor's email app.

## Deploy
Import the repo into Vercel or Netlify. Build command `npm run build`, output `dist`.
