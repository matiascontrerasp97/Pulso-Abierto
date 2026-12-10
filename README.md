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

**URL pública:** pendiente de publicación.

Importar el repositorio de GitHub en Vercel con el preset Vite. La raíz es la carpeta
que contiene `package.json`, el comando de build es `npm run build` y la carpeta
de salida es `dist`. La regla de `vercel.json` entrega `index.html` al abrir
directamente o recargar una ruta de detalle, como `/criptomonedas/bitcoin`.

## Verificación final

- **Fecha:** 10 de diciembre de 2026.
- **Pruebas:** `npm run test`, 6 aprobadas.
- **Build:** `npm run build` completado. Salida generada en `dist/`.
- **Desarrollo y preview:** recorridos comprobados en Chromium a 360 y 1440 px.
  Se verificaron la validación, los tres precios, la ida y vuelta entre listado y
  detalle, la recarga del detalle, el filtro de favoritos y la persistencia al
  marcar y quitar favoritos. Sin errores de aplicación bloqueantes en esa ejecución.
- **Consulta a CoinGecko:** se obtuvo HTTP 200 con las tres cotizaciones. Ante
  respuestas HTTP 429 en consultas repetidas, se completaron los recorridos del
  navegador reproduciendo la respuesta real guardada.
- **GitHub y Vercel:** commit de entrega preparado localmente. Pendientes el push,
  el despliegue y la verificación de los recorridos desde la URL pública.
