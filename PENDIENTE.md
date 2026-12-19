# PENDIENTE — lo que falta antes de publicar

> **Se abre a Google el día del dominio propio** — paso a paso en §5. Lo que
> falta abajo no lo bloquea: al publicar, los marcadores se esconden solos y
> nada se rellena. Pero cada punto que se complete suma.

---

## 1. Bloqueante — sin esto el carrito no sirve

### Precios

**Hecho el 2026-12-14:** Chiliguaro ₡8 000, Miguelito ₡10 000, Sangría ₡8 000
por litro, tomados del volante que reparten (pasado por Héctor por WhatsApp) y
puestos por pedido del dueño. Queda abierto lo de medio litro y el descuento por
combo.

Lo que sigue explica qué hace el sitio si algún precio vuelve a `null`
(por ejemplo, un producto nuevo sin precio confirmado):

- la tarjeta dice **"Consultar precio"** y enlaza a WhatsApp,
- el carrito no suma un total: dice **"A confirmar"**,
- el mensaje de WhatsApp sale con **"*TOTAL: a confirmar*"**,
- la pastilla del precio del botón flotante **desaparece**,
- el JSON-LD del producto **omite `offers`** (poner `price: 0` le declara a
  Google que el producto es gratis).

No se pusieron precios de relleno porque un precio inventado se ve exactamente
igual que uno real: nadie nota que hay que cambiarlo, y el día que se publique
el cliente estaría vendiendo a un precio que no es suyo. El tipo es
`number | null` justo para que sea imposible publicar una cifra falsa por
descuido.

**Qué preguntar:**

- [x] ¿Cuánto vale el litro de Chiliguaro? ₡8 000
- [x] ¿Cuánto vale el litro de Miguelito? ₡10 000
- [x] ¿Cuánto vale el litro de Sangría? ₡8 000
- [ ] ¿Existe medio litro u otra presentación?
- [ ] ¿Hay descuento por combo de 3? ¿Cuánto?

Al llenarlos, `hayPrecios` en `src/shared/data/productos.ts` pasa a `true` solo
si los tres tienen precio — es un cálculo, no una bandera a mano, para que no
se quede a medias.

---

## 2. Bloqueante — contenido que no nos toca inventar

### Reseñas

`src/features/resenas/data/resenas.json` son **tres marcadores** con
`"fuente": "pendiente"`. La sección pinta un aviso rojo que dice *"Sección
pendiente — no publicar así"*, y se ve así a propósito.

Ticoshot existe y sus reseñas las van a leer clientes decidiendo si compran. Un
testimonio inventado con nombre verosímil ahí es publicidad engañosa —Ley 7472
del consumidor— y quien responde es la marca del cliente.

**De dónde salen las reales, que ya existen y son gratis:**

