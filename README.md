# Pulso Abierto

Pulso Abierto es una aplicación que consulta cotizaciones en dólares de Bitcoin,
Ethereum y Solana con la API Simple Price de CoinGecko. Permite buscar por nombre,
abrir el detalle y guardar favoritos en el navegador.

## Tecnologías

React, TypeScript y Vite. React Router administra las rutas, Zustand guarda los
favoritos en `localStorage` y Zod valida el formulario. Las pruebas usan Vitest
y Testing Library.

## Instalación y comandos

Se recomienda Node.js 22 o 24. Desde la raíz del proyecto, instalar las dependencias
con `npm ci`.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run test` | Ejecuta las seis pruebas automatizadas. |
| `npm run build` | Comprueba los tipos y genera el build en `dist/`. |
| `npm run preview` | Sirve el build localmente después de generarlo. |

Abrir la URL que imprime Vite. Para consultar cada moneda, usar `bi`, `et` o
`so`. Probar también una búsqueda de un carácter para ver la validación.

El frontend consulta el endpoint público de CoinGecko y no requiere variables
de entorno. El proyecto no define un script de lint.

## Mejora de mantenibilidad

La tarjeta del listado y la página de detalle repetían la misma configuración de
`Intl.NumberFormat`. Ahora ambas usan `formatUsd` de `src/utils/formatUsd.ts`,
que conserva el formato en USD y reutiliza un único formateador.

Para comprobar el cambio ejecuté las pruebas y compilé el proyecto antes y
después. También consulté las tres monedas en el navegador y comprobé que los
precios se siguieran mostrando en dólares en el listado y el detalle.


## Publicación en Vercel

**URL pública:** https://pulso-abierto-three.vercel.app/

El proyecto se desplegó desde la rama `main` de GitHub con el preset Vite.
Vercel ejecuta `npm run build` y publica la carpeta `dist`. El archivo
`vercel.json` permite abrir y recargar directamente rutas como
`/criptomonedas/bitcoin`.

## Verificación final

- **Pruebas y build (10 de diciembre de 2026):** pasaron las 6 pruebas de
  `npm run test`. `npm run build` generó la carpeta `dist` y se comprobó
  el build local con `npm run preview`.
- **Producción (11 de diciembre de 2026):** se publicó el proyecto en Vercel.
  Se comprobó la carga de la página principal y la recarga de un detalle.
- **Cotizaciones y recorridos:** CoinGecko respondió correctamente al inicio y
  devolvió HTTP 429 en algunas consultas repetidas. Con una respuesta real
  guardada se completó la verificación del formulario, la navegación y la
  persistencia de favoritos en móvil y escritorio.
