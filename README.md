# Secure Notes backend

Express and MongoDB API for the Secure Notes frontend.

## Render deployment

1. Push the contents of this folder to a GitHub repository.
2. In Render, create a Blueprint from the repository using `render.yaml`, or create a Node Web Service with build command `npm ci` and start command `npm start`.
3. Set `MONGODB_URI` to your MongoDB Atlas connection string. Set `JWT_SECRET` to a long random secret. Do not put production credentials in GitHub.
4. After deploying the frontend, set `FRONTEND_ORIGIN` to its exact URL and redeploy the backend.
5. To add an admin account, set `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` as service environment variables, then run `npm run seed:admin` once from the Render shell.

The health check is available at `/health`. For local development, copy `.env.example` to `.env` and fill in the MongoDB URI and JWT secret.
