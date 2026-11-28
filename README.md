# Monorepo de portfolios

Dos portfolios de Next.js en un mismo repo, deployados por separado en Vercel.

| App | Carpeta | Estado |
|---|---|---|
| Portfolio Kuper | [`apps/portfolio-kuper`](apps/portfolio-kuper) | ✅ Terminado |
| Portfolio Matias Tenenbaum | [`apps/portfolio-tenenbaum`](apps/portfolio-tenenbaum) | 🚧 En construcción |

## Desarrollo

```bash
npm install          # una sola vez, instala todo

bun run dev:kuper         # app 1 → http://localhost:3000
bun run dev:tenenbaum   # app 2 → http://localhost:3000 (usar otro puerto si corres juntas)
```

## Deploy en Vercel

Importar el repo dos veces (dos proyectos) y en cada uno setear:

- **Root Directory**: `apps/portfolio-kuper` / `apps/portfolio-tenenbaum`
- El resto queda por defecto (Vercel detecta Next.js solo)

Cada proyecto deploya a su propio dominio independientemente.
