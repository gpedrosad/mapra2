# SEO Changelog — mpedrosa.studio

## 2026-12-23 — Corrida SEO combinada (CTR + refuerzo)

**Datos GSC** (último día 2026-12-22): 7 d 0 clics / 189 impr / pos 8.9; prev7 6 clics / 160 impr / pos 12.1; 90 d 44 clics / 2028 impr / CTR 2,17 % / pos 12.0.

### Bloque A — CTR (solo snippet, H1 sin cambios)
- `/guias/oleo-vs-acrilico` (src/app/guias/lib/guides.ts)
  - title: «Óleo vs acrílico: diferencias al comprar una pintura» → «Óleo o acrílico: diferencias, duración y cómo distinguirlos»
  - metaDescription → «El óleo une el pigmento con aceite secante y seca lento; el acrílico, con resina al agua y seca rápido. Qué dura más y cómo saber cuál tiene un cuadro.»
  - Motivo: el encuadre de compra (test 08/11) no capta la intención comparativa; 0 clics / 171 impr (28 d), pos 11.7.
- `/artistas-chilenas/totoy-zamudio` (TITLE/DESCRIPTION en page.tsx)
  - title: «Totoy Zamudio: biografía del pintor chileno (Santiago, 1972)» → «Totoy Zamudio (1972): biografía del pintor de los monos»
  - description → «Totoy Zamudio, pintor chileno (Santiago, 1972): dejó Ingeniería en Acuicultura por el arte, estudió en Finis Terrae y Barcelona y expone desde 1998.»
  - Motivo: CTR 2,22 % en pos 7.8 (28 d: 2/90). El rasgo distintivo y el arco biográfico se usan como gancho. Consultas de familia sin atender a propósito.

### Bloque B1 — Página nueva
- Skip: no hay consultas con volumen sin URL dueña.

### Bloque B2 — Refuerzo
- `/artistas-chilenas/henriette-petit` (28 d: 26 impr, pos 15.1; impr 7 d 5→10). Se agrega el H2 «Henriette Petit en fechas: de Santiago a París y de vuelta» (3 párrafos) antes de las FAQ, más 2 FAQs (estudios, matrimonio) que entran al JSON-LD FAQPage. Solo hechos ya presentes en la página. Enlace interno nuevo: /mujeres-artistas-chilenas. modified → 2026-12-23. Title, meta y H1 sin cambios.
- **Pendiente de verificación:** la página dice «Después de su muerte, en 1980, la Sala BHC hizo una retrospectiva», pero la fecha de muerte es 1983. No se usó en el refuerzo. Revisar contra la ficha del MNBA o de artistasvisualeschilenos.cl antes de corregir.

### Bloque B3 — Ajustes
- src/lib/sitemap-lastmod.ts: /artistas-chilenas/henriette-petit → 2026-12-23.
- Sin cambios en hubs, menú, home ni URLs congeladas (celia-castro, magdalena-mira, cuanto-cuesta-un-cuadro-original-en-chile, que-es-el-impresionismo-figurativo).

### Congelamientos nuevos
- /guias/oleo-vs-acrilico y /artistas-chilenas/totoy-zamudio: medición CTR el 2027-01-06.
- /artistas-chilenas/henriette-petit: contenido 23/12, congelada hasta 2026-12-30.

_Aplicación: ejecutor Fase 2B. PR en rama seo/2026-12-23-combinado. lastmod de sitemap actualizado solo para /artistas-chilenas/henriette-petit (cambio de cuerpo); los snippets de óleo vs acrílico y Totoy no cambian cuerpo ni fechas._

## 2026-12-22 — SEO contenido nuevo (refuerzo /artistas-chilenas/celia-castro)
- **Página nueva**: ninguna (sin huecos reales sin canibalización).
- **Refuerzo**: `/artistas-chilenas/celia-castro`. Se agregó sección de obras, estilo y colecciones (usando exclusivamente hechos verificados del MNBA / Artistas Visuales Chilenos) y 3 FAQs con `FAQPage` JSON-LD. `modified` actualizado a `2026-12-22`. Sin cambios en home, menú principal, title/meta/H1 ni precios.

## 2026-12-21 — Lote CTR 2026-12-21: impresionismo figurativo, cuánto cuesta un cuadro y Magdalena Mira

Solo snippets (title + meta). Cuerpo, menú, nav y home intactos. H1 de la guía de precio y de Magdalena Mira intactos; en impresionismo no hay `h1` propio y el H1 visible sigue al title. Sin páginas nuevas y sin cifras de precio. Copy: claude-opus-5-5. Aplicado 2026-12-21. Medir 2027-01-04 (14 d).

GSC OAuth no está en este entorno (sin `.secrets`); las métricas 28d son las últimas documentadas en este changelog, no un pull de hoy.

### `/guias/que-es-el-impresionismo-figurativo`

