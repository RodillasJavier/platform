# Platform

A full-stack blog platform with a React frontend and Express + MongoDB API, supporting image uploads via AWS S3.

## Structure

```
packages/
  api/      Express + MongoDB REST API
  client/   React + Vite frontend
```

## Local Development

```bash
npm install

# In separate terminals:
npm run dev:api     # starts API on port 9090
npm run dev:client  # starts Vite dev server
```

### API environment (`packages/api/.env`)

```
MONGODB_URI=mongodb+srv://...
PORT=9090
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
S3_BUCKET_NAME=
```

### Client environment (`packages/client/.env.local`)

```
VITE_API_URL=http://localhost:9090/api
```

## Deployment (Render)

This repo includes a `render.yaml` Blueprint. Connect the repo on [render.com](https://render.com) and it will create both services automatically. Set the environment variables listed above in each service's dashboard.
