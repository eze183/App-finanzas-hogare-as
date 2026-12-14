# Roadmap

Estado real al 2026-08-27, extraído del código, del historial de git y de la última sesión. Se actualiza automáticamente al cerrar cada funcionalidad importante.

## En curso ahora mismo

Nada en curso.

## Pendiente de confirmación del usuario

- **Seguridad de Supabase (2026-12-08)**: las policies de `supabase-setup.sql` permiten a cualquier visitante leer y sobrescribir `app_state` con la clave pública. Requiere autenticación de los dos usuarios y policies por `auth.uid()`. El usuario pidió verlo después de las correcciones de v46.

- **Vista "Cuotas" (2026-08-06)**: implementada y verificada en el navegador, falta que el usuario la use en el celular con compras reales. Los dos puntos a mirar cuando la pruebe: si el mes de "primera cuota" que autocompleta la app coincide con lo que le muestra el resumen de cada tarjeta (si no, se corrige a mano por compra, para eso quedó editable), y si la tira recordatoria en Cargar/Resumen le resulta suficiente o termina necesitando algo más insistente (ver la nota sobre `setAppBadge` en `decisions.md`).

## Período pendiente de cerrar — completo, 2026-12-14 (v48)

La app abre del día siguiente al último cierre hasta hoy, y Análisis ofrece "Usar estas fechas" si se navegó a otro período. Detalle en `session-summary.md`.

## Corregir fechas de un cierre — completo, 2026-12-14 (v47)

En Historial, "Corregir fechas" arregla un cierre guardado con el período equivocado sin reabrirlo ni tocar la transferencia. Detalle en `session-summary.md`.

## Revisión UX/código v46 — completo, 2026-12-08

Confirmación al borrar desde la lista, total del período visible, Tesseract bajo demanda, supabase-js fijado, botones de 44 px y capturas con datos reales fuera del repo. Detalle en `session-summary.md`.

## Dictado por voz: forma de pago y concepto separados — completo, 2026-08-27

"Netflix tarjeta de crédito" ahora completa forma de pago y categoría por separado en vez de amontonar todo en la descripción. Se agregó `detectVoicePaymentMethod()` y se corrigió un bug de substring (`text.includes`) que categorizaba mal por palabras contenidas dentro de otras (ej. "gas" dentro de "gasté"). Detalle en `session-summary.md`.

## Gastos en dólares con conversión MEP — completo, 2026-08-26

Toggle $ Pesos / US$ Dólar en el monto de los dos formularios. La cotización MEP se trae de dolarapi.com (editable a mano, cacheada por dispositivo), la preview muestra la conversión en vivo y el gasto se guarda en pesos con `usdAmount`/`usdRate` como referencia — visible en la fila y el detalle, y editable en dólares. Ver la decisión de "se guarda convertido, no multi-moneda" en `decisions.md`.

## Gastos personales visibles solo en el celular de su dueño — completo, 2026-08-26

Tami cargaba personales en su teléfono y aparecían también en el de Eze. Ahora cada celular muestra solo los personales de su `deviceOwner` (Movimientos, totales, Cuotas, badge, vista mensual, gráfico y export). Los datos se siguen sincronizando completos — es un filtro de vista, no privacidad real; ver la decisión y el borde de los "huérfanos" en `decisions.md`. Cargar un gasto para la otra persona sigue permitido y el toast avisa que se va a ver en su celular.

## Período de fechas libre en vez de semana fija — completo, 2026-08-25

La app calculaba todo por semana lunes-domingo y no se podía cambiar, pero las semanas no siempre se cierran el domingo. Ahora el encabezado tiene **Desde / Hasta** libres, presets Semana y Mes, y flechas para correr el período. Aplica igual a comunes y personales (que ahora muestran el total del rango). Se sumaron **Por semana** y **Por mes** al filtro de ordenar, con subtotal por grupo.

