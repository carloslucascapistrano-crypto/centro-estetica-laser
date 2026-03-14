# Capistrano Estética Láser — Web

Página web para **Capistrano Estética Láser** (Vigo): tratamientos, productos a la venta, galería, información y múltiples formas de contacto, con estilo moderno y asistente de información.

## Datos del centro (ya integrados)

- **Dirección:** Rúa de Zamora, 77 Bajo B — 36203 Vigo (Pontevedra)
- **Teléfono:** 690 155 560
- **Horario:** De lunes a viernes de 9:00 a 21:00
- **Email:** centrocapistranoinfo@gmail.com
- **Logo:** Incluido en cabecera y pie (archivo en `imagenes/logo-capistrano.png`)

## Cómo ver la web

1. Abre la carpeta `centro-estetica-laser` en el explorador de archivos.
2. Haz doble clic en `index.html` para abrirlo en el navegador.

O desde la terminal (en la carpeta del proyecto):

```bash
start index.html
```

## Contenido incluido

- **Inicio:** Carrusel de imágenes (hero) con mensaje de bienvenida y botones de reserva.
- **Tratamientos:** Mascarilla Hollywood, HIFU, tratamientos faciales, fisioterapia, láser/depilación, tratamientos corporales.
- **Productos:** Sección de venta de productos (cuidado facial, corporal, protección solar, otros) con tarjetas y enlace a contacto.
- **Instalaciones:** Galería de fotos del centro.
- **Sobre nosotros:** Texto y foto del equipo/centro.
- **Asistente (agente):** Widget flotante “¿Necesitas ayuda?” que responde a preguntas sobre horario, ubicación, reservas y productos; incluye botones rápidos y campo de texto.
- **Contacto:**
  - Formulario (nombre, email, teléfono, tratamiento de interés, mensaje).
  - Teléfono.
  - Email.
  - WhatsApp (enlace directo).
  - Dirección y enlace a Google Maps.

## Sustituir por tus fotos

Las imágenes están preparadas para cargarse desde la carpeta **`imagenes`**. Si un archivo no existe, se muestra una imagen de apoyo (placeholder).

Nombres que debes usar al guardar tus fotos (ver `imagenes/INSTRUCCIONES-IMAGENES.txt`):

- Hero: `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg`
- Tratamientos: `tratamiento-hollywood.jpg`, `tratamiento-hifu.jpg`, `tratamiento-facial.jpg`, `tratamiento-fisio.jpg`, `tratamiento-laser.jpg`, `tratamiento-corporal.jpg`
- Galería: `galeria-1.jpg` … `galeria-6.jpg`
- Productos: `producto-1.jpg` … `producto-4.jpg`
- Sobre nosotros: `sobre-nosotros.jpg`

Cuando tengas las fotos, guárdalas en `imagenes/` con esos nombres y se mostrarán automáticamente.

## Personalizar datos de contacto

Los datos de Capistrano (teléfono, email, dirección, horario, WhatsApp) están ya en `index.html`. Si cambian, edita las secciones de contacto y el script del asistente en `script.js` (objeto `respuestas`).

## Envío del formulario

El formulario está preparado en el front (validación y mensaje de “Enviando…”). Para que los mensajes lleguen a tu correo o base de datos necesitas conectar el formulario a un backend o servicio (por ejemplo Formspree, Netlify Forms, o un script en tu servidor). Si quieres, en otro paso podemos añadir esa integración.

---

Diseño responsive (móvil y escritorio), estilo moderno con toques futuristas (grid sutil, glassmorphism, tipografía Syne), menú hamburguesa en móvil, carrusel automático en el hero, animaciones al scroll y asistente de información con respuestas automáticas.
