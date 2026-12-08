# FastAPI Project - Frontend

The frontend is built with [Vite](https://vite.dev/), [Vue 3](https://vuejs.org/) (`<script setup>` + TypeScript), [Vuetify](https://vuetifyjs.com/), [Vue Router](https://router.vuejs.org/), [Pinia](https://pinia.vuejs.org/), [TanStack Query](https://tanstack.com/query/latest/docs/framework/vue/overview) and [vee-validate](https://vee-validate.logaretm.com/) with [zod](https://zod.dev/).

## Requirements

- [Bun](https://bun.sh/)

## Quick Start

From the project root, install the dependencies and start the frontend development server:

```bash
bun install
bun run dev
```

Then open <http://localhost:5173/> in your browser.

Run `uv run bash scripts/prestart.sh` and `uv run fastapi dev` from the `backend` directory, with PostgreSQL running in Docker Compose. See [../development.md](../development.md) for the complete setup.

To serve the frontend with FastAPI, run `bun run build` from the `frontend` directory and open `http://localhost:8000`.

Check `frontend/package.json` to see the other available commands.

## Removing the Frontend

If you are developing an API-only app and want to remove the frontend, you can do it easily:

- Remove the `./frontend` directory.

- In the `backend/app/main.py` file, remove the `app.frontend()` call.

- In the `backend/Dockerfile` file, remove the frontend build stage and the `COPY --from=frontend-build` instruction.

- In the `compose.override.yml` file, remove the `playwright` service.

- In the `.github/workflows/deploy.yml` file, remove the **Set up Bun**, **Install frontend dependencies**, and **Build frontend** steps.

- In the `.fastapicloudignore` file, remove the `!backend/app/frontend/` entry.

Done, you now have an API-only app. 🤓

## Generate Client

### Automatically

- From the project root, run the script:

```bash
bash ./scripts/generate-client.sh
```

- Commit the changes.

### Manually

- Make sure the backend is running.

- Download the OpenAPI JSON file from `http://localhost:8000/api/v1/openapi.json` and copy it to a new file `openapi.json` at the root of the `frontend` directory.

- To generate the frontend client, run:

```bash
bun run generate-client
```

- Commit the changes.

Regenerate the client whenever backend changes affect the OpenAPI schema.

## Using a Remote API

By default, the built frontend uses the same origin as the FastAPI app. If you want to use a remote API while running the Vite development server, you can set the environment variable `VITE_API_URL` to the URL of the remote API. For example, you can set it in the `frontend/.env` file:

```env
VITE_API_URL=https://my-domain.example.com
```

Then, when you run the frontend, it will use that URL as the base URL for the API.

## Code Structure

The frontend code is structured as follows:

- `frontend/src/client` - The generated OpenAPI client (never edit by hand).
- `frontend/src/api` - API client setup (token, 401/403 handling), Vue Query client and query definitions.
- `frontend/src/stores` - Pinia stores for client state (auth token, theme).
- `frontend/src/router` - Routes and navigation guards (`requiresAuth`, `guestOnly`, `requiresSuperuser`).
- `frontend/src/composables` - Reusable logic (`useAuth`, `useToast`).
- `frontend/src/layouts` - Page layouts (auth pages, dashboard).
- `frontend/src/views` - One component per route.
- `frontend/src/components` - Feature components (`admin`, `items`, `settings`) and shared ones (`common`, including the vee-validate form fields and dialogs).
- `frontend/public` - Static assets.

Server state lives in TanStack Query, client state in Pinia. Vuetify components are auto-imported (tree-shaken) by `vite-plugin-vuetify`.

## Linting, Types and Unit Tests

```bash
bun run lint        # ESLint (eslint-plugin-vue + typescript-eslint), with --fix
bun run format      # Prettier
bun run type-check  # vue-tsc
bun run test:unit   # Vitest + Vue Test Utils
```

## End-to-End Testing with Playwright

The frontend includes initial end-to-end tests using Playwright. To run the tests, you need to have the Docker Compose stack running. Start the stack with the following command:

```bash
docker compose run --rm backend bash scripts/prestart.sh
docker compose up -d --wait backend
```

Then, you can run the tests with the following command:

```bash
bunx playwright test
```

You can also run your tests in UI mode to see the browser and interact with it running:

```bash
bunx playwright test --ui
```

To stop and remove the Docker Compose stack and clean the data created in tests, use the following command:

```bash
docker compose down -v
```

To update the tests, navigate to the tests directory and modify the existing test files or add new ones as needed.

For more information on writing and running Playwright tests, refer to the official [Playwright documentation](https://playwright.dev/docs/intro).
