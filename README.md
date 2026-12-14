# Electrónica Mega — Plantilla demo

Landing page para negocio local, hecha con **HTML, CSS y JavaScript puro** (sin frameworks ni dependencias).

**Estilo:** Tecnológico oscuro con neón cian y violeta y detalles monoespaciados.

## Qué incluye
- Catálogo con **buscador**, filtros por categoría y orden por precio.
- Fichas con especificaciones, precio anterior y % de descuento automático.
- **Oferta del día** con cuenta regresiva hasta medianoche.
- Servicio técnico con tarifas "desde" y formulario tipo ticket que envía la falla por WhatsApp.
- Preguntas frecuentes desplegables. Equipos dibujados en SVG (no requiere fotos).
- Botón flotante y enlaces a **WhatsApp** con mensajes ya escritos.
- Menú móvil, diseño adaptable a celular, tablet y escritorio, y animaciones suaves (se desactivan si el usuario prefiere menos movimiento).
- Mapa de Google, horarios y redes sociales.

## Cómo personalizar
Todo se edita en **`config/site-config.js`**, sin tocar el HTML:

- Nombre, teléfono, WhatsApp (`whatsapp: '51XXXXXXXXX'`), correo, dirección y horarios.
- `openingHours`: horario real para el indicador *Abierto / Cerrado* (0 = domingo).
- `social`: deja el valor vacío (`''`) para ocultar una red.
- `products`: nombre, categoría, `icon` (phone, laptop, tablet, headphones, earbuds, watch, speaker, gamepad, charger), precio, `oldPrice` opcional, `specs` y `badge`.
- `deal` (oferta del día) y `repairs` (servicio técnico).
- `messages`: textos que se envían por WhatsApp.

Los colores y la tipografía están al inicio de `css/style.css` (variables `:root`).

## Estructura
```
index.html
config/site-config.js   ← datos del negocio
css/style.css           ← estilos
css/responsive.css      ← celular y tablet
js/main.js              ← menú, WhatsApp, horario, formularios (común)
js/catalog.js           ← secciones propias de este rubro
js/contact.js           ← ayudas del formulario
assets/                 ← logo e ilustraciones
```

## Publicar
Sube la carpeta tal cual (con `index.html` en la raíz) a GitHub y conéctala a Cloudflare Pages: sin comando de build y con el directorio de salida `/`.

---
Negocio ficticio de demostración · Plantilla de [SumaqCodeStudio](https://sumaqcodestudio.com/)
