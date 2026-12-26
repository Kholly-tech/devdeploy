# Devdeploy - Notes API with PostgreSQL

[![CI](https://github.com/Kholly-tech/devdeploy/actions/workflows/ci.yml/badge.svg)](https://github.com/Kholly-tech/devdeploy/actions/workflows/ci.yml)

## Run checks locally

From the `app` directory, install dependencies and run the linter and tests:

```bash
npm ci
npm run lint
npm test
```

The Docker build runs these checks in a verification stage. Its final runtime
stage includes only production dependencies and the files needed to start the API.

## Run with Docker Compose

Copy the example environment file and set a private password in `.env`:

```bash
cp .env.example .env
```

Start the app and database:

```bash
docker compose up --build
```

The `app` service builds the Node.js API from the `Dockerfile` and is available
at `http://localhost:5005`. The `db` service runs PostgreSQL; the app connects
to it by the Compose service name `db`. Postgres data is stored in the named
`postgres_data` volume and survives stopping or recreating the containers.

Create and list notes:

```bash
curl -X POST http://localhost:5005/notes \
  -H 'Content-Type: application/json' \
  -d '{"title":"First note","body":"Remember to save this"}'
curl http://localhost:5005/notes
```

Stop and remove the containers while keeping the database volume:

```bash
docker compose down
```

Run `docker compose up --build` again to confirm saved notes remain. To also
delete the database data, run `docker compose down --volumes`.

The app reads database settings from environment variables (the Compose setup
uses the `PG*` variables) and retries startup connections while Postgres
becomes ready. Never commit `.env`; `.env.example` contains only placeholder
credentials.
