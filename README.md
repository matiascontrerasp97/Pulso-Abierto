# Pulso Abierto — Actividad 3
Evolución del proyecto original de la Actividad 2. Node.js 22 recomendado.

## Ejecutar
- `npm install`
- `npm run build`
- `npm test`
- `npm run dev`

Abrir la URL indicada por Vite. Buscar `bi`, marcar Bitcoin, entrar al detalle y recargar. Desmarcar y recargar de nuevo. En DevTools > Application > Local Storage, revisar `pulso-abierto-favorites`: solo debe contener favoritos (y metadatos de persistencia).

## Diagnóstico controlado
En DevTools > Network, seleccionar Offline; consultar precios y comprobar mensaje de error y botón de reintento. Volver a Online y reintentar. Registrar resultados reales y capturas. Las pruebas automatizadas simulan fetch, no consultan CoinGecko.

## Estado de verificación
El entorno de preparación no pudo acceder al registro npm (EAI_AGAIN); instalación, compilación, pruebas y verificación visual pendientes de ejecución local. No se incluyen capturas antiguas como evidencia del módulo 3.

## Compatibilidad de pruebas
En Windows PowerShell puede utilizarse `npm.cmd install`, `npm.cmd run build`, `npm.cmd test` y `npm.cmd run dev` sin cambiar la política de ejecución. El lanzador `scripts/test.mjs` reproduce la configuración de Web Storage que permitió aprobar las seis pruebas en el equipo de validación, cuando Node admite ambas opciones. Usa un archivo temporal y lo elimina al finalizar. El lanzador automatizado se añadió después de esa validación y requiere una nueva ejecución de `npm test` para confirmar su equivalencia. En caso necesario, la alternativa comprobada en PowerShell fue:

```powershell
$env:NODE_OPTIONS="--experimental-webstorage --localstorage-file=./vitest-storage"
npm.cmd exec -- vitest run --environment jsdom
```

No incluir archivos de almacenamiento temporal en la entrega. npm reportó cuatro vulnerabilidades durante la instalación; revisar con `npm audit` antes de un despliegue real. No se aplicó `npm audit fix --force`.
