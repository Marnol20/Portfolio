# My Portfolio

This project contains a React frontend and an Express backend:

```text
my-portfolio/
├── frontend/   # React app
└── backend/    # Express API
```

## Setup

Install dependencies for both applications:

```bash
npm install
npm run install:all
```

Start the frontend and backend together:

```bash
npm start
```

- Frontend: http://localhost:3000
- Backend health check: http://localhost:5000/api/health

The frontend proxies `/api` requests to the backend during development. To run
the applications separately, use `npm run start:frontend` or
`npm run start:backend`.

## Deploy with Vercel and Railway

Deploy the two folders as separate services:

### Railway backend

1. Create a new Railway project and deploy this repository.
2. Set the Railway service root directory to `backend`.
3. Add these variables in Railway:

   ```text
   SECRET_KEY=<your-secret-key>
   FRONTEND_URL=https://<your-vercel-domain>
   ```

   Railway provides `PORT` automatically.
4. Generate a public Railway domain. The backend health check will be available
   at `https://<your-railway-domain>/api/health`.

### Vercel frontend

1. Import the same repository as a new Vercel project.
2. Keep the repository root as the project root. The included `vercel.json`
   builds and serves the `frontend` app.
3. Add this Vercel environment variable for Production:

   ```text
   REACT_APP_API_URL=https://<your-railway-domain>
   ```

4. Redeploy after adding the variable.

After both deployments are live, update Railway's `FRONTEND_URL` with the
actual Vercel URL and redeploy the Railway service if necessary. Never put
`SECRET_KEY` in Vercel variables or frontend code; `REACT_APP_*` values are
bundled into the browser and are public.