Antes (28d documentado 2026-11-05..2026-12-02): 1 clics / 35 impr / CTR 2.86 % / pos 5.2. Consulta objetivo: «impresionismo figurativo» (0/19, pos 3.4 al corte 2026-12-02).
Title `Impresionismo figurativo: qué es, rasgos y ejemplos` (51) → `Impresionismo figurativo: qué es y cómo reconocerlo` (51). Meta `Reconoce el impresionismo figurativo: figura reconocible, pincelada suelta y luz del momento, con ejemplos de bosque y casas de día y de noche.` (147) → `Qué es el impresionismo figurativo y cómo reconocerlo: figura reconocible, pincelada suelta y luz del momento, con ejemplos al óleo de bosque y casas.` (150). No hay `h1` propio: el H1 visible sigue a `title`. `modified` y lastmod: 2026-12-03 → 2026-12-21.
Modelo: claude-opus-5-5. Aplicado 2026-12-21. Medir 2027-01-04 (14 d).

### `/guias/cuanto-cuesta-un-cuadro-original-en-chile`

Antes (28d documentado al test 2026-11-08): 0 clics / 9 impr / CTR 0.00 % / pos 4.3; medición 14 d 2026-11-23: 0/8, pos 8.1. Consulta objetivo: «cuánto cuesta un cuadro original en Chile».
Title `Cuánto cuesta un cuadro original en Chile y por qué` → `Cuánto cuesta un cuadro pintado a mano en Chile: factores` (57). `metaDescription` `Qué mueve el valor de un cuadro original: tamaño, soporte, tiempo, trayectoria, marco y despacho. Sin cifras: aprende a pedir el monto con claridad.` (144) → `Qué define el valor de un cuadro pintado a mano: tamaño, soporte, tiempo, trayectoria, marco y despacho. Sin cifras: qué preguntar antes de comprar.` (148). El campo `description` (lead) y el H1 (`Cuánto cuesta un cuadro original en Chile`) no cambian. Sigue sin cifras. `modified` y lastmod: 2026-11-08 → 2026-12-21.
Modelo: claude-opus-5-5. Aplicado 2026-12-21. Medir 2027-01-04 (14 d).

### `/artistas-chilenas/magdalena-mira`

Antes (28d documentado al boost 2026-11-30, corte 28/11): 0 clics / 138 impr / pos 9.4. Queries 90 d: «magdalena mira» 36 impr p2,2; «magdalena mira mena» 8 impr p5,2; «magdalena mira obras» 1 impr p4,0.
TITLE `Magdalena Mira, pintora y escultora (1859-1930)` (52) → `Magdalena Mira Mena (1859-1930): pintora y escultora` (52). DESCRIPTION `Magdalena Mira Mena (1859-1930), pintora y escultora chilena. Biografía, medalla de oro de 1884 y dónde ver su obra en el Museo Nacional de Bellas Artes.` (152) → `Magdalena Mira Mena (1859-1930), pintora y escultora chilena: biografía, obras como La hermana de la caridad, su hermana Aurora Mira y dónde ver su obra.` (153). H1 (`Magdalena Mira`), kicker, cuerpo y FAQ intactos. Hechos de la meta ya están en la página (La hermana de la caridad, Aurora Mira). `modified` 2026-11-30 → 2026-12-21; lastmod 2026-11-04 → 2026-12-21.
Modelo: claude-opus-5-5. Aplicado 2026-12-21. Medir 2027-01-04 (14 d).

## 2026-12-16 — Contenido nuevo: resumen y FAQ en el perfil de Henriette Petit

### `/artistas-chilenas/henriette-petit`
- `modified` actualizado a `2026-12-16`. Sin cambios en TITLE, DESCRIPTION, h1, kicker, person ni en los párrafos existentes.
- Nuevo h2 «Henriette o Enriqueta Petit: claves de su obra», insertado antes del párrafo final. Resume solo hechos que ya estaban en la página: el nombre completo y sus dos formas, el Grupo Montparnasse (1923), el retrato y el desnudo femenino, la paleta de ocres y tierras con contornos oscuros, y las colecciones donde hay obras (MNBA, colección Philips, Casona Santa Rosa de Apoquindo). Incluye un enlace interno a `/artistas-chilenas/camilo-mori`, condiscípulo de Petit.
- Nuevo h2 «Preguntas frecuentes sobre Henriette Petit» con 3 preguntas en h3: nombre Henriette/Enriqueta, grupo y dónde ver obras.
- Nuevo JSON-LD `FAQPage` que se genera desde el mismo array `FAQS`. Así el texto del schema es idéntico al visible.
- Queries reales que motivan el cambio:
  - Página (28 d): 25 impresiones, posición media 16.
  - «henriette petit»: 22 impresiones en 90 d (posición 6,9). En 28 d cayó a 8 impresiones (posición 14,2).
  - «enriqueta petit»: 7 impresiones en 90 d (posición 9,7) y 4 impresiones en 28 d (posición 11,0).
  - «henriette petit obras»: 1 impresión (posición 18,0).
