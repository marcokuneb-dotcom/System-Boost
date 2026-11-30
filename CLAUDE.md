# Sistema BOOST — contexto para Claude Code

Programa personal (no se publica) de mejora de habilidades inspirado en la Boosted Gear de High School DxD. El usuario lo usa él mismo. Idioma de la interfaz y de los mensajes: **español**.

El concepto completo y todas las reglas acordadas están en `docs/concepto.md`. Léelo antes de cambiar reglas.

## Cómo está hecho

- HTML + CSS + JavaScript sin frameworks ni build. Se abre con doble clic en `index.html` (o `abrir.bat` en Windows).
- **Scripts clásicos, no módulos ES**, para que funcione desde `file://`. Comparten el ámbito global; el orden de carga en `index.html` importa: utils → config → state → rules → anim → views → windows → app.
- Estado en un solo objeto `S`, guardado en `localStorage` con la clave `boost-v4`. Si cambias la estructura, sube la versión (`v`) o añade una migración en `boot()` (ya hay una para el perfil).
- Render: `render()` en `app.js` recalcula y redibuja la pantalla actual (`V`: hexagonos, hoy, balance) y la ventana abierta (`W`). Las barras en vivo se actualizan cada segundo con `tick()` → `updLive()` sin re-render completo.
- Ventanas: `WT` en `windows.js` mapea nombre → [título, clave de ayuda, color, función]. Las ventanas de formulario (`FORMS`) no se re-renderizan solas para no borrar lo que el usuario escribe.
- Eventos: delegación única por `data-act` en `app.js`. Ayuda emergente por `data-tip` con textos en `TIPS` (`config.js`).
- Animaciones: `css/animations.css` y `js/anim.js` (`burst`, `countUp`). El radar del hexágono se interpola en `drawHex()` (`views.js`). Todo respeta `prefers-reduced-motion` mediante `RM()`.

## Reglas clave (resumen; detalle en docs/concepto.md)

- Perfil: nombre, cómo lo llama Ddraig, 3 cualidades innatas, batería (horas por día y por 7 días).
- Cada meta = un hexágono: centro = cualidad innata; 3 pares habilidad/potencial con métrica y línea base. 3 activos recomendados.
- Trabajo **en vivo** (cronómetro): 1 XP/min, ×2 dentro de la ventana Boost (20 min tras calentar), bloquea los demás hexágonos. **Sin cronómetro**: 0,5 XP/min, nunca Boost. "Acabé" solo da reconocimiento de Ddraig, no XP.
- Marcas: candidata al superar el mejor valor; la barra se llena con trabajo en vivo (markWork en rules.js; p.need min, 60 por defecto, editable; Boost cuenta ×2); al llenarse se fija sola, salvo marcas medidas en Boost (m.warm), que piden medición en frío (m.ready). Las marcas son editables: «Editar» corrige el valor (sin dar ni quitar XP) y «×» la borra revirtiendo su XP (guardado en m.xp / m.fxp).
- Divine Dividing: sin debilidad y amenaza con plan, el XP del hexágono vale ½.
- Juggernaut Drive: con consentimiento, reloj hasta 150% del límite diario, daño colateral 3%/30 min, enfriamiento 2 min por min (mín. 1 h).
- Orden del día: tareas diarias (generales o vinculadas a un hexágono) + rutina física del día.
- Balance Breaker: puntuación 0–100 de los últimos 7 días (orden 35, batería 20, cuidado 20, verificado 15, límites 10). Se activa en 85.
- Mensajes de Ddraig y Albion son por hexágono. Tono firme, sin culpa ni humillación.

## Convenciones

- Todo texto de usuario se escapa con `esc()` antes de entrar en HTML.
- Números de XP y tiempos son provisionales: están en `config.js` (`XP_LIVE`, `XP_MANUAL`, `BB_GOAL`, `PRIO`) y en las funciones de `rules.js`.
- Mantener la interfaz minimalista: lo secundario va en ventanas o en ayudas "i".

## Pendientes sugeridos

- Ddraig con IA real (sugerencias para cualquier meta, revisión de evidencia).
- Reglas de progresión segura y botón de "dolor o molestia" en la rutina física.
- Informe semanal de Ddraig contra la línea base.
- Exportar e importar los datos (copia de seguridad en un archivo .json).
- Si algún día se publica: nombres y personajes propios en lugar de los de DxD.