- [ ] Comentarios de sus posts de [Instagram](https://www.instagram.com/ticoshotcr/)
      y [Facebook](https://www.facebook.com/ticoshotcr/), transcritos **literales**,
      con nombre de pila. Poner `"fuente": "instagram"` o `"facebook"`.
- [ ] Capturas de WhatsApp de clientes, con el nombre recortado.
      `"fuente": "whatsapp"`.

> Se intentó cosecharlos automáticamente y no se pudo: Facebook bloquea el
> `fetch` y el navegador del entorno devolvió *"policy check temporarily
> unavailable"*. Queda por hacer a mano.

### Historia

`src/features/historia/data/hitos.json` tiene dos hitos con
`"confirmado": false`. Se pintan atenuados y con la etiqueta **"Por confirmar
con el cliente"** a la vista.

- [ ] ¿Cómo arrancó en 2020? La historia de verdad.
- [ ] ¿Cuándo se sumaron el Miguelito y la Sangría, y por qué esos dos?
- [ ] ¿Cuál fue el primer evento grande?

---

## 3. Datos del negocio — `src/shared/config/negocio.ts`

Todo lo que está en `null` ahí es un dato que no tenemos, no un descuido.

- [x] ~~**`zonaEntrega`**~~ — **confirmado:** las entregas se hacen en
      **San Ramón de Alajuela**, y fuera de ahí **se organiza**. Son dos campos
      distintos, `zonaEntrega` y `entregaFueraDeZona`, porque cobertura y
      disposición no son lo mismo.
- [ ] **`metodosPago`** — el checkout ofrece **Sinpe Móvil** y **Efectivo**. Sin
      tarjeta, por ser operación de encargo y entrega. ¿Es correcto? ¿A qué
      número es el Sinpe?
- [ ] **`google.cid`** — ¿tiene ficha de Google Business? Sin ella los enlaces de
      mapa caen en una búsqueda por nombre, que es lo correcto pero no lo ideal.
- [ ] **`tiktok`** y **`correo`** — si existen, aparecen solos en la barra social
      y el pie.
- [ ] **`horarios`** — hoy `null` y el sitio no promete horario. ¿Hay uno?
- [ ] **Patente de licores** — define qué puede prometer el sitio sobre venta y
      entrega.

### Los shots por persona del cotizador

`src/features/eventos/lib/cotizador.ts` asume **2 / 4 / 7 shots por persona**
según el ambiente de la fiesta. **Esos tres números los puso el programador, no
el cliente**, y el cliente es bartender con más de cinco años de barra: sabe
cuánto toma la gente de verdad y estos deberían ser suyos.

El supuesto **se muestra en pantalla** —cada opción dice a cuántos shots
equivale y la tarjeta del resultado escribe la cuenta completa— justo para que
se pueda discutir en vez de creerle a ciegas.

- [ ] ¿Cuántos shots por persona, en una fiesta tranquila, una normal y una
      grande? Cambiarlo es editar una tabla de tres líneas.

---

## 4. Medios

- [x] ~~**Fotos de las tres botellas**~~ — **puestas.** Son las de sus
      publicaciones: la del Chiliguaro, la del Miguelito, la de la Sangría y la
      de los tres juntos. Los originales viven en `research/assets/` (no se
      versionan) y `scripts/optimizar-fotos.py` produce lo que sirve el sitio.

  Siguen siendo **las de Instagram**, o sea ya recomprimidas por ellos. Si el
  cliente tiene los archivos de cámara, se reemplazan en `research/assets/`, se
  corre el script otra vez y sale igual — por eso la receta está escrita.

  El dibujo SVG (`Botella.tsx`) no se borró: es el respaldo para cualquier
  sabor nuevo que todavía no tenga foto.

- [ ] **Reimprimir las etiquetas con el 7133 6880.** Las impresas traen el
      viejo, 8943 9595, y por eso sale en toda foto de producto (incluidas las
      imágenes de la campaña navideña, `contenido/navidad-2026/`). Cuando
      lleguen las nuevas, rehacer las fotos de `research/assets/` y correr
      `scripts/optimizar-fotos.py` otra vez.

- [ ] **Videos originales** de sus reels, para la banda de video que va debajo
      del hero (todavía no construida — ver §6).

- [ ] **Logo vectorial del cliente.** El de
      `src/shared/components/ui/Logo.tsx` es una **interpretación** dibujada a
      mano en SVG, no el archivo original. Cuando llegue el suyo se reemplazan
      los paths y nada más.

- [x] ~~**Imagen Open Graph**~~ — **hecha.** `public/marca/og.jpg`, 1200×630,
      compuesta desde la foto de los tres recortando una franja horizontal
      centrada en las etiquetas.

- [x] ~~**Favicon e iconos**~~ — **hechos**, a partir del logo real:
      `icon.png` (32), `icon-192.png`, `icon-512.png` y `apple-icon.png` (180).

---

## 5. Despliegue

### El interruptor que abre el sitio a Google

`negocio.publicado` está en **`false`**, y con eso el sitio manda `noindex` y el
`robots.txt` bloquea a todos los rastreadores.

No es exceso de cautela: hoy los tres productos dicen *"Consultar precio"* y la
sección de reseñas lleva un aviso rojo de *"no publicar así"*. Si Google indexa
eso, el fragmento que sale en los resultados se queda con esos marcadores
**durante semanas** aunque se corrijan — y lo lee gente decidiendo si compra.
Y si mañana compran un dominio propio, el `.vercel.app` ya indexado compite con
el nuevo como contenido duplicado.

**Decisión del dueño (dic. 2026): se abre en cuanto esté el dominio propio**,
sin esperar precios ni reseñas. Para eso, al publicar el sitio **se limpia
solo** (`shared/lib/publicable.ts`, con pruebas):

- las reseñas `pendiente` desaparecen; si no queda ninguna real, la sección
  entera, sus dos olas y el enlace "Reseñas" del pie desaparecen con ella;
- los hitos `confirmado: false` desaparecen de la línea de tiempo;
- "Consultar precio" se queda: es verdad y es como vende mucha gente.

Nada se rellena. En cuanto se agregue una reseña real al JSON, la sección
vuelve sola.

Compartir por WhatsApp funciona igual con la bandera apagada: Open Graph no
depende de ella.

### Paso a paso el día del dominio — en este orden

**1–4 hechos el 2026-12-13** con `ticoshot.com` (Squarespace → A `@` 216.198.79.1 y CNAME `www` al de Vercel; `www` y `http` redirigen con 308 al dominio sin `www`). `NEXT_PUBLIC_SITIO_URL` estaba como *Secret* y Vercel no deja editar una `NEXT_PUBLIC_` así: se borró y se creó como *Config*. Squarespace pide el código 2FA para cambiar el DNS (también para el TXT de Search Console).

**5 hecho el 2026-12-13:** propiedad de prefijo de URL `https://ticoshot.com/` en la cuenta de Google **barckstar.lml@gmail.com** (no en info@ de MAS), verificada con el archivo `public/googlefdde6de795c73b0d.html` — **no borrarlo**. Sitemap enviado (al principio sale "No se ha podido obtener", normal en una propiedad nueva) e indexación de `/` solicitada.
**2026-12-18:** creadas `/sangria` y `/miguelito` (SEO por producto). Indexación
solicitada para las dos y sitemap reenviado: Google descubrió 3 páginas. Revisar
en 1–2 semanas en Search Console → Páginas que salgan como indexadas, y en
Rendimiento qué búsquedas ("sangría", "miguelito") empiezan a traer clics.

El orden importa: si se abre a Google **antes** de fijar el dominio, Google
indexa el `.vercel.app` y después hay que pelear el duplicado.

1. [x] **Vercel → proyecto → Settings → Domains**: agregar el dominio (con y
       sin `www`, uno redirigiendo al otro) y poner los DNS que pide Vercel.
       Esperar a que diga *Valid Configuration*.
2. [x] **Vercel → Settings → Environment Variables**, en *Production*:
       `NEXT_PUBLIC_SITIO_URL=https://eldominio.com` — **con `https://`**, si
       no se descarta (ver `shared/config/sitio.ts`). De ahí salen el canonical,
       el sitemap, el JSON-LD y la imagen de compartir.
3. [x] **Redeploy** y abrir `https://eldominio.com/sitemap.xml`: tiene que
       salir el dominio nuevo, no el `.vercel.app`.
4. [x] `negocio.publicado` → **`true`** en `src/shared/config/negocio.ts`,
       commit a main. Abrir `/robots.txt`: tiene que decir `Allow: /` y traer
       el `Sitemap:`.
5. [x] **Google Search Console**: verificar el dominio (registro TXT en el
       DNS), enviar `sitemap.xml` y pedir indexación de `/`.
6. [ ] **Ficha de Google Business** con el teléfono 7133 6880 y el dominio;
       el `cid` que dé va a `negocio.google.cid`.
       **Creada el 2026-12-14, sin verificar.** No existía ninguna ficha
       (nada que reclamar). Cuenta **barckstar.lml@gmail.com**, categoría
       **Fabricante de alcohol** — "Tienda de bebidas alcohólicas" obliga a
       tener local visitable y "Destilería" sería falso. Sin local, área de
       servicio San Ramón (Alajuela), teléfono 7133 6880, sitio
       `https://ticoshot.com`, WhatsApp `https://wa.me/50671336880`.
       **Verificación, 2026-12-14:** dirección privada del dueño puesta
       (no se anota aquí: es privada) y Google la aceptó.
       **El único método que ofrece es un video**, en UNA sola toma continua:
       (1) los alrededores, con calles o negocios cercanos; (2) el nombre
       Ticoshot impreso (etiqueta, volante, tarjeta); (3) el equipo de
       preparación o algo que pruebe que el negocio es suyo. Se graba desde la
       app de Google Maps o la de Perfil de Empresa, con la cuenta barckstar.
       El `cid` sale cuando esté verificada.
       **Perfil completado al 100 %:** descripción (datos confirmados, sin
       enlaces) y las 4 fotos de sus publicaciones (los tres, Chiliguaro,
       Miguelito, Sangría). Sin foto de fachada (no hay local). Se saltaron
       Google Ads y Workspace (pagos). Nada se ve en Google hasta verificar.
7. [ ] **El dominio en la bio** de Instagram y Facebook.
       FB listo (2026-12-13). **IG, 2026-12-14:** presentación nueva con
       `ticoshot.com` y el teléfono 7133 6880 (antes traía el viejo). **Falta
       el campo "Sitio web" de IG**, el único enlace que se puede tocar:
       Instagram solo deja editarlo desde la app del celular.
- [ ] Auditar **Lighthouse sobre el build de producción**, nunca sobre el dev
      server. Objetivo: >95 en las cuatro categorías.

---

## 6. Construido a medias a propósito

- [ ] **Banda de reels bajo el hero.** El diseño la contempla: video cargado
      perezosamente con `next/dynamic`, fuera del pliegue. No se construyó
      porque no hay material. El hero sigue sin video a propósito — es lo que
      permite que el LCP sea un degradado.

---

## 7. Decisiones que conviene revisar con el cliente

- El sitio **no se ve idéntico a su Instagram**, y es a propósito: ahí el texto
  es blanco sobre coral y eso mide 2,32:1 cuando WCAG AA exige 4,5:1. Aquí los
  titulares van en marrón oscuro sobre el coral. Está medido y documentado en
  `src/app/globals.css`.
- **Historia, trayectoria y quiénes somos se fundieron en una sección** con
  línea de tiempo. Eran la misma información tres veces.
- **Eventos no pasa por el carrito.** Una boda de 120 personas es una
  cotización, no una compra con precio cerrado.