- Objetivo: recuperar la posición de «henriette petit», reforzar la variante «enriqueta petit» y responder la intención «obras» con la sección sobre dónde ver su obra.

Medir: 2026-12-30 (14 d) y 2027-01-13 (28 d)

## 2026-12-15 — (corrida CTR día por medio, copiado de ctr-tracking) Medición 14 d CTR 2026-12-01 (Celia Castro, Aurora Mira) · sin cambios hoy

Medición 14 d (2026-12-15) del lote CTR 2026-12-01. Ventanas: antes 2026-11-17..11-30 vs después 2026-12-01..12-14 (GSC dataState all, filtro por URL).
- /artistas-chilenas/celia-castro: 0/29 (pos 9,5) → 1/10 (10 %, pos 21,2). Muestra mínima y la posición empeoró: sin conclusión, se mantiene.
- /artistas-chilenas/aurora-mira: 0/2 → 0/2. Sin datos: se mantiene.
- Hoy sin modelo ni PR: mapra2#41–43 (auditoría Neon, menú/footer, dominio) mergeados por Gonzalo el 13/12 tocan metadata.ts, site.ts, sitemap y landings → CTR congelado hasta 20/12; /guias/oleo-vs-acrilico hasta 21/12.

## 2026-12-14 — Contenido nuevo: resumen comparativo y FAQ en óleo vs acrílico

### `src/app/guias/lib/content/oleo-vs-acrilico.ts`
- BOOST de `/guias/oleo-vs-acrilico` (28 d: 78 impresiones, 0 clics, posición media 15,2, creciendo x6,9).
- Insertado justo después del lead un bloque h2 «Diferencias entre óleo y acrílico en resumen» con una lista de 6 ítems (aglutinante, secado, superficie/brillo, olor, cuidado/barniz, nombre en la ficha), basada solo en lo que ya explica la guía. Secado descrito solo de forma cualitativa.
- Agregado al final un bloque h2 «Preguntas frecuentes sobre óleo y acrílico» con 3 pares h3 + p: diferencia entre óleo y acrílico, cuál dura más y cómo saber si un cuadro es óleo o acrílico (sin pruebas químicas ni solventes). Enlace interno a `/guias/cuidar-y-colgar-pintura-al-oleo`.
- Queries reales objetivo (90 d): «oleo vs acrilico» 5 impr, pos 45,4; «pintura al óleo o acrílico» 4 impr, pos 47,5; «diferencia entre oleo y acrilico» 2 impr, pos 40; «acrilico vs oleo» 2 impr, pos 6,5; «cual es la diferencia entre oleo y acrilico» 1 impr, pos 9; «diferencia entre pintura oleo y acrilica» 1 impr, pos 10; «pintura al oleo vs acrilico» 1 impr, pos 8.
- Bloques existentes sin cambios.

### `src/app/guias/lib/guides.ts`
- Entrada `oleo-vs-acrilico`: solo `modified` de "2026-11-08" a "2026-12-14". Sin cambios en title, h1, description ni metaDescription.

Medir: 2026-12-28 (14 d) y 2027-01-11 (28 d)

## 2026-12-05 — CTR 2026-12-05: perfil de Totoy Zamudio

Search Console (último día completo 2026-12-04). 90d: 38 clics / 1.619 impr / CTR 2.35 % / pos 11.9. 7d (2026-11-28..2026-12-04): 9 clics / 262 impr / CTR 3.44 % / pos 14.6 vs prev7 (2026-11-21..2026-11-27): 4 clics / 226 impr / CTR 1.77 % / pos 16.5. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. No se tocaron páginas editadas en los últimos 7 días ni las del test Opus 11-08 (medición 28 d el 2026-12-06). Medir 2026-12-19 (14 d).

### `/artistas-chilenas/totoy-zamudio`

Antes: 28d (2026-11-07..2026-12-04): 1 clics / 91 impr / CTR 1.10 % / pos 8.2; 7d 0/40 vs prev7 0/21. Consultas: «totoy zamudio» 1 clics/17 impr, pos 13.8; «totoy zamudio biografia» 0 clics/17 impr, pos 7.5; «totoy zamudio esposa» 0 clics/4 impr, pos 11.0; «jose manuel zamudio» 0 clics/3 impr, pos 3.7.
Consulta objetivo: «totoy zamudio biografia». Title `Totoy Zamudio, pintor chileno (Santiago, 1972)` → `Totoy Zamudio: biografía del pintor chileno (Santiago, 1972)`. Meta → «Conoce la biografía de Totoy Zamudio (José Manuel Zamudio), pintor nacido en Santiago en 1972: estudios en Finis Terrae y Barcelona, exposiciones y obra.». H1: igual. Motivo: «totoy zamudio biografia» tiene 17 impresiones en posición 7,5 y 0 clics. El título y la meta ahora dicen «biografía» y repiten los nombres buscados («totoy zamudio», «jose manuel zamudio», «pintor»), usando solo datos que ya están en la página.
Modelo: claude-opus-5-5. Aplicado 2026-12-05. Medir 2026-12-19 (14 d).


