# Sistema BOOST

Programa personal de mejora de habilidades inspirado en la Boosted Gear. Es de uso privado: no se publica ni se instala.

## Cómo abrirlo

- **Windows:** doble clic en `abrir.bat`, o directamente en `index.html`.
- Se abre en tu navegador (Chrome o Edge van bien). No necesita internet ni servidor; solo las fuentes tipográficas se descargan si hay conexión.
- Tus datos se guardan en el navegador (localStorage). Si cambias de navegador o borras los datos del sitio, empiezas de cero.
- Al abrirlo por primera vez verás datos de ejemplo. Para empezar el tuyo: **Perfil → Empezar de cero**.

## Estructura

```
index.html          Página principal: marcado de las tres pantallas y orden de los scripts
abrir.bat           Abre el programa en tu navegador (Windows)
css/base.css        Estilos y colores (carmesí, verde joya, dorado, plateado)
css/animations.css  Animaciones: ventanas, pantallas, hexágono, barras en vivo, anuncios
js/utils.js         Utilidades de DOM, fechas y formato
js/config.js        Constantes, valores de XP, textos de ayuda, plantillas de sugerencias
js/state.js         Estructura de datos, parser de rutinas, datos de ejemplo, guardado
js/rules.js         Reglas del sistema (batería, Boost, marcas, Juggernaut Drive, Balance Breaker...)
js/anim.js          Anuncios grandes (BOOST!, BALANCE BREAKER) y contadores que suben
js/views.js         Pantallas Hexágonos, Hoy y Balance; hexágono animado
js/windows.js       Ventanas: Entrenar, Marcas, Límites, Ddraig, Detalles, Rutina, Perfil...
js/app.js           Eventos, navegación, render y arranque
docs/concepto.md    Documento de concepto con todas las reglas acordadas
CLAUDE.md           Contexto para seguir desarrollando con Claude Code
```

Los scripts son clásicos (no módulos ES) a propósito: así funciona con doble clic, sin servidor. Comparten el ámbito global y **el orden de carga en `index.html` importa**.

## Animaciones

- Ventanas que suben con rebote suave y se cierran hacia abajo (en el celular, como hoja inferior).
- Cambio de pantalla con entrada suave; tarjetas y barras que crecen al entrar.
- Hexágono que crece desde el centro al cambiar de meta y se transforma al ganar XP; rombos de marca que aparecen con un salto.
- Anillo punteado que gira durante la ventana Boost o el trabajo en vivo, y núcleo que late mientras corre el cronómetro.
- Barras en vivo con rayas en movimiento (trabajo en vivo y Juggernaut Drive).
- Anillo del Balance Breaker que se llena y número que sube; armadura verde que pulsa cuando está activo.
- Anuncios grandes: BOOST!, TRANSFER, MARCA FIJADA, ORDEN COMPLETO, JUGGERNAUT DRIVE, BALANCE BREAKER.
- Todo se desactiva si el sistema tiene activado "reducir movimiento".

## Nota

Los nombres Ddraig, Albion, Boosted Gear, Balance Breaker y Juggernaut Drive son de High School DxD. Para uso personal no hay problema; si algún día se publica, hay que reemplazarlos por nombres propios.
