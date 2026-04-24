# ONE — NIL (web tribute)

Retro, ASCII-styled football manager: Express API + React (Vite). Inspired by classic text-mode management games.

## Prerequisites

- Node.js 20+

## Setup

```bash
npm install
```

## Development

Run API and client together from the **repo root** (the client waits until `/health` responds so the Vite proxy does not hit a dead port):

```bash
npm run dev
```

- Client: [http://localhost:5173](http://localhost:5173) (proxies `/api` to `127.0.0.1:3001`)
- API: [http://localhost:3001](http://localhost:3001)

If you only run `npm run dev` inside `client/`, API calls will fail because nothing is listening on port 3001.

Create a career from the title flow (**N**), pick a club, then use **1 / 2 / 3** for Squad, Fixtures, and Match. Saves are stored as JSON under `server/data/saves/`.

## Production build

```bash
npm run build
npm run start
```

Set `PORT` for the API and serve the client `client/dist` with any static host, or integrate `express.static` for a single deploy.

## API (v1)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/divisions` | Leagues and teams |
| GET | `/api/v1/teams/:id` | Team detail |
| GET | `/api/v1/teams/:id/players` | Squad lists |
| GET | `/api/v1/teams/:id/fixtures` | Schedule for that club |
| POST | `/api/v1/matches/simulate` | Run a seeded friendly (`homeTeamId`, `awayTeamId`, optional `seed`) |
| GET | `/api/v1/saves` | List saves |
| POST | `/api/v1/saves` | New save (`teamId`, optional `name`) |
| GET | `/api/v1/saves/:id` | Load save metadata |

## Cursor rules

Project conventions live in `.cursor/rules/` (`express-backend.mdc`, `react-frontend.mdc`).
