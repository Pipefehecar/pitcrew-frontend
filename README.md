# PitCrew Frontend

Interfaz web del chatbot RAG sobre Gran Turismo 7. Permite alimentar el modelo con videos de TikTok, ver la biblioteca de videos indexados y chatear con el ingeniero virtual.

## Stack

- Vite 7 + React 19 + TypeScript
- TailwindCSS v4 (via plugin oficial `@tailwindcss/vite`)
- React Router v7
- Axios para HTTP
- framer-motion para animaciones

## Pre-requisitos

- Node.js >= 20.18 (Vite 7 emite warning si no es 20.19+, pero funciona)
- npm 10+
- El backend corriendo en `http://localhost:8000`

## Setup

```bash
cd pitcrew-frontend
npm install
npm run dev
```

App disponible en `http://localhost:5173`.

## Vistas

| Ruta | Que hace |
|---|---|
| `/` | Chat con el bot. Sidebar con los videos indexados, area de mensajes, selector de provider arriba a la derecha. |
| `/feed` | Pegar URLs de TikTok, ver la animacion de pit-stop mientras procesa, aprobar o rechazar previews. |
| `/library` | Grid de todos los videos indexados con boton para eliminar uno. |

## Estructura

```
src/
├── api/                 # clientes axios por recurso
│   ├── client.ts        # baseURL y timeouts comunes
│   ├── ingest.ts
│   ├── chat.ts
│   ├── videos.ts
│   └── config.ts
├── components/
│   ├── TopBar.tsx           # nav + selector de provider
│   ├── ProviderSelector.tsx # dropdown que cambia el LLM en caliente
│   ├── ChatMessage.tsx      # burbuja con fuentes citadas
│   ├── PreviewCard.tsx      # card aprobar/rechazar
│   ├── VideoCard.tsx        # card de la biblioteca
│   └── FeedingAnimation.tsx # la animacion de pit-stop con framer-motion
├── pages/
│   ├── ChatPage.tsx
│   ├── FeedPage.tsx
│   └── LibraryPage.tsx
├── types/
│   └── index.ts         # tipos espejo de los pydantic models del backend
├── App.tsx              # router
├── main.tsx
└── index.css            # tema Tailwind v4 con paleta de motorsport
```

## Tema visual

Paleta inspirada en automovilismo:
- Fondo: gris carbon `#0a0a0c`
- Paneles: grafito `#15151a`
- Acento: rojo F1 `#e10600`
- Texto: blanco hueso

Variables CSS expuestas en `src/index.css` bajo `@theme` (Tailwind v4) y consumibles como `bg-pit-red`, `text-pit-text-dim`, etc.

## La animacion de feeding

Vive en `components/FeedingAnimation.tsx`. Mientras se procesa la ingesta:

1. **Luces de salida F1** parpadean en secuencia (5 luces, loop continuo).
2. **Pista de carreras** con 3 coches estilizados (SVG) zumbando a distintas velocidades en el fondo.
3. **3 pit boxes** con un mecanico (icono llave inglesa rotando) y un neumatico girando.
4. **Panel de telemetria** en la base con texto que cambia entre fases: descargando, transcribiendo, analizando, resumiendo.

Esta hecho 100% con Tailwind + framer-motion + SVGs inline; no usa ningun asset externo.

## Build de produccion

```bash
npm run build
```

Genera `dist/` listo para servirse. Pruebalo con `npm run preview`.

## Notas

- El timeout de axios esta en 10 minutos porque la ingesta de un solo video puede tardar bastante (Whisper en CPU + LLM call).
- El frontend asume CORS abierto desde el backend para `http://localhost:5173` (configurado en `.env` del backend, variable `CORS_ORIGINS`).
