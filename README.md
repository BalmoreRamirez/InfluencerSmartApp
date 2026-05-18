# Influencer Smart App

Base inicial con Vue 3 + Vite + TypeScript + PrimeVue + Pinia + Vue Router + Axios + ESLint + Prettier + VueUse + Tailwind CSS.

## Requisitos

- Node.js 18+ (recomendado)
- npm 9+

## Uso rapido

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev`: servidor de desarrollo
- `npm run build`: build de produccion
- `npm run preview`: previsualizar build
- `npm run lint`: lint con ESLint
- `npm run format`: formateo con Prettier

## Estructura

- `src/main.ts`: entry point
- `src/router`: rutas
- `src/stores`: estado global (Pinia)
- `src/services/http.ts`: cliente Axios base
- `src/views`: vistas principales

## Desarrollo con datos de prueba (mock)

Este proyecto incluye un mock API y datos de prueba para desarrollo rápido:

- `data.js` en la raíz simula las tablas principales (companies, influencers, campaigns, wallets, transactions, conversations, messages, etc.).
- `src/modules/shared/services/mockApi.ts` expone funciones asíncronas que actúan sobre `data.js`.
- Composables:
	- `src/modules/shared/composables/useApi.ts` — wrapper para `mockApi` (permite cambiar por cliente real más adelante).
	- `src/modules/shared/composables/useAuth.ts` — helpers para sesión (lee/escribe `localStorage` con `session.user` y `session.role`).

Rutas útiles en desarrollo:

- `/login` — Pantalla de login (credenciales de prueba: `admin@gmail.com`, `empresa@gmail.com`, `influencer@gmail.com`, contraseña `1234`).
- `/company` — Dashboard de empresa.
- `/company/campaigns` — Lista de campañas.
- `/company/campaigns/create` — Crear campaña.
- `/company/campaigns/:id` — Detalle de campaña.
- `/company/campaigns/:id/brief` — Editor de brief para la campaña.
- `/company/wallet` — Wallet (comprar créditos).
- `/company/wallet/transactions` — Historial de transacciones.
- `/company/conversation/:ciId` — Conversación por `campaign_influencer` (ejemplo: `ci-1`).

Prueba rápida:

1. `npm install`
2. `npm run dev`
3. Abrir `/login` y usar `empresa@gmail.com` / `1234`.
4. Ir a `/company/wallet` y comprar créditos; luego verificar `/company/wallet/transactions`.

