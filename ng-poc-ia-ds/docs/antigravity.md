# Flujo `/generate-screen` en Google Antigravity

El flujo de generación de pantallas existe en dos versiones con el mismo contenido: `.claude/` para
Claude Code y `.agents/` para Google Antigravity (App, IDE y CLI). Esta ficha recoge cómo se adaptó,
qué hace falta para usarlo y lo que todavía no se ha comprobado dentro de Antigravity.

Migración hecha el 26 de noviembre de 2026, con Antigravity 2.0 instalado en la máquina de desarrollo.
Los formatos salen de la documentación de Antigravity (antigravity.google/docs: subagents, skills,
hooks, mcp, rules) y de la guía que trae la app instalada (`agy-customizations` y
`migrate-agent-settings`). Donde las dos discrepan, se siguió la app instalada y se comprobó contra
sus transcripts.

## Qué hay en cada sitio

| Pieza | Claude Code | Antigravity |
| --- | --- | --- |
| Reglas del proyecto | `CLAUDE.md` | `AGENTS.md` (siempre activas) |
| Orquestador | `.claude/skills/generate-screen/SKILL.md` | `.agents/skills/generate-screen/SKILL.md` |
| Subagentes | `.claude/agents/*.md` | `.agents/agents/*.md` |
| Registro de consumo | hook `SubagentStop` en `.claude/settings.json` → `tools/consumo-claude.mjs` | hook `Stop` en `.agents/hooks.json` → `tools/consumo-agentes.mjs` |
| MCP de Figma | plugin de Figma de Claude | plugin de Figma de Antigravity (servidor `figma`) |
| MCP de zeroheight | conector de claude.ai | `.agents/mcp_config.json` (servidor `zeroheight`) |
| Vista previa y capturas | `.claude/launch.json` (puerto 4210) y panel del navegador | `npx ng serve --port 4210` y `tools/captura-pantalla.mjs` |

## Equivalencias

- **Modelos.** El frontmatter de un agente de Antigravity solo admite niveles: `inherit`, `flash` y
  `pro`. Se mantiene el reparto: analista y revisor en `flash` (antes Sonnet), mapeador en `pro`
  (antes Opus) y el orquestador con el modelo que tenga la conversación. `effort` no tiene
  equivalente y se quitó.
- **Solo lectura.** Antigravity no tiene `disallowedTools`: los agentes declaran la lista de
  herramientas que pueden usar (`tools`) y no se les dan `edit_file` ni `write_file`. Conservan
  `run_command` (catálogo, build, tests, descarga de assets), así que sus instrucciones les prohíben
  modificar el código con él, igual que en Claude Code.
- **Herramientas.** Se usan los nombres de la app instalada, comprobados en sus transcripts:
  `read_file`, `run_command`, `manage_task` y `call_mcp_tool` (llamada a herramientas MCP). La web de
  Antigravity usa otros nombres (`view_file`, `grep_search`…) y avisa de que un nombre que no existe
  puede dejar colgado al subagente.
- **Lanzar subagentes.** El orquestador usa `invoke_subagent` con el nombre del agente como tipo y
  en el mismo checkout (nunca en una rama o worktree propios). El prompt empieza siempre con
  `[agent: <nombre>]`: así se sabe de quién es cada conversación al medir el consumo.
- **Argumentos.** Las skills de Antigravity no tienen `$ARGUMENTS`: la URL del frame se toma del
  mensaje del usuario (`/generate-screen <url>` o en sus palabras).
- **Consumo.** Antigravity no tiene `SubagentStop`. El hook `Stop` corre al terminar cada bucle de
  agente y responde `{"decision":"stop"}` (obligatorio). Como no está documentado si corre también
  en los subagentes, `consumo-agentes.mjs resumen` busca además en los transcripts de Antigravity
  (`~/.gemini/antigravity*/brain/<id>/.system_generated/logs/transcript.jsonl`) las conversaciones
  del flujo. De cada llamada al modelo (paso `PLANNER_RESPONSE`) suma `input_tokens` (entrada
  nueva), `cache_read_tokens` (reutilizado) y `output_tokens`.
- **Navegador.** Antigravity no tiene el panel de vista previa de Claude Code. El revisor sirve la
  app en el puerto 4210 y usa `tools/captura-pantalla.mjs`, que abre Chrome headless por DevTools
  Protocol sin dependencias nuevas: captura de página completa, desborde horizontal y elemento que
  lo causa, encabezados, imágenes sin `alt`, consola, peticiones fallidas y orden de foco con Tab.
  También sirve desde Claude Code.

## Puesta en marcha

1. Abrir la raíz del repositorio como workspace: Antigravity lee `AGENTS.md` y `.agents/` subiendo
   desde la carpeta de trabajo hasta la raíz del repositorio.
2. Plugin de Figma para Antigravity instalado y con sesión iniciada (en esta máquina ya lo está:
   `~/.gemini/config/plugins/figma`). Trae el servidor MCP `figma` y las skills
   `figma-design-to-code` y `figma-code-connect` que usa el flujo.
3. zeroheight: en Customizations › Installed › MCP Servers, autenticar el servidor `zeroheight`.
   Si la cuenta no puede iniciar sesión, el servidor admite las cabeceras `X-API-CLIENT` y
   `X-API-KEY` con una clave de zeroheight: añádelas en la configuración global
   (`~/.gemini/config/mcp_config.json`), nunca en el archivo del repositorio.
4. En la CLI, tras clonar o cambiar la skill: `/skills reload`.
5. Generar: `/generate-screen <url-del-frame>`.

## Pendiente de comprobar en Antigravity

La migración se comprobó fuera de Antigravity: `tools/captura-pantalla.mjs` contra la app en el
puerto 4210, `tools/consumo-agentes.mjs` con transcripts reales y de prueba (también ejecutado como
lo hará el hook, desde `.agents/`), y el build y los tests de la app. No se ha ejecutado todavía una
generación completa dentro de Antigravity. En la primera conviene mirar:

- Que los tres agentes aparezcan en el panel `/agents` y que ninguno se quede colgado al arrancar
  (síntoma de un nombre de herramienta que no existe en `tools`).
- Que los subagentes puedan llamar a los MCP con `call_mcp_tool`. Si no, añadir `inheritMcp: true`
  al frontmatter (campo que la documentación de plugins da por defecto).
- Que se cargue `.agents/mcp_config.json`: la web lo documenta para el workspace, pero la guía de
  la app instalada solo menciona la configuración global y la de los plugins. Si `zeroheight` no
  aparece, copiar la entrada a `~/.gemini/config/mcp_config.json`.
- `commandExecutionPolicy` se dejó en su valor por defecto (`sandbox`): el sandbox no tiene red, así
  que la descarga de assets de Figma pedirá aprobación para ejecutarse fuera. Si molesta, el campo
  admite `off`, `auto` y `eager`, pero la documentación no explica qué hace cada uno.
- Que `consumo-agentes.mjs resumen --desde <inicio>` liste orquestador y subagentes al cerrar la
  primera pantalla.

## Mantenimiento

Los agentes y la skill tienen el mismo cuerpo en las dos versiones. Un cambio en el flujo se hace en
las dos; solo difieren el frontmatter, las secciones «Tools in Antigravity», las notas de solo
lectura, la forma de lanzar subagentes y medir el consumo, y el navegador del revisor.
