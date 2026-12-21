# Whatsapp Messenger

Plataforma independiente de mensajería para web y Android. El proyecto no utiliza infraestructura privada ni API internas de WhatsApp/Meta.

## Tecnologías
- **Web:** React, TypeScript y Vite.
- **Android:** React Native y Expo.
- **Backend:** NestJS sobre Node.js.
- **Base de datos:** PostgreSQL.
- **Tiempo real:** Socket.IO, previsto para la siguiente etapa.
- **Monorepo:** pnpm workspaces.

## Estructura
- `apps/api`: API backend.
- `apps/web`: cliente web.
- `apps/mobile`: aplicación Android.
- `database`: esquema y migraciones.
- `docs`: documentación y hoja de ruta.

## Requisitos
Node.js 22 o superior, pnpm 9 o superior, Docker Desktop y Android Studio para ejecutar Android.

## Inicio local
1. Copia `.env.example` a `.env`.
2. Instala dependencias: `pnpm install`.
3. Inicia PostgreSQL: `docker compose up -d db`.
4. Inicia la API: `pnpm dev:api`.
5. Inicia la web: `pnpm dev:web`.
6. Inicia Android: `pnpm dev:mobile`.

## Estado actual
La estructura inicial del monorepo está creada. La web y Android tienen una pantalla de bienvenida; la API expone `GET /api/health`. La mensajería real, autenticación, contactos, grupos y notificaciones todavía están pendientes.

## Seguridad
- No subir contraseñas, tokens ni claves reales.
- La autorización debe comprobarse en el backend.
- Los archivos privados deben protegerse con permisos y enlaces temporales.
- No se afirmará que existe cifrado de extremo a extremo hasta implementarlo y verificarlo.

Consulta `docs/ROADMAP.md` para ver las siguientes etapas.
