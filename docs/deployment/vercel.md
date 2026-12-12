# Vercel deployment configuration

The Dr Notely monorepo is connected to the Vercel team `brave290's projects` (`team_9dstU4jbGuvZJdfY01pmBgyV`) through the GitHub repository `founda290/dr-notely`.

## Project mapping

| Product         | Vercel project      | Project ID                         | Root directory | Framework | Node runtime |
| --------------- | ------------------- | ---------------------------------- | -------------- | --------- | ------------ |
| Landing website | `dr-notely-landing` | `prj_ersgXeOMALiZleAgrwQNLO86eLOZ` | `apps/landing` | Next.js   | 24.x         |
| Web application | `dr-notely-web`     | `prj_KUndY2cxRAAxzLEvLg2LAP4XAb7K` | `apps/web`     | Next.js   | 24.x         |
| API             | `dr-notely-api`     | `prj_di8HuN5nMssIPbLcKDa8jnflAOJr` | `apps/api`     | Node      | 24.x         |

All three projects are linked to the `main` production branch. Preview deployments are disabled for all three projects; only production deployment behavior remains enabled. They are connected for automatic Git deployments, but no deployment was triggered while the app directories are still foundation placeholders.

## Environment boundaries

The API project has an encrypted `DATABASE_URL` configured for development, preview, and production. It points to the dedicated Neon `dr_notely` database and must never be exposed to client bundles or committed to source control.

The web and landing projects should call the API through a deployment URL or configured public domain. They do not receive database credentials. Public client variables must use the framework's explicit public prefix only when the value is safe to expose.

## Before first deployment

- Add the Next.js application shells under `apps/web` and `apps/landing`.
- Add a Vercel-compatible API entrypoint under `apps/api` or choose a separately hosted worker for long-running jobs.
- Set the API base URL in the web and landing Vercel environments after the first API deployment receives a stable URL.
- Attach production domains only after the corresponding deployment has passed checks.
