# Portfolio — Matias Kuperman

Portfolio personal hecho con **Next.js (App Router) + React + TypeScript + Tailwind CSS**, ejecutado con **Bun**.

## Desarrollo

```bash
bun install   # si npm instaló las dependencias, ya están listas
bun run dev   # http://localhost:3000
```

> Nota: en esta carpeta (dentro de OneDrive) la extracción de archivos de `bun install` falla silenciosamente. Si hace falta reinstalar, usar `npm install`; los scripts siguen corriendo con `bun run`.

```bash
bun run build # build de producción
bun run start # servir el build
```

## Imágenes

Los espacios de fotos ya están maquetados. Para completarlas, guardar los archivos en `public/images/` con estos nombres (si un archivo no existe, se muestra un espacio vacío gris automáticamente):

| Sección | Archivos |
|---|---|
| Inicio | `hero-1.jpg` (notebook y café), `hero-2.jpg` (avión), `hero-3.jpg` (bandera Racing), `hero-4.jpg` (dashboard) |
| Sobre mi | `sobre-1.jpg` (UBA), `sobre-2.jpg` (planos), `sobre-3.jpg` (escritorio) |
| Proyectos | `pro-legalmind.png`, `pro-geographie.png`, `pro-studium360.png`, `pro-lautaro.png` |
| Pasión | `racing-1.jpg`, `racing-2.jpg`, `racing-3.jpg`, `racing-4.jpg` (bebé) |
| Viajes | `viaje-1.jpg` (nieve), `viaje-2.jpg` (calle), `viaje-3.jpg` (Coliseo), `viaje-4.jpg` (tranvía) |
| Tiempo libre | `games-1.jpg` (FIFA), `games-2.jpg` … `games-5.jpg` |

Después de agregar imágenes, recargar la página (en producción hace falta `bun run build` de nuevo).
