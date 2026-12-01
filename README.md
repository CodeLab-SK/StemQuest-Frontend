# StemQuest frontend

This repository contains the website and Godot Web export. It is a static site
and can be deployed to Vercel without a build step.

## Deploy to Vercel

Import `CodeLab-SK/StemquestFrontend` in Vercel. Leave the framework preset as
Other, set the build command to empty, and use `.` as the output directory. The
repository root contains the site files and `index.html`.

Before deploying, set `window.STEMQUEST_API_URL` in `config.js` to the public
URL of the separately deployed backend (for example,
`https://your-backend.example.com`). The backend must allow requests from the
Vercel site origin through CORS.

Godot's Web export is configured in `../game/export_presets.cfg` to write to
`frontend/game/index.html`.
