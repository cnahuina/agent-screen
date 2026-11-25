# Agent Screen

POC de pantallas Angular 19 con Bricks Design System, generadas desde Figma. La app y su
documentación están en [`ng-poc-ia-ds/`](./ng-poc-ia-ds/); los agentes y la skill del flujo están
en [`.claude/`](./.claude/).

## Requisitos

- Node.js LTS compatible con Angular 19.
- Acceso autenticado al feed privado de Azure Artifacts para los paquetes `@bricks`.

Configura el acceso al feed en un `.npmrc` local dentro de `ng-poc-ia-ds/`. Ese archivo y el registro
local de consumo están excluidos de Git; no publiques tokens ni credenciales.

## Ejecutar la aplicación

Desde `ng-poc-ia-ds/`:

```bash
npm ci
npm start
```

## Compilar y probar

Desde `ng-poc-ia-ds/`:

```bash
npm run build
npm test -- --watch=false --browsers=ChromeHeadless
```