Lo más delicado fue no romper los cierres saldados ya guardados: la clave de un cierre sigue siendo la fecha de inicio cuando el rango es una semana exacta. Ver la decisión en `decisions.md` — romper eso "des-saldaría" semanas viejas sin ningún error visible.

## Detalle de movimiento + export mensual + formulario sin submenú — completo, 2026-08-19

Tocar un movimiento abre un modal con todos sus datos (resuelve que una descripción larga se trunque en la lista), con Editar y Borrar adentro. Botón "Exportar mes" nuevo que baja un CSV del mes con comunes y personales juntos, detalle arriba y totales abajo. Y se eliminó el `<details>` "+ Más detalles" de los dos formularios de carga: descripción y forma de pago quedan siempre a la vista. Detalle en `session-summary.md`, incluida la trampa de layout de convertir un flex item en `<button>`.

## Gráfico mensual + totales/agrupación en Movimientos — completo, 2026-08-09

El gráfico de Resumen (barras/torta) ahora tiene un toggle "Semana / Mes" para ver el mes completo, no solo la semana seleccionada. En Movimientos (Comunes y Personales) se agregó un toggle "Agrupar por: Día / Persona" y una barra de totales (cantidad, monto total, desglose por persona y por categoría) que responde a los filtros existentes — antes filtrar no daba ninguna sumatoria. Detalle en `session-summary.md`.

## Cierre de semana con estado visible — completo, 2026-08-09

El usuario reportó que marcar una semana como saldada no confirmaba nada y que el resumen seguía mostrando la cuenta pendiente, como si no hubiera pasado. La causa de fondo: el Resumen nunca consultaba `state.settlements`. Ahora hay diálogo de confirmación con el detalle, toast, el bloque pasa a "Semana saldada ✓" con la fecha y el total, botón "Deshacer" para reabrirla, aviso de "cierre desactualizado" cuando los gastos de esa semana cambiaron después de cerrarla, y sello en el detalle del reparto (que se mantiene visible a pedido del usuario). El "Deshacer" usa tombstones para que la reapertura se propague entre dispositivos — ver la decisión correspondiente en `decisions.md`, que tiene una trampa del merge anotada.

## Vista "Cuotas" para compras con tarjeta — completo, 2026-08-06

Reemplaza el panel de cuotas del 2026-07-20, que resolvía el cálculo pero no el olvido: vivía escondido en Movimientos → Personales, solo mostraba el mes actual (nunca la deuda total ni el mes de fin) y el campo para marcar la compra estaba detrás de "+ Más detalles".

Ahora hay una pestaña "Cuotas" propia (se turna con Historial según el modo) con: total del mes, **deuda pendiente total y mes en que termina**, desglose por tarjeta, proyección de 12 meses, compras activas con progreso "cuota N/M" + pagado/restante, y compras recién terminadas. Más una tira recordatoria permanente en Cargar y Resumen, un badge con la cantidad de compras activas, y un toggle grande "Compra en cuotas con tarjeta" con chips de 1/3/6/9/12/18 y preview en vivo en el formulario. Se agregó `firstInstallmentMonth`, que cierra el desfase entre la fecha de compra y el resumen real de la tarjeta que había quedado como trade-off abierto. Detalle en `session-summary.md`, `decisions.md` y `architecture.md`.

## Editar un gasto desde Movimientos — completo, 2026-08-03

Pedido explícito del usuario: poder editar un gasto (incluido el pagador/propietario) desde Movimientos sin tener que borrarlo y volver a cargarlo. Botón "✎" nuevo junto al de borrar en cada fila (común y personal), que reutiliza el formulario de Cargar en modo edición — mismo `id`, `updatedAt` nuevo, sin duplicar el registro. Cubre todos los campos, incluidas tarjeta/cuotas en personales. Se revisó el merge de sincronización antes de implementarlo (había una advertencia explícita al respecto de una decisión histórica) y **no hizo falta cambiarlo**: ya resuelve por `id` + `updatedAt` completo, verificado simulando ambos sentidos de conflicto. Detalle completo en `decisions.md` y `architecture.md`.

