# Agent Screen

POC de pantallas Angular 19 con Bricks Design System, generadas desde Figma. La app y su
documentación están en [`ng-poc-ia-ds/`](./ng-poc-ia-ds/); los agentes y la skill del flujo están
en [`.claude/`](./.claude/) para Claude Code y en [`.agents/`](./.agents/) para Google Antigravity.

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

## Generar una pantalla

Con Claude Code o con Google Antigravity, abriendo la raíz de este repositorio:

```text
/generate-screen <url-del-frame-de-figma>
```

En Antigravity hacen falta el plugin de Figma y el servidor MCP de zeroheight con sesión iniciada;
los requisitos y las diferencias con la versión de Claude Code están en
[`ng-poc-ia-ds/docs/antigravity.md`](./ng-poc-ia-ds/docs/antigravity.md).
