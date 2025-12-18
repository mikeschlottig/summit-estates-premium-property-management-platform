# Cloudflare Workers React Boilerplate

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mikeschlottig/summit-estates-premium-property-management-platform)

A production-ready full-stack boilerplate for Cloudflare Workers, featuring a React frontend with shadcn/ui, Tailwind CSS, and a type-safe Durable Objects backend using Hono. Includes entities for users and chat boards with real-time messaging, pagination, CRUD operations, and indexing.

## Features

- **Type-Safe Full-Stack**: Shared TypeScript types between frontend and worker.
- **Durable Objects Entities**: Global storage with automatic indexing for users, chats, and messages.
- **Modern React Stack**: Vite, React 18, Tanstack Query, React Router, shadcn/ui components.
- **Backend API**: Hono routes with CORS, logging, error handling, and entity management.
- **Styling**: Tailwind CSS with custom design tokens, animations, and dark mode.
- **Deployment Ready**: One-command deploy to Cloudflare Workers with SPA asset handling.
- **Development Tools**: Hot reload, TypeScript strict mode, ESLint, error reporting.
- **Demo Entities**: Users (CRUD, list), Chats (CRUD, messages with real-time append).

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, Tanstack Query, React Router, Lucide Icons, Sonner (toasts), Framer Motion.
- **Backend**: Cloudflare Workers, Hono, Durable Objects (GlobalDurableObject), SQLite migrations.
- **Shared**: Immer, Zod (via shadcn), UUID.
- **Dev Tools**: Bun, Wrangler, ESLint, Tailwind, PostCSS.

## Quick Start

1. **Prerequisites**:
   - [Bun](https://bun.sh/) installed.
   - [Cloudflare Wrangler](https://developers.cloudflare.com/workers/wrangler/install-and-update/) CLI (`bunx wrangler@latest` for quick try).
   - Cloudflare account and API token configured (`wrangler login` or `wrangler auth login`).

2. **Clone & Install**:
   ```bash
   git clone <your-repo>
   cd <project>
   bun install
   ```

3. **Development**:
   ```bash
   bun run dev
   ```
   Open `http://localhost:3000` (or `${PORT:-3000}`).

4. **Deploy**:
   ```bash
   bun run deploy
   ```

## Local Development

- **Frontend**: Vite dev server with Workers types.
- **Backend**: Hot-reloads `worker/user-routes.ts` (edit routes there; `worker/index.ts` is protected).
- **Types**: Run `bun run cf-typegen` after `wrangler types` for Worker bindings.
- **Seeds**: Mock users/chats auto-seed on first API call.
- **API Endpoints** (prefix `/api`):
  | Method | Endpoint | Description |
  |--------|----------|-------------|
  | GET | `/users` | List users (supports `?cursor` & `?limit`) |
  | POST | `/users` | Create user `{name: string}` |
  | DELETE | `/users/:id` | Delete user |
  | POST | `/users/deleteMany` | Delete many `{ids: string[]}` |
  | GET | `/chats` | List chats |
  | POST | `/chats` | Create chat `{title: string}` |
  | GET | `/chats/:chatId/messages` | List messages |
  | POST | `/chats/:chatId/messages` | Send message `{userId: string, text: string}` |
  | DELETE | `/chats/:id` | Delete chat |

- **Customization**:
  - Add entities: Extend `IndexedEntity` in `worker/entities.ts`.
  - Add routes: `worker/user-routes.ts`.
  - UI: Replace `src/pages/HomePage.tsx`, use shadcn components.
  - Layout: `AppLayout.tsx` for sidebar.

- **Scripts**:
  ```bash
  bun run lint     # Lint
  bun run build    # Build assets
  bun run preview  # Preview build
  ```

## Deployment

Deploy to Cloudflare Workers with SPA routing (assets served, API via `run_worker_first`).

1. Configure `wrangler.jsonc`:
   - Set `name` to your project slug.
   - Add `vars` or secrets: `wrangler secret put NAME`.

2. Deploy:
   ```bash
   bun run deploy  # Builds + wrangler deploy
   ```

3. Custom Domain (optional):
   ```bash
   wrangler pages domain add yourdomain.com
   ```

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mikeschlottig/summit-estates-premium-property-management-platform)

**Notes**:
- Durable Objects use SQLite (auto-migrates).
- Assets: `dist/` built by Vite, served via Workers Assets.
- Observability: Enabled via `wrangler.jsonc`.

## Architecture

```
Frontend (Vite/React) ── api-client.ts ── Worker (Hono)
                                    │
                                    ├── GlobalDurableObject (Storage/Index)
                                    ├── UserEntity (Indexed)
                                    └── ChatBoardEntity (Indexed + Messages)
```

- **Entities**: One DO per entity ID, global storage via `core-utils.ts`.
- **API**: `ok/bad/notFound` helpers, auto-seeding.
- **Frontend**: QueryClient, ErrorBoundary, ThemeToggle, AppLayout.

## Contributing

1. Fork & PR.
2. Follow TS strict, ESLint rules.
3. Test API/UI changes.

## License

MIT. See `LICENSE` for details.