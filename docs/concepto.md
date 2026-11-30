# Sistema BOOST — Concepto base (v0.5)

Síntesis de la investigación sobre la Boosted Gear y la ciencia del aprendizaje, más las decisiones de diseño tomadas con el usuario. Todos los números (XP, tiempos, porcentajes) son provisionales y deben calibrarse con uso real.

## 1. Qué es la Boosted Gear (resumen de mecánicas)

- **Boost**: duplica el poder del portador cada 10 segundos, hasta su límite físico.
- **Costo**: el uso continuo drena la estamina.
- **Transfer / Gift**: el poder acumulado se pasa a otras personas u objetos.
- **Balance Breaker (Scale Mail)**: forma superior que se gana con mérito.
- **Juggernaut Drive**: modo prohibido, enorme poder a costa de perder el control.
- **Ddraig**: la conciencia del guantelete; Albion es el dragón blanco rival (Divine Dividing, que divide).

## 2. Perfil del portador

- **Nombre** (obligatorio) y **cómo quiere que Ddraig lo llame** (por defecto "joven"). Ddraig usa ese trato en sus preguntas.
- **3 cualidades innatas**: su Sacred Gear. Cada hexágono usa una como centro.
- **Batería**: horas máximas al día y en 7 días.
- **Fecha de inicio** como portador (automática).
- Estadísticas: XP total, marcas fijadas, días con el Orden del día completo, hexágonos activos.
- La app saluda por nombre y muestra la inicial como avatar.

## 3. Estructura del sistema

### 3.1 Hexágono de habilidades y potencial
- Cada meta abre un hexágono (medidor).
- **Centro:** una cualidad innata; la app propone la que mejor encaja y la persona puede cambiarla.
- **6 esquinas = 3 pares** alternados: habilidad (sale de la cualidad) y potencial (sale de la meta).
- La esquina de habilidad usa todo el XP; la de potencial, solo el XP verificado. Rombo verde = marca fijada.

### 3.2 Creación de un hexágono
1. Meta, prioridad (urgente, vital, básico) y motivación obligatoria ("¿qué necesitas y por qué te importa?").
2. La app sugiere los 3 pares con su métrica y valor inicial (línea base); la persona confirma o cambia.
3. Debilidades y amenazas con plan (3.9).
4. Si es entrenamiento físico, se marca como tal para usar rutina por días (3.11).

### 3.3 Cupo y prioridades
- 3 hexágonos activos recomendados; abrir más no se niega, pero se avisa ("el que mucho abarca poco aprieta").
- Urgente decae antes y es el primer candidato al Juggernaut Drive; vital decae más lento; básico pide solo mantenimiento.

### 3.4 Batería
- Compartida entre todos los hexágonos. Gastan batería el trabajo en vivo, el registro sin cronómetro, la rutina y el Juggernaut Drive.
- Al llegar al límite, la práctica se detiene.

### 3.5 Trabajo: con cronómetro o sin cronómetro
- **En vivo (con cronómetro):** 1 XP por minuto. Mientras corre, los demás hexágonos no avanzan.
- **Sin cronómetro ("Ya lo hice"):** 0,5 XP por minuto, autodeclarado, nunca recibe Boost.
- Cada registro lleva etiqueta visible: En vivo, Sin cronómetro, Rutina, Juggernaut, Orden.
- **Botón "Acabé":** si se termina antes de lo previsto, Ddraig lo reconoce ("¡Impresionante! Este joven avanza más rápido que mis expectativas"), pero el progreso no cambia.

### 3.6 Boost (XP2 momentáneo) y marcas (XP2 permanente)
- **Calentamiento:** 2 rondas fáciles abren una **ventana Boost de 20 minutos** con barra en vivo. Los minutos en vivo dentro de la ventana valen ×2, solo en ese hexágono. "Acabé" la cierra antes.
- **Prueba de control:** superar el mejor valor deja una **marca candidata**, con una barra que **se llena sola con tu trabajo en vivo** en ese par (60 min por defecto, editable; los minutos en Boost cuentan doble; no depende del tiempo). Al llenarse queda **fijada** como experiencia ganada (+0,1 al XP permanente). Si la marca se midió en caliente (dentro de Boost), al llenarse hay que **medirla en frío** para fijarla.
- **Marcas editables:** cada marca (candidata o fijada) tiene «Editar», que corrige el valor sin dar ni quitar XP, y «×», que la borra y revierte el XP que dio (y baja el ×permanente si estaba fijada).
- **XP permanente:** +0,1 por marca fijada, hasta ×2.

### 3.7 Verificación
- El XP verificado manda; no se castiga la mentira, se hace que no rinda.
- Vías: pruebas de control, Transfer (enseñar a otro, una vez al día por par) y métricas contra la línea base.

### 3.8 Juggernaut Drive
- Solo con consentimiento. Reloj en vivo hasta el 150% del límite diario; se apaga solo.
- Costo: los demás hexágonos pierden 3% por cada 30 minutos, ese día no cuenta como "dentro de la batería" para el Balance Breaker, y luego viene un **enfriamiento** obligatorio (2 min por minuto, mínimo 1 hora) con práctica bloqueada.