## 2026-12-03 — CTR 2026-12-03: guía de impresionismo figurativo

Search Console (último día completo 2026-12-02). 90d: 35 clics / 1.550 impr / CTR 2.26 % / pos 11.9. 7d (2026-11-26..2026-12-02): 8 clics / 265 impr / CTR 3.02 % / pos 16.5 vs prev7 (2026-11-19..2026-11-25): 2 clics / 201 impr / CTR 1.0 % / pos 14.5. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. No se tocaron páginas editadas en los últimos 7 días ni las del test Opus 11-08 (medición 28 d el 2026-12-06). Medir 2026-12-17 (14 d).

### `/guias/que-es-el-impresionismo-figurativo`

Antes: 28d (2026-11-05..2026-12-02): 1 clics / 35 impr / CTR 2.86 % / pos 5.2; 7d 0/12 vs prev7 0/6. Consultas: «impresionismo figurativo» 0 clics/19 impr, pos 3.4; «expresionismo figurativo» 0 clics/1 impr, pos 65.0.
Consulta objetivo: «impresionismo figurativo». Title `Qué es el impresionismo figurativo: definición y ejemplos` → `Impresionismo figurativo: qué es, rasgos y ejemplos`. Meta → «Reconoce el impresionismo figurativo: figura reconocible, pincelada suelta y luz del momento, con ejemplos de bosque y casas de día y de noche.». H1: igual. Motivo: La consulta exacta queda al inicio del title, y el title y la meta prometen rasgos concretos y ejemplos para destacar en pos 3,4. La muestra es chica (19 impr) y hay una edición reciente (07/11), así que conviene medir el efecto con cautela.
Modelo: claude-opus-5-5. Aplicado 2026-12-03. Medir 2026-12-17 (14 d).


## 2026-12-02 — Contenido nuevo: sección de obras y FAQ en el perfil de Carmen Aldunate (sin página nueva)

### Nueva página: SKIP
- No se crea ninguna página. La demanda sin URL sigue siendo demasiado baja y queda fuera del foco: pintores/artistas chilenos en general ≈25 impresiones repartidas en 8 queries y escultoras ≈7 impresiones.
- Lo que sí tiene demanda ya cuenta con perfil: `/artistas-chilenas/lily-garafulic` y `/artistas-chilenas/carmen-aldunate`.

### `src/app/artistas-chilenas/carmen-aldunate/page.tsx`
- Motivo: es la demanda peor resuelta del sitio en relación con su volumen (90 d): «obras de carmen aldunate» 29 impr, pos. 76; «carmen aldunate hijos» 6 impr, pos. 37; «carmen aldunate» 2 impr, pos. 57,5; «carmen aldunate obras» 1 impr, pos. 47. Hasta ahora el perfil citaba las obras dentro de párrafos y no tenía una sección de obras ni FAQ.
- Nuevo `<h2>` «Obras de Carmen Aldunate», ubicado antes de «Obra en colecciones públicas». Es una lista de 5 ítems que resume lo que el perfil ya publicaba: Fin de fiesta II, Tan callando, La mesa del comedor, Mujeres en pórtico y Mujer raíz, cada uno con técnica, año y ubicación tal como figuraban en el texto. No se agregó ninguna obra nueva.
- Nuevo párrafo para «carmen aldunate hijos». Aclara que el perfil se centra en su trayectoria artística y en lo que informa el Museo Nacional de Bellas Artes, y que no publica datos de su vida familiar. No se agregó ningún dato privado.
- Nueva constante `FAQS` con 4 preguntas y `faqSchema` (FAQPage), con el mismo patrón que `magdalena-mira`. Las preguntas son: quién fue, obras más conocidas (con la aclaración de que su obra no se vende en este sitio), dónde ver su obra (solo las colecciones ya nombradas) y cuándo murió (25-09-2026, informado por el MNBA, a los 86 años). Se renderizan como sección «Preguntas frecuentes» más JSON-LD dentro de `ProfilePage`.
- `modified` pasa de 2026-10-24 a 2026-12-02.
- Sin cambios en TITLE, DESCRIPTION, h1 ni `person`. Tampoco hay enlaces nuevos: ya enlazaba roser-bru, gracia-barrios, pintoras-chilenas, mujeres-artistas-chilenas y artistas-chilenas.
- Pendiente manual: actualizar `src/lib/sitemap-lastmod.ts` para `/artistas-chilenas/carmen-aldunate` a "2026-12-02", si la entrada existe.

Medir: 2026-12-16 (14 d) y 2026-12-30 (28 d)

## 2026-12-01 — CTR 2026-12-01: perfiles de Celia Castro y Aurora Mira

