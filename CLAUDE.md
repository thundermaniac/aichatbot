# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run setup
npm run dev
npm run build
npm run lint
npm run test
npm run db:reset
```

Run a single test file:
```bash
npx vitest run src/path/to/__tests__/file.test.tsx
```

## Environment

Copy `.env.example` to `.env` and set `ANTHROPIC_API_KEY`. Without a key, the app falls back to a mock provider that returns static components.

## Architecture

**UIGen** is an AI-powered React component generator. Users describe components in natural language; Claude generates and iteratively edits them with live preview.

### Request flow

1. User types a prompt → `ChatContext` sends it to `/api/chat` with current virtual file system state
2. `/api/chat/route.ts` constructs a system prompt (with Anthropic prompt caching), calls Claude via Vercel AI SDK
3. Claude responds with tool calls (`str_replace_editor`, `file_manager`) that create/modify files
4. Tool results update the `FileSystemContext` in memory
5. Preview iframe re-renders by transforming the virtual FS through Babel (JSX→JS) and resolving imports via esm.sh

### Key abstractions

| Module | Purpose |
|---|---|
| `src/lib/file-system.ts` | In-memory virtual file system — no disk I/O, serializable to JSON for DB persistence |
| `src/lib/provider.ts` | Factory that returns Claude model or mock fallback |
| `src/lib/transform/jsx-transformer.ts` | Babel-based JSX transform + `@/` alias resolution + CDN import mapping |
| `src/lib/contexts/` | `FileSystemContext` (files + selected file) and `ChatContext` (messages + tool state) |
| `src/lib/tools/` | Zod-validated Claude tool definitions (`str_replace_editor`, `file_manager`) |
| `src/lib/prompts/generation.tsx` | System prompt for Claude |

### Data persistence

- **Anonymous**: VFS and messages live only in React state; a recovery key is stored in `localStorage`
- **Authenticated**: On each AI response, messages and VFS JSON are persisted to SQLite via Prisma (`Project.messages`, `Project.data`)
- Schema: `User` → `Project[]`; messages and file data stored as JSON strings

### Preview rendering

The preview iframe is rebuilt on every file change:
1. `jsx-transformer.ts` transforms all `.tsx`/`.jsx` files with Babel Standalone
2. Relative imports and `@/` aliases are resolved within the virtual FS
3. External package imports (e.g. `react`, `lucide-react`) are rewritten to `esm.sh` CDN URLs
4. An HTML document with an import map is injected into a sandboxed `<iframe>`
5. React error boundaries catch and display runtime errors inside the iframe

### Auth

JWT sessions via `jose`. `src/middleware.ts` validates tokens on protected routes. Server actions (`src/actions/`) handle sign-up, sign-in, sign-out, and project CRUD.

### Path alias

`@/*` maps to `./src/*` (configured in `tsconfig.json` and resolved at runtime by the JSX transformer).

## Testing

Tests use Vitest + React Testing Library + jsdom. Test files live in `__tests__/` directories co-located with their source. The jsdom environment is configured in `vitest.config.mts`.