Junto con esto se resolvió la segunda parte del pedido del usuario ("Tami tiene que reseleccionar su nombre cada vez que carga un gasto"): no era un bug — el campo "Este dispositivo es de" en Configuración estaba puesto en "Eze" en su celular. Se le indicó corregirlo ahí; no requirió cambios de código.

## Coherencia del modo Personales (OCR, "Por categoría" y presupuestos) — completo, 2026-07-29

Arrancó con dos bugs que reportó el usuario usando la app en el celular, y terminó cubriendo todo lo que en la pestaña Personales seguía mostrando datos de gastos comunes:

- **La foto/OCR no autocompletaba el formulario personal**: hicieron falta tres pasos, cada uno descubierto porque el anterior no alcanzaba. (1) `fillExpenseFromReceipt()` escribía siempre en los campos del formulario común; ahora respeta el modo activo. (2) La app arranca en Comunes y el flujo natural es sacar la foto y *después* decidir que es personal, así que el gasto en progreso ahora se traslada de formulario al cambiar de pestaña (se mueve, no se copia). (3) Con el traslado ya andando, el celular real seguía sin extraer el monto (`$88.00`, sin relación con el ticket) porque la imagen de la cámara se le pasaba a Tesseract sin ningún preprocesamiento — resolución muy alta, orientación EXIF sin aplicar, contraste disparejo. Se agregó `prepareImageForOcr()`: reorienta, redimensiona a 2000px de lado largo y sube contraste en escala de grises antes de pasarle la imagen a Tesseract. **Confirmado por el usuario en el celular real.**
- **El panel "Por categoría" del tab Cargar mostraba gastos comunes en modo personal**, con la leyenda fija "Resumen de los gastos comunes de esta semana". Ahora usa los gastos del modo activo y la leyenda cambia según corresponda.
- **Los presupuestos por categoría pasaron a ser dos sets separados**: `budgets` (comunes) y `personalBudgets` (personales), cada uno con su propio timestamp de sincronización. La pestaña activa determina cuál se muestra y cuál se edita. Fue el único cambio de la sesión que tocó el modelo de datos sincronizado; se le consultó al usuario antes de elegir entre esto y la alternativa más chica (un solo límite con consumo por modo). No requirió migración: los presupuestos ya cargados quedaron como los comunes.

Detalle y contexto en `session-summary.md`, `decisions.md` y `architecture.md` (modelo de datos).

**Seguimiento post-fix (2026-07-30)**: el usuario probó con otra factura real y el monto extraído volvió a salir mal (por varias cifras de diferencia). No se investigó porque no conservó esa foto ni el monto real para comparar, y confirmó que con otras facturas (descargadas de internet) el OCR funciona bien — sugiere un caso puntual de esa imagen (mala luz, foto de costado, etc.), no una regresión general. Queda desestimado hasta que aparezca un caso reproducible con la imagen a mano; ver la nota sobre diagnosticar con datos reales antes de tocar código en `session-summary.md`.

## Ícono PWA + animación de confirmación al cargar un gasto — completo, 2026-07-26

Pedido del usuario: el ícono instalado en Android no coincidía con la paleta Modernist (se había quedado con los colores del rediseño oscuro anterior), y quería una animación simple al cargar un gasto para confirmar que se guardó.

**Hecho**:
- `icon.svg` rediseñado con la paleta Modernist (fondo `#f3f2f2`, recibo blanco con borde de tinta, insignia roja con check), formas dentro de la zona segura maskable de Android. `manifest.json` (`background_color`/`theme_color`) actualizado de `#0b0d10` a `#f3f2f2` para que coincida con `index.html`.
- Toast de confirmación (`#expenseToast`) con animación CSS al agregar un gasto común o personal, disparado por `showExpenseToast()` en `app.js`. Respeta `prefers-reduced-motion`.
- `service-worker.js` (`CACHE_NAME` v15→v16) y `APP_VERSION` en `app.js` actualizados para forzar que los celulares con la PWA instalada bajen los archivos nuevos.