Search Console (último día completo 2026-11-30). 90d: 33 clics / 1.464 impr / CTR 2.25 % / pos 11.7. 7d (2026-11-24..2026-11-30): 6 clics / 236 impr / CTR 2.54 % / pos 16.3 vs prev7 (2026-11-17..2026-11-23): 2 clics / 192 impr / CTR 1.04 % / pos 15.1. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. No se tocaron páginas editadas en los últimos 7 días ni las del test Opus 11-08 (medición 28 d el 2026-12-06). Medir 2026-12-15 (14 d).

### `/artistas-chilenas/celia-castro`

Antes: 28d (2026-11-03..2026-11-30): 0 clics / 131 impr / CTR 0.00 % / pos 5.5; 7d 0/12 vs prev7 0/17. Consultas: «celia castro» 0 clics/53 impr, pos 2.7; «celia castro pintora chilena» 0 clics/5 impr, pos 1.4; «celia castro pinturas» 0 clics/5 impr, pos 23.2; «celia castro artista» 0 clics/2 impr, pos 1.0.
Consulta objetivo: «celia castro». Title `Celia Castro, pintora chilena (1860-1930)` → `Celia Castro, pintora chilena pionera (1860-1930)`. Meta → «Celia Castro (1860-1930), pintora chilena de Quillota: primera mujer becada por el Estado para estudiar arte en Europa. Su vida, premios y sus pinturas.». H1: igual. Motivo: Mantiene «celia castro pintora chilena» al inicio y suma un rasgo distintivo. La meta destaca la beca estatal a Europa, un hecho del texto, y cubre «celia castro pinturas» para competir por el clic en búsquedas de nombre.
Modelo: claude-opus-5-5. Aplicado 2026-12-01. Medir 2026-12-15 (14 d).

### `/artistas-chilenas/aurora-mira`

Antes: 28d (2026-11-03..2026-11-30): 0 clics / 81 impr / CTR 0.00 % / pos 7.5; 7d 0/0 vs prev7 0/2. Consultas: «aurora mira» 0 clics/21 impr, pos 4.6; «aurora mira mena» 0 clics/4 impr, pos 11.5; «magdalena mira» 0 clics/1 impr, pos 80.0.
Consulta objetivo: «aurora mira». Title `Aurora Mira, pintora de flores y bodegones (1863-1939)` → `Aurora Mira Mena (1863-1939): pintora chilena de flores`. Meta → «Aurora Mira Mena (1863-1939), pintora chilena de flores, bodegones y retratos, hermana de Magdalena Mira y alumna de Juan Mochi. Su vida, obra y premios.». H1: igual. Motivo: Incluye el nombre completo «aurora mira mena» y «chilena» en el title. La meta suma vínculos que dan contexto y desambiguan: la hermana Magdalena Mira y su maestro Juan Mochi.
Modelo: claude-opus-5-5. Aplicado 2026-12-01. Medir 2026-12-15 (14 d).


## 2026-11-30 — Contenido nuevo: boost de /artistas-chilenas/magdalena-mira (sin página nueva)

### Página nueva: SKIP
- No se crea página. Los huecos sin URL propia son mínimos: el cluster «pintores/artistas chilenos» suma ≈20 impr repartidas en 8 queries (ya descartado el 26/11 y el 28/11) y «escultoras chilenas» ronda las 4 impr.
- La demanda que rankea mal («obras de carmen aldunate», 27 impr, p78) ya tiene página propia (`/artistas-chilenas/carmen-aldunate`) y queda como próximo boost.

### `src/app/artistas-chilenas/magdalena-mira/page.tsx`
- GSC 28 d (al 28/11): 138 impr, 0 clics, pos 9,4. Queries 90 d en esta URL: «magdalena mira» 36 impr p2,2; «magdalena mira mena» 8 impr p5,2; «magdalena mira obras» 1 impr p4,0. «magdalena mira biografia» (1 impr) hoy la rankea `/artistas-chilenas/aurora-mira` en p73: señal de que faltaba una biografía explícita en esta página.
- Nueva sección h2 «Biografía de Magdalena Mira Mena en breve» (antes de «Retrato, marina y la generación del medio siglo»): lista cronológica de 9 hitos (1859, formación, 1883, 1884, 1886, 1891, 1895, 1910, 1930) tomados solo del texto existente. Apunta a «magdalena mira biografia» y «magdalena mira mena».
- Nueva sección h2 «Obras de Magdalena Mira» (antes de «Por qué sigue en el mapa»): obras con nombre (La hermana de la caridad, Agripina Metello, retratos escultóricos de 1886), géneros y colecciones con obra (MNBA, Pinacoteca UdeC, pinacoteca del Banco BBVA). Apunta a «magdalena mira obras».
- Nuevo bloque «Preguntas frecuentes» al final, con 4 FAQs (quién fue, nombre completo, qué obras pintó, relación con Aurora Mira) y JSON-LD FAQPage, con el mismo patrón que el perfil de Totoy Zamudio.
- Sin datos biográficos nuevos: solo reorganización y resumen de hechos ya presentes en el perfil.
- TITLE, DESCRIPTION, h1 y kicker sin cambios (rutina CTR aparte).
- `modified`: 2026-11-04 → 2026-11-30.