### 3.9 Divine Dividing (debilidades y amenazas)
- Por hexágono: debilidades internas y amenazas externas, cada una con plan "si pasa X, entonces Y".
- Sin al menos una de cada, todas con plan, el XP de ese hexágono vale la mitad (reversible).
- Si una ocurre: −5% con plan, −15% sin plan. Solo afecta a ese hexágono.

### 3.10 Ddraig y Albion
- Hablan **por hexágono**: cada uno tiene su propio historial.
- Ddraig pregunta si seguir al dominar una habilidad o tras 7 días sin avance, citando la motivación escrita. Sí: sube la dificultad o cambia de habilidad. No: el hexágono se minimiza y pierde avance lentamente.
- Tono firme pero sin culpa ni humillación.

### 3.11 Rutina física
- Para gym o deporte, el portador escribe su rutina por días (ej.: "Lunes: Sentadilla 4x10 35kg, Flexiones 4x12 (50 min)") y Ddraig la acopla a su calendario.
- Cada día muestra sus ejercicios y aparece en el Orden del día. Los días sin rutina son de descanso.
- Al marcar todo, se registra como Rutina (minutos del día, 0,5 XP/min) en la batería y en el par elegido.
- Las habilidades cognitivas siguen con el flujo normal.

### 3.12 Orden del día
- Tareas diarias generales ("tender la cama") o vinculadas a un hexágono (+5 XP y lo mantienen vivo).
- Completar el día entero lo marca en verde y alimenta el Balance Breaker.

### 3.13 Balance Breaker = control ordenado de todo
Medidor de 0 a 100 sobre los últimos 7 días:
- Orden diario: 35.
- Respeto de la batería: 20 (días dentro del límite y sin Juggernaut Drive).
- Hexágonos cuidados: 20 (activos sin decaer).
- Trabajo verificado: 15 (prueba o Transfer en la semana por hexágono).
- Límites reconocidos: 10 (hexágonos sin XP dividido).

Se activa en **85**: armadura visual y ×1,5 extra para el trabajo en vivo dentro de la ventana Boost. Si el orden baja, se apaga.

### 3.14 Decaimiento
- Tras unos días sin práctica (urgente 2, vital 4, básico 5, más el nivel máximo) el hexágono pierde avance cada día; un repaso lo detiene. Aviso previo ("decae mañana").

## 4. Diseño y animaciones
- Tres pantallas: **Hexágonos**, **Hoy** (Orden del día y Registro) y **Balance**. En el celular, barra inferior.
- Acciones en ventanas; ayuda en íconos "i".
- Colores: carmesí (Ddraig), verde joya (Boost y orden), dorado (marcas), plateado azulado (Albion); hexágono sobre placa vino con escamas.
- Animaciones: ventanas, cambio de pantalla, hexágono que crece y se transforma, barras en vivo con rayas, anillo del Balance Breaker, anuncios grandes (BOOST!, BALANCE BREAKER...). Respetan "reducir movimiento".

## 5. Evidencia a tener en cuenta
- Práctica deliberada: práctica con objetivo y reflexión (APA). Hay debate sobre su alcance; no prometer "x2 garantizado".
- Efecto de espaciado: repeticiones espaciadas dan recuerdos más fuertes.
- Curva del olvido: sin repaso la retención cae rápido; lo mejor aprendido se olvida más despacio; las habilidades físicas decaen menos que las cognitivas.
- Gamificación: sube el engagement pero puede dañar la motivación intrínseca; importan autonomía, competencia y relación.
- Recuperación: el burnout real no tiene un tiempo fijo; la desconexión psicológica es clave.

## 6. Principios de diseño
1. Medir antes de gamificar.
2. Progreso por resultados medidos, no solo por puntos.
3. Descanso y orden como mecánicas de primera clase.
4. Retroalimentación como diálogo (Ddraig).
5. Riesgo elegido por la persona, con costos claros y reversibles.
6. Honestidad barata; mentir no rinde.
7. Límite claro entre lo medido y lo declarado.

## 7. Pendientes
- Nombres propios si algún día se publica (los actuales son de High School DxD).
- Ddraig con IA real.
- Seguridad física: progresión de carga y botón de "dolor o molestia".
- Notificaciones (requieren app instalable).
- Informe semanal de Ddraig.
- Exportar e importar datos.
- Calibrar números con 2 a 4 semanas de uso real.

## Fuentes
- High School DxD Wiki: https://highschooldxd.fandom.com/wiki/Sacred_Gear
- APA, práctica para adquirir conocimiento: https://www.apa.org/education/k12/practice-acquisition
- Spacing repetitions over long timescales (PMC): https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5476736/
- Debate sobre práctica deliberada (Frontiers in Psychology): https://pmc.ncbi.nlm.nih.gov/articles/PMC7461852
- Gamificación y SDT (DiGRA): https://dl.digra.org/index.php/dl/article/download/2773/2757/2817
- The Dark Side of Gamification (Lancaster): https://eprints.lancs.ac.uk/236648/1/manuscript.pdf
- Skill decay (Arthur et al. 1998, resumen): https://www.econlib.org/archives/2016/01/forgetting_the.html
- Forgetting curve (Wikipedia): https://en.wikipedia.com/wiki/Forgetting_curve
- Recuperación del burnout: https://themeaningmovement.com/blog/burnout-recovery
- Desconexión y recuperación (EU-OSHA): https://oshwiki.osha.europa.eu/en/themes/detachment-and-recovery-after-work-overview
