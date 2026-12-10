# PEAK — Landing

Landing estática de PEAK (exportada de Claude Design). No necesita build: `index.html` + `support.js` + assets en `uploads/`. Cada push a `main` se publica en Vercel.

## Actualizar precios y stock

En `index.html`, buscá el comentario `// ── Datos editables: actualizá precios y stock acá ──` y editá el array `PRODUCTS`:

```js
{ name: 'Creatina Star Nutrition', formato: '', flavors: ['Sin sabor'], description: '...', price: 25500, image: 'uploads/creatina-star.webp', alt: 'Bolsa de Creatina Star Nutrition…', stock: true },
```

- `price`: número entero en pesos, **sin** `$` ni puntos (se formatea solo como `$25.500`).
- `stock`: `true` = "Pedir"; `false` = muestra "Sin stock" y el botón pasa a "encargue".
- `image`: ruta a la foto en `uploads/` (WebP, máx. 1000px de lado, < 200 KB), por ejemplo `uploads/creatina-star.webp`. Se muestra entera (`contain`). Si falta, se ve "PEAK." en su lugar.
- `alt`: descripción de la foto, por ejemplo "Pote de Whey Protein ENA sabor vainilla y chocolate".
- Para agregar un producto, copiá una línea y cambiá los valores; para sacarlo, borrá la línea.

- `formato`: presentación, por ejemplo `'Caja x12'`. Se muestra en gris arriba del precio y se suma al mensaje de WhatsApp ("Quiero Crudda Bar (Caja x10) ($20.000)"). Vacío = no se muestra.
- `flavors`: un sabor `'[CONFIRMAR]'` no se muestra como chip hasta que lo reemplaces por el real. `[]` = sin chips.
- `hidden: true`: oculta la card sin borrarla (sacalo para volver a mostrarla).

En el mismo bloque están:

- `MSG_GENERAL`, `MSG_ENCARGUE`, `msgProducto`, `msgSinStock`: los textos que se precargan en WhatsApp.
- `SHOW_VENTAS` / `SHOW_FAQ`: muestran u ocultan "Ya están rindiendo" y "Preguntas" (`true` / `false`).
- `FAQS` y `MARQUEE`.

## WhatsApp por ciudad

Los números están en un solo objeto, `CONTACTOS`, al principio de [`ciudad.js`](ciudad.js) (formato `549...`, sin `+`):

```js
tandil: { nombre: 'Tandil', numero: '5491126320965', sub: 'Entrega o retiro en Tandil' },
caba:   { nombre: 'CABA / Bs As', numero: '5492494574546', sub: 'Entrega o retiro en Capital y alrededores' },
```

- Cada vez que alguien toca un botón de WhatsApp se abre el selector "¿Desde dónde pedís?". Al elegir, se abre WhatsApp con el número de esa ciudad y el mensaje de ese botón.
- La última ciudad elegida queda guardada en el navegador (`localStorage`, clave `peak_ciudad`) solo para marcarla en el selector como "Última vez" y ponerle el foco: se confirma con un toque o con Enter.
- "Entrega o retiro en: ___ 📍" se completa solo con la ciudad elegida.
- Los links "WhatsApp Tandil" y "WhatsApp CABA" del footer van directo a cada número, sin selector.

## Analytics

Usa Vercel Web Analytics. Hay que activarlo en Vercel (Project → Analytics → Enable). Eventos: `elegir_ciudad` con `ciudad`, y `click_whatsapp` con `ciudad`, `origen` (`producto`, `hero`, `nav`, `flotante`, `encargue`, `cta`, `footer`) y `producto`. Los eventos personalizados requieren el plan Pro de Vercel.

Después:

```bash
git add index.html && git commit -m "Actualizar precios" && git push
```

## Ver local

```bash
npx serve .
```