**Nota para el usuario**: el ícono de la pantalla de inicio en Android puede quedar cacheado por el sistema operativo desde el momento en que se instaló la PWA — si no se ve el ícono nuevo después de este deploy, probablemente haga falta desinstalar y reinstalar la app.

## Rediseño visual Modernist (traído de Claude Design) — completo, 2026-07-22

El usuario rediseñó la interfaz en Claude Design (app "Design") bajo un sistema llamado "Modernist" (paleta clara, acento rojo #ec3013, tipografía Archivo, sin bordes redondeados, dividers marcados, mobile-first con barra inferior). El export vive en `design-export/` (no se usa en runtime, es referencia — ver `decisions.md` para cómo se trajo al proyecto). Se portó por partes al código real, manteniendo intacta la lógica de `app.js` en casi todos los pasos (se preservan todos los `id` al reestructurar HTML; las excepciones puntuales están anotadas abajo).

**Hecho** (commiteado y pusheado, ya visible en producción):
1. Capa visual: se remapearon los tokens de `styles.css` (colores/tipografía/espaciado/radios) al sistema Modernist, sin reescribir la CSS ni tocar la estructura. Commit `8ff3789`.
2. Barra de navegación inferior fija en móvil (<=700px) con íconos, item activo en rojo; en escritorio se mantienen las pestañas de arriba. Commit `e809554`.
3. Pantalla Cargar reestructurada: monto como campo protagonista arriba (input grande sin borde en caja propia), categoría, Fecha+Pagó en 2 columnas, y forma de pago/descripción/cuotas colapsadas en un `<details>` "+ Más detalles". Íconos de carga rápida en grilla de 3 también en móvil. Aplica a ambos formularios (común y personal). Commit `991f18e`.
4. Pantalla Resumen reestructurada: "Total semanal" como número hero suelto (sin tarjeta), bloque rojo "Para emparejar" a todo el ancho con el botón "Marcar semana saldada" **movido adentro** (antes vivía en Movimientos > acciones de tabla — se relocalizó el elemento real, mismo id), tarjetas Eze/Tami pagó lado a lado debajo. El gráfico de categorías se recoloreó con la rampa roja/gris de Modernist (antes multicolor). Se mantuvieron "Detalle del cierre" y "Vista mensual" como cards secundarias más abajo (el mockup no las tenía, pero sacarlas requería tocar `app.js`; se dejaron pero reordenadas). Commit `0279861`.
5. Pantalla Movimientos reestructurada: tanto gastos comunes (antes dos columnas por persona) como personales (antes tabla) pasan a una única lista agrupada por día, con encabezado de día ("Miércoles, 22 de julio") y cada fila con un tag de persona (pagador o dueño), descripción, categoría + forma de pago, monto y borrar. A diferencia de los pasos anteriores, acá sí se tocó lógica de `app.js` (no era solo CSS): se reescribieron `renderTable`/`renderPersonalExpenses` con una función de agrupado por día compartida (`renderMovementGroups`/`groupExpensesByDay`), reemplazando `commonColumnAList`/`commonColumnBList`/`commonColumnAName`/etc. (que dejaron de existir) por un único contenedor `#commonExpenseColumns`. Se conservaron los filtros (buscar/persona/categoría/forma de pago) y las acciones de cabecera (exportar/aplicar recurrentes/borrar semana) tal cual estaban. Se limpiaron las reglas CSS de tabla y de columnas por persona que quedaron sin uso (`.table-wrap`, `table/th/td`, `.person-columns`, `.person-column*`, y las reglas responsive de `<table>`), agregando `.movement-list`/`.movement-day-heading`/`.movement-tag`/`.person-expense-main`. Commit `ac076b8`.
6. Pantalla Historial: restyle liviano de las cards de semanas saldadas (el remapeo de tokens del paso 1 ya las dejaba razonables, no hizo falta reestructurar el layout). Se invirtió la jerarquía de información dentro de cada card: antes el rango de semana era el título en negrita y "quién le paga a quién" quedaba en el subtítulo gris; ahora el rango de semana pasa a ser un kicker chico en mayúsculas (`.history-kicker`, mismo patrón visual que `.movement-day-heading` de Movimientos) y el resultado del cierre ("Tami le pasó $9.300 a Eze" / "No hizo falta compensación") pasa a ser el título en negrita, que es el dato que más importa de un vistazo. El total de la semana se mantuvo como número a la derecha (no estaba en el mockup así, pero es consistente con el patrón "monto siempre visible y alineado a la derecha" ya usado en Movimientos). Solo se tocó la plantilla dentro de `renderSettlementHistory` en `app.js`, no el modelo de datos de `settlements`.
7. Pantalla Configuración reorganizada en secciones colapsables: las 4 tarjetas que antes se mostraban siempre expandidas en una grilla (Hogar y dispositivo, Presupuestos, Gastos recurrentes, Datos y respaldo) pasan a ser `<details>` colapsados por defecto, cada uno con su título y descripción visibles en el `<summary>` (con chevron que rota al abrir) y el formulario/lista real adentro, oculto hasta que se toca. Reutiliza el mismo patrón visual `<details>`/`<summary>` que ya existía para "+ Más detalles" en Cargar. Cambio puramente de HTML/CSS (clases nuevas `.settings-sections`/`.settings-section*`, sin tocar `app.js` — `openSettings()`/`populateSettingsForm()` siguen operando sobre los mismos ids de siempre). De paso se aprovechó para borrar el CSS huérfano que quedó de pasos anteriores del rediseño y que ya no se usaba en ningún HTML: `.settings-panel`, `.settings-grid`, `.wide-panel`, `.data-panel`, `.summary-card.highlight`, `.form-context` (y sus variantes `#personalExpenseSection .form-context`/`html.personal-mode .form-context`).

**Decisiones de alcance tomadas durante el rediseño** (quedan para consulta futura — detalle completo en `decisions.md`):
- Switch Comunes/Personales queda **global**, no vuelve a vivir dentro de cada pantalla.
- Configuración queda como **panel único**, sin drill-down a sub-páginas — se resolvió la "reorganización en secciones" con `<details>` colapsables en el mismo panel, no con navegación a sub-pantallas.
- Categoría en el form de carga queda como `<select>`, no como chips (evita wiring nuevo con voz/OCR).
- El gráfico de categorías sigue en `<canvas>` (barras/torta), no se reemplaza por barras HTML.

## Pendiente — decisiones que le tocan al usuario

- **Verificar en los dos celulares reales** que la sincronización sigue funcionando bien después de este deploy del merge-based sync (commit `135956e`, ya pusheado a GitHub Pages).
- **Revisar los presupuestos en Configuración** tras el incidente de sync durante el desarrollo del punto anterior (posible dato perdido, sin forma de recuperarlo automáticamente — ver detalle en `session-summary.md`, entrada 2026-07-20).
- **Seguridad de Supabase**: la tabla `app_state` permite lectura y escritura a cualquiera que tenga la URL y la publishable key (ambas visibles en el repo público de GitHub). Riesgo bajo para gastos domésticos, pero es real. Si en algún momento importa, se puede endurecer (por ejemplo con una función de base de datos que valide un secreto adicional, o restringiendo por IP/dominio si Supabase lo permite en el plan usado). No se tocó porque no fue pedido explícitamente.
- **Supabase se pausa por inactividad** (plan gratuito, ~7 días sin uso). Ya pasó una vez y la sincronización falló en silencio hasta que se reactivó manualmente desde el panel de Supabase. No hay alerta automática en la app que avise "la sincronización está caída" de forma clara — hoy el único síntoma es un mensaje genérico en Configuración. Mejora posible: detectar el patrón de error y mostrar un cartel más visible.

## Ideas mencionadas, no iniciadas

- **Leer tickets/facturas con una IA con visión en vez de Tesseract** (2026-07-29). Surgió cuando el OCR local fallaba con una foto real; se resolvió mejorando el preprocesamiento de imagen antes de Tesseract (gratis, sin backend — ver `decisions.md`), pero si en algún momento Tesseract sigue quedando corto, esta es la alternativa de fondo. Implica un cambio de arquitectura real: la app no tiene backend, así que una API de IA necesitaría exponer una key en el repo público (como ya pasa con Supabase, pero con costo por uso) o un servidor intermedio nuevo. No evaluar a la ligera.

## Hecho (funcionalidades grandes, resumen — el detalle día a día está en `session-summary.md` y `CODEX_CONTEXT.md`)

- Resumen e Historial ahora respetan el switch Comunes/Personales: en modo personal se ocultan el reparto por persona, el detalle de cierre semanal y la pestaña Historial (conceptos que no aplican a gastos personales). 2026-07-20 (ver `decisions.md`/`architecture.md`).
- Compras en cuotas con tarjeta de crédito para gastos personales: al elegir "Tarjeta de crédito" como forma de pago se puede indicar la tarjeta (una de 4 fijas) y la cantidad de cuotas; un panel en Movimientos → Personales muestra qué compras siguen activas, en qué cuota van y cuánto toca pagar este mes. 2026-07-20 (ver `decisions.md`/`architecture.md`).
- Sincronización con Supabase rediseñada a merge por id con tombstones (evita que un dispositivo pise gastos agregados por el otro casi al mismo tiempo). Commit `135956e`, 2026-07-20.
- Carga de gastos comunes y personales con fecha, categoría, forma de pago, monto, descripción.
- Resumen semanal con reparto 50/50, detalle de cierre, vista mensual.
- Gráfico de gastos por categoría (barras/torta).
- Lectura de tickets/facturas por OCR (Tesseract.js) y de resúmenes de tarjeta en PDF/texto (pdf.js), con detección automática de tipo de documento y separación común/personal.
- Dictado de gastos por voz (Web Speech API), con interpretación de montos en palabras y miles.
- Gastos recurrentes semanales/mensuales, presupuestos por categoría, filtros, historial de semanas saldadas.
- Exportación CSV y backup/restore JSON.
- PWA instalable en Android, con service worker robusto ante actualizaciones.
- Sincronización opcional con Supabase entre dispositivos.
- Rediseño visual "grafito moderno" (paleta oscura, tipografía Manrope+Inter), 2026-07-10 — reemplazado por el rediseño Modernist (ver más arriba).
- Rediseño visual completo al sistema Modernist (paleta clara, acento rojo, tipografía Archivo, sin bordes redondeados), las 5 pantallas — ver detalle arriba.
- Navegación en 4 pestañas (Cargar/Resumen/Movimientos/Historial) + switch global Comunes/Personales.
- Movimientos: lista agrupada por día con tag de persona (reemplazó primero a la tabla única por "Gastos comunes en dos columnas", y luego esa vista de dos columnas también fue reemplazada por el agrupado por día del rediseño Modernist).
- Ícono de instalación (`icon.svg`) y colores de `manifest.json` actualizados al sistema Modernist; toast animado de confirmación al cargar un gasto (común o personal). 2026-07-26 (ver detalle arriba).

## Convención de esta sección

- **En curso**: algo que se empezó en la sesión más reciente y no llegó a un estado terminado (sin commit, sin verificar del todo, o esperando una acción del usuario).
- **Pendiente — decisiones del usuario**: cosas que un agente no debería resolver unilateralmente.
- **Ideas mencionadas, no iniciadas**: quedaron en la conversación pero no se tocó código.
- **Hecho**: resumen de alto nivel; el detalle vive en `session-summary.md`/`CODEX_CONTEXT.md`, no se duplica acá.