Medir: 2026-12-14 (14 d) y 2026-12-28 (28 d)

## 2026-11-28 — Contenido nuevo: sin página nueva (skip) y refuerzo del perfil de Totoy Zamudio

### Página nueva: SKIP
- No se creó página para el cluster genérico "pintores/artistas chilenos". Suma ~20 impresiones en 90 d repartidas en 8 queries, y ninguna supera 6 impresiones.
- Se solaparía con `/artistas-chilenas/pintoras-chilenas-contemporaneas`, reforzada el 26/11 y todavía en ventana de 7 días.
- "Escultoras chilenas" suma ≈5 impresiones, insuficiente para justificar una página.

### `/artistas-chilenas/totoy-zamudio` (`src/app/artistas-chilenas/totoy-zamudio/page.tsx`)
- GSC 28 d: 49 impresiones, posición 8,6 (página nueva en el período).
- Queries 90 d: "totoy zamudio" (14 impr, pos 12,5), "totoy zamudio biografia" (6 impr, pos 7,5), "totoy zamudio esposa" (2 impr, pos 14,0), "jose manuel zamudio" (1 impr, pos 3,0).
- Nueva sección "Biografía de Totoy Zamudio en breve", antes de "Dónde se ha visto la obra". Es una lista de 8 hitos tomados solo del texto existente: 1972 en Santiago, Ingeniería en Acuicultura (CNN Chile 2024), Finis Terrae, Pompeu Fabra, exposiciones desde 1998, Arte en vivo 2000 (La Tercera), murales para Apumanque y Vik, docencia y taller en El Arrayán. Apunta a "totoy zamudio biografia".
- Nueva sección "Preguntas frecuentes" con 4 FAQs y JSON-LD FAQPage: quién es, nombre completo (José Manuel Zamudio, para "jose manuel zamudio"), dónde estudió y dónde se ha expuesto. Las respuestas usan solo hechos ya presentes en la página.
- No se agregó FAQ sobre esposa, familia o pareja, porque la página no tiene datos verificados sobre eso. La query "totoy zamudio esposa" queda sin atender a propósito.
- `modified` pasa de 2026-10-24 a 2026-11-28. TITLE, DESCRIPTION, h1 y kicker quedan sin cambios (rutina CTR aparte).
- No se agregaron datos biográficos nuevos.

Medir: 2026-12-12 (14 d) y 2026-12-26 (28 d)

## 2026-11-26 — Contenido nuevo: boost de pintoras chilenas contemporáneas (sin página nueva)

No se crea página nueva: la única brecha detectada, «pintores chilenos actuales», tiene 6 impresiones en 90 días y no justifica una URL propia.

### `src/app/artistas-chilenas/pintoras-chilenas-contemporaneas/page.tsx`

Contexto GSC (28 d): 137 impresiones, posición media 10,3, crecimiento de ~38x frente al ritmo previo. TITLE, DESCRIPTION y metadata sin cambios.

- **Nueva sección H2 «Pintoras chilenas famosas: por dónde empezar»**: lista breve con enlace a 8 perfiles del sitio (Celia Castro, Magdalena Mira, Aurora Mira, Henriette Petit, Matilde Pérez, Gracia Barrios, Roser Bru, Carmen Aldunate). Usa solo las notas de `PERFILES` y aclara que el listado amplio está en `/pintoras-chilenas`.
  - Query objetivo: «pintoras chilenas famosas» (13 impr, pos 6,9).
  - Apoyo: «artistas chilenas mujeres pintoras» (9 impr, pos 5,0) y «mujeres pintoras chilenas» (3 impr, pos 7,7).
- **Nueva sección H2 «Preguntas frecuentes»**: 5 preguntas renderizadas como h3 + p, más JSON-LD `FAQPage` generado desde la misma constante `FAQS`, con texto idéntico al HTML. Las respuestas usan solo hechos ya presentes en la página o en `PERFILES`.
  - «¿Quiénes son pintoras chilenas actuales?»: apunta a «pintoras chilenas actuales» (19 impr, pos 3,3) y «pintores chilenos actuales» (5 impr, pos 59; menciona el perfil de Totoy Zamudio).
  - «¿Qué pintoras chilenas son famosas?»: apunta a «pintoras chilenas famosas» (13 impr, pos 6,9).
  - «¿Qué pintoras chilenas recibieron el Premio Nacional?»: cubre Barrios 2011 y Bru 2015, y Garafulic 1995 como escultora.
  - «¿Hay pintoras contemporáneas trabajando hoy en regiones?»: apunta a «pintora chilena contemporanea» (5 impr, pos 1,8) y a «pintora» (11 impr, pos 9,4).
  - «¿Cómo consultar por una obra de Marcela Pedrosa?»: explica que las obras son por consulta (WhatsApp, correo o formulario), con envío a todo Chile y sin precios.
