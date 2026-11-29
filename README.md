# SKY888 Commercial Spaces

<<<<<<< HEAD
TeSKY888 uses a single repository with separate static frontend and Express API workspaces.
=======
SKY888 uses a single repository with separate static frontend and Express API workspaces.
>>>>>>> origin/gab

## Local development

- Install dependencies: `npm install --ignore-scripts=false`
- Run the API: `npm start`
- Run tests: `npm test`
- Create an administrator: `npm run create-admin --workspace backend`
- For local API requests, set `backend/.env` as needed. The SQLite database defaults to `backend/data/sky888.db` outside production.

## Vercel

Set the Vercel project root directory to `frontend/`. Configure `frontend/js/config.js` with the public HTTPS API origin. Do not place secrets in frontend files or Vercel public variables.

## DigitalOcean Droplet

Set these runtime values outside the repository:

- `NODE_ENV=production`
- `DB_PATH=/var/lib/sky888/sky888.db`
- `FRONTEND_ORIGINS=https://www.example.com`
- `ADMIN_EMAIL` and `ADMIN_PASSWORD`

`DB_PATH` must be absolute in production and point outside the application checkout. Create the database directory on a durable volume, restrict it to the non-root service account, and run the Node process through a TLS reverse proxy. Keep the firewall limited to SSH and the reverse-proxy ports.

Create a consistent backup with:

`node backend/scripts/backup-db.js /var/lib/sky888/sky888.db /var/backups/sky888/sky888.db`

Test restoration regularly and keep encrypted backups off the Droplet.

