# Deployment guide

The repository includes `render.yaml` and a `Dockerfile`. The easiest option is Render with MongoDB Atlas.

1. Push the project to GitHub. Do not commit `.env` or the `uploads/` folder.
2. In MongoDB Atlas, add the hosting provider's outbound IP access rule and create a database user with read/write access.
3. In Render, create a Blueprint from this repository. Render reads `render.yaml`, runs `npm ci && npm run client:build`, and starts Express with `npm start`.
4. Set the secret `MONGODB_URI` and `FACULTY_CODE` values in Render. Keep the generated JWT and session secrets private.
5. Open `/api/health` after deployment. A successful response is `{ "status": "ok", "storage": "mongodb" }`.

The production Express server serves the built React app from `client/dist`, so the browser and API share one origin. This keeps the HttpOnly session cookie simple and avoids a separate CORS setup.

## Poster files

Multer saves posters in `uploads/`. On hosts with ephemeral storage, uploaded posters can disappear after a redeploy. For durable production files, attach a persistent disk or move uploads to a cloud media service. MongoDB Atlas still keeps all application data persistent.