- **Párrafo de cierre** con enlaces internos a `/pinturas`, `/pintoras-chilenas` y `/mujeres-artistas-chilenas`.
- `modified` pasa de 2026-10-30 a 2026-11-26.

Medir: 2026-12-10 (14 d) y 2026-12-24 (28 d). Revisar en esas fechas la posición de «pintoras chilenas famosas» y de «pintoras chilenas actuales», el CTR de la página y si Search Console detecta el FAQPage.

## 2026-11-23 — Revisión 2026-11-23 (sin cambios de contenido): medición test Opus 5.5 y revisión de perfiles

Search Console (último día 2026-11-22). 90d: 26 clics / 1.193 impr / CTR 2.18 % / pos 10.7. 7d (2026-11-16..2026-11-22): 1 clics / 178 impr / CTR 0.56 % / pos 15.1 vs prev7 (2026-11-09..2026-11-15): 4 clics / 242 impr / CTR 1.65 % / pos 13.7. Opus 5.5 revisó las páginas candidatas y las dejó en «skipped» (sin cambios de contenido). Congeladas y no tocadas: lotes 2026-11-21 (hasta 11-28), tienda #40 (hasta 11-26) y lotes 11-10 (hasta 11-24). GA4: conector sigue pidiendo reautenticación. Medir el 2026-12-07.

No aplicado: `/artistas-chilenas/celia-castro` — El último cambio de snippet (CTR test) es del ~04/11, hace apenas ~19 días. Desde entonces hay unas 53 impresiones (0/43 y 0/10 en las dos últimas semanas), muy pocas para evaluar, y cambiarlo ahora invalidaría el test. Además, el snippet actual ya cumple el brief: nombre completo, 'pintora chilena', años, biografía y museos. Con pos 1,6 en «celia castro» y CTR casi 0, es probable que un panel de conocimiento o Wikipedia acapare los clics, algo que el snippet no resuelve. Conviene reevaluar a mediados de diciembre, con 4 semanas o más de datos posteriores al cambio, y verificar si perfilMetadata agrega sufijo de marca, porque el title podría superar los 60 caracteres.

No aplicado: `/artistas-chilenas/magdalena-mira` — El último cambio es del ~04/11. Desde entonces hay unas 31 impresiones (0/20 y 0/11), una muestra insuficiente para juzgar, y reescribirlo de nuevo contaminaría el test. La meta ya cubre la intención: 'Magdalena Mira Mena', 'pintora y escultora chilena', biografía y Museo Nacional de Bellas Artes, solo con datos existentes. Candidata para la próxima iteración si el CTR sigue en 0 tras 4 semanas: title 'Magdalena Mira Mena, pintora y escultora chilena', que suma 'Mena' («magdalena mira mena», pos 4) y 'chilena' sin cambiar datos. Antes hay que confirmar el largo con el sufijo de marca de perfilMetadata.


### Test CTR Opus 5.5 — medición 14 d (2026-11-23)

Antes 2026-10-24..2026-11-06 vs después 2026-11-09..2026-11-22 (GSC dataState all; el 22/11 puede no estar final: provisional). Total del sitio (8 URLs): 0/67 (CTR 0.00 %) → 1/62 (CTR 1.61 %). Sin control A/B: no es causal. Las páginas se descongelan. Re-medición 28 d en la primera corrida desde 2026-12-06.

| URL | Var. | Antes (clics/impr, CTR, pos) | Después | Veredicto |
|---|---|---|---|---|
| `/pinturas` | A | 0/11, 0.00 %, 4.5 | 0/3, 0.00 %, 3.7 | sin datos suficientes |
| `/artistas-chilenas/henriette-petit` | A | 0/14, 0.00 %, 4.1 | 0/17, 0.00 %, 7.6 | sin datos suficientes |
| `/guias/oleo-vs-acrilico` | A | 0/15, 0.00 %, 11.7 | 0/12, 0.00 %, 18.2 | sin datos suficientes |
| `/guias/cuanto-cuesta-un-cuadro-original-en-chile` | A | 0/9, 0.00 %, 4.3 | 0/8, 0.00 %, 8.1 | sin datos suficientes |
| `/cuadros` | A | 0/6, 0.00 %, 6.5 | 0/1, 0.00 %, 1.0 | sin datos suficientes |
| `/comprar-cuadros-al-oleo-chile` | A | 0/5, 0.00 %, 5.4 | 1/5, 20.00 %, 15.0 | sin datos suficientes |
| `/guias/elegir-cuadro-para-el-comedor` | A | 0/5, 0.00 %, 6.0 | 0/7, 0.00 %, 8.7 | sin datos suficientes |
| `/guias/como-encargar-una-pintura` | A | 0/2, 0.00 %, 9.5 | 0/9, 0.00 %, 6.0 | sin datos suficientes |

Volumen insuficiente (8 URLs, 67 → 62 impr): no se concluye ni se revierte nada.

### Medición vencida (cambios 2026-11-09, medir 11-23)

- `/artistas-chilenas/matilde-perez` (cambio 11-09): antes 2026-10-27..2026-11-08 0/19 CTR 0.0 % pos 4.4 → después 2026-11-10..2026-11-22 0/0 CTR 0 % pos 0. Sin impresiones en el período posterior (0/0): sin conclusión.


## 2026-11-10 — CTR fichas laguna / retrato y guía de colgar

Search Console (sc-domain:mpedrosa.studio), pull 2026-11-10. Ventanas hasta 2026-11-09 (se excluyó el 11-10 por parcial). 90d (2026-08-12..2026-11-09): 22 clics / 829 impr / CTR 2,65 % / pos 9,1. 28d: 16 / 613 / 2,61 % / pos 9,1. 7d: 5 / 361 vs prev7 5 / 199. Copy aplicado por Cursor. Sin menú/nav/home. Sin precios. Sin página nueva (gaps.json vacío). Medir 2026-11-24. GA4: sin propiedad para este sitio.

### `/pinturas/laguna-cordillera-atardecer`

Title `Laguna y cordillera al atardecer | Óleo de Marcela Pedrosa` → `Laguna y cordillera al atardecer | óleo sobre tela`. Description con laguna, cordillera, atardecer y juncos (hechos del repo), sin medida. H1 y lede alineados. Hubs de la ficha: deja `/cuadros` y `/comprar-cuadros-al-oleo-chile` (congeladas) y apunta a impresionismo figurativo, living y la guía de colgar. `lastmod` 2026-11-10.

### `/guias/cuidar-y-colgar-pintura-al-oleo`

Title `Cómo cuidar y colgar una pintura al óleo` → `Cómo colgar un cuadro al óleo y cuidarlo en casa`. H1 `Cómo colgar y cuidar una pintura al óleo`. Meta nueva (146). El índice conserva la description del 11-03. Enlaces nuevos a `/pinturas/retrato-con-mano` y `/pinturas/laguna-cordillera-atardecer` (sin medida publicada). `modified` y lastmod 2026-11-10.

### `/pinturas/retrato-con-mano`

Title `Retrato con mano al mentón | Óleo de Marcela Pedrosa` → `Retrato con mano al mentón | óleo sobre tela`. Description con la mano al mentón y el color en planos (ficha visual ya documentada), sin medida. H1 y lede alineados. `lastmod` 2026-11-10.

### Enlace de hub

`/retratos-al-oleo` (fuera del menú, no congelada) nombra la guía de colgar junto al retrato con mano. Title del hub intacto.

Detalle en `docs/seo/ctr-tracking.md`. Lista: `docs/seo-lote-2026-11-10.md`.

## 2026-11-09 — CTR perfil Matilde Pérez

Search Console (sc-domain:mpedrosa.studio), pull 2026-11-09. 90d (2026-08-11..2026-11-08): 21 clics / 779 impr / CTR 2,70 % / pos 8,9. 7d (11-02..11-08): 5 / 395 vs prev7 (10-26..11-01) 5 / 124. Copy: DeepSeek V4.1 Flash, aplicado y revisado por Grok Bot. Sin menú/nav/home. Sin precios. Medir 2026-11-23. GA4: sin propiedad para este sitio.

### `/artistas-chilenas/matilde-perez`

Title `Matilde Pérez, arte cinético (1916-2014)` → `Matilde Pérez (1916-2014), artista cinética chilena`. Description sin «Su obra no se vende en este sitio» y con hechos del perfil (Centro de Investigaciones Cinéticas 1975, Premio Altazor 2004). `modified` y `sitemap-lastmod` 2026-11-09. Detalle en `docs/seo/ctr-tracking.md`.

## 2026-11-07 — CTR + tech

Search Console (sc-domain:mpedrosa.studio), pull 2026-11-07. 90d: 21 clics / 717 impr / CTR 2,93 % / pos 8,3. 7d: 7 / 389 vs prev7 4 / 79. Congeladas: magdalena-mira, celia-castro, aurora-mira. Copy: DeepSeek V4.1 Flash (gen-1794054420-a3a4WqutsFAGMKkyWeoc), aplicado por Grok Bot. Sin menú/nav/home. Sin precios. Medir CTR 2026-11-21. GA4 omitido (reauth).

### `/pintoras-chilenas`

Title `Pintoras chilenas famosas y actuales | con fuente` → `Pintoras chilenas famosas y actuales: lista con fuentes`. Description y H1 iguales. Enlace interno nuevo a `/guias/que-es-el-impresionismo-figurativo` junto al hub de impresionismo.

### `/guias/que-es-el-impresionismo-figurativo`

Title/H1 (mismo campo GuideShell) `Qué es el impresionismo figurativo | figura y luz` → `Qué es el impresionismo figurativo: definición y ejemplos`. Description igual. `modified` 2026-11-07.

### Tech

301 `/figura-recostada` → `/pinturas/figura-recostada` en `next.config.ts` (slug correcto en sitemap; 404 live confirmado).
