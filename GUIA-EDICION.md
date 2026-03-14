# Guía para editar la web de Capistrano Estética Láser

Puedes cambiar textos, imágenes, precios y estilos tú mismo sin necesidad de un programador. Solo necesitas un editor de texto (Bloc de notas, Notepad++, VS Code, Cursor, etc.).

---

## ¿La web funciona por completo?

**Sí.** El `index.html` que tienes es totalmente operable. Para ver la web:

1. Mantén en la **misma carpeta** estos archivos:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `productos-data.js`
   - carpeta `imagenes/`
2. Abre `index.html` con doble clic (se abre en el navegador) o arrastra el archivo a Chrome/Edge/Firefox.

Todo (tratamientos, productos, carrito, checkout, asistente, formulario de contacto) funciona en local. Si subes la carpeta entera a un hosting, funcionará igual.

---

## Resumen: qué archivo editar para qué

| Quieres cambiar… | Archivo | Dónde / qué |
|------------------|---------|-------------|
| **Productos** (nombre, precio, descripción, foto) | `productos-data.js` | Array `PRODUCTOS_CAPISTRANO`, cada objeto tiene `nombre`, `precio`, `imagen`, `resumen`, `descripcion` |
| **Añadir o quitar un producto** | `productos-data.js` | Copiar/pegar un bloque `{ id: '...', nombre: '...', ... }` o borrarlo. El `id` debe ser único y sin espacios (ej: `mi-crema`) |
| **Textos de la página** (títulos, párrafos, tratamientos, contacto) | `index.html` | Buscar el texto en el archivo y sustituirlo |
| **Imágenes del hero** (carrusel de portada) | `index.html` | Buscar `hero-slide` y cambiar la `url()` en cada `style="background-image: url('...')"` |
| **Imágenes de tratamientos** | `index.html` | En cada `<img src="imagenes/...">` poner la ruta de tu imagen (o dejar como está si ya usas la carpeta `imagenes/`) |
| **Imágenes de la galería** | `index.html` | Sección "instalaciones": cada `galeria-item` tiene `url('imagenes/galeria-X.jpg')`. Sustituir por tus archivos con ese nombre en `imagenes/` |
| **Logo** | `index.html` | Buscar `logo-capistrano.png` y cambiar la ruta si tu logo tiene otro nombre (y guardar el archivo en `imagenes/`) |
| **Colores, tamaños, fuentes** | `styles.css` | Variables al inicio (`:root`) y luego las clases que quieras (por ejemplo `.btn-primary`, `.section-title`) |
| **Comportamiento** (carrito, asistente, formulario) | `script.js` | Solo si sabes un poco de JavaScript; si no, mejor no tocar |

---

## Cómo quitar las imágenes que vienen por defecto y usar solo las tuyas

Hay dos tipos de imágenes:

### 1. Imágenes que ya apuntan a la carpeta `imagenes/`

Estas intentan cargar archivos **tuyos** desde la carpeta `imagenes/`:

- **Logo:** `imagenes/logo-capistrano.png`
- **Tratamientos:** `imagenes/tratamiento-hollywood.jpg`, `tratamiento-hifu.jpg`, `tratamiento-facial.jpg`, `tratamiento-fisio.jpg`, `tratamiento-laser.jpg`, `tratamiento-corporal.jpg`
- **Galería:** `imagenes/galeria-1.jpg` … `imagenes/galeria-6.jpg`
- **Sobre nosotros:** `imagenes/sobre-nosotros.jpg`

**Qué hacer:**  
Coloca en la carpeta `imagenes/` tus archivos con **exactamente** esos nombres. Si el archivo no existe, la web muestra una imagen de respaldo (placeholder). En cuanto pongas tu archivo con ese nombre, se verá la tuya.

Si quieres otros nombres (por ejemplo `mi-logo.png`):

1. Guarda tu archivo en `imagenes/` (ej. `imagenes/mi-logo.png`).
2. En `index.html` busca `logo-capistrano.png` y cambia a `mi-logo.png` (quedará `imagenes/mi-logo.png`).

### 2. Imágenes que vienen de internet (Unsplash)

- **Hero (carrusel):** en `index.html` verás 3 líneas con `url('https://images.unsplash.com/...')`. Esas son las 3 imágenes del carrusel de portada.
- **Productos:** en `productos-data.js` cada producto tiene una propiedad `imagen: 'https://images.unsplash.com/...'`.

**Para usar solo tus fotos:**

**Hero (portada):**

1. Guarda tus 3 fotos en `imagenes/`, por ejemplo: `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg`.
2. Abre `index.html` y busca `hero-slide`.
3. Sustituye cada línea para que quede así (ajusta el nombre si usas otros):
   - Primera: `style="background-image: url('imagenes/hero-1.jpg');"`
   - Segunda: `style="background-image: url('imagenes/hero-2.jpg');"`
   - Tercera: `style="background-image: url('imagenes/hero-3.jpg');"`

**Productos:**

1. Guarda una foto por producto en `imagenes/`, por ejemplo: `zero-foam-cleanser.jpg`, `zero-pore-oil.jpg`, etc.
2. Abre `productos-data.js`.
3. En cada producto verás `imagen: 'https://...'`. Cámbialo por la ruta a tu imagen, por ejemplo:  
   `imagen: 'imagenes/zero-foam-cleanser.jpg'`  
   Haz lo mismo para todos los productos que quieras con foto propia.

Así “quitas” las imágenes de internet y usas solo las tuyas.

---

## Cómo hacer ajustes habituales

### Cambiar precios de productos

1. Abre `productos-data.js`.
2. Busca el producto por nombre (o por `id`).
3. Cambia la línea `precio: 0` por el valor en euros, por ejemplo:  
   `precio: 24.99`  
   Se mostrará como 24,99 €.

### Cambiar textos de un tratamiento

1. Abre `index.html`.
2. Busca el nombre del tratamiento (por ejemplo "Mascarilla Hollywood").
3. En esa misma tarjeta puedes cambiar el `<h3>` (título) y el `<p>` (descripción).

### Cambiar teléfono, email o dirección

En `index.html` busca el número (690 155 560), el email (centrocapistranoinfo@gmail.com) o "Rúa de Zamora" y sustituye por los correctos. Aparecen en la sección Contacto y en el pie de página. Si el asistente también los usa, están en `script.js` (busca "690" o "centrocapistranoinfo").

### Cambiar colores de la web

Abre `styles.css`. Al principio verás algo como:

```css
:root {
  --color-accent: #c9a86c;
  --color-bg: #0f0f0f;
  ...
}
```

- `--color-accent`: color dorado/detalles y botones. Cámbialo por otro en hexadecimal (ej. `#2d8a6e` para verde).
- `--color-bg`: fondo general.
- `--color-text`: texto principal.

Guarda el archivo y recarga la página en el navegador.

---

## Estructura de la carpeta recomendada

```
centro-estetica-laser/
├── index.html          ← Página principal (textos, estructura, hero, tratamientos, galería, contacto)
├── styles.css          ← Estilos (colores, tamaños, diseño)
├── script.js           ← Lógica (menú, carrito, checkout, asistente)
├── productos-data.js   ← Lista de productos (nombre, precio, imagen, descripción)
├── GUIA-EDICION.md     ← Esta guía
└── imagenes/
    ├── logo-capistrano.png
    ├── hero-1.jpg, hero-2.jpg, hero-3.jpg      (si usas tus fotos en el hero)
    ├── tratamiento-hollywood.jpg
    ├── tratamiento-hifu.jpg
    ├── ... (resto de tratamientos y galería)
    └── zero-foam-cleanser.jpg, ...              (fotos de productos si usas las tuyas)
```

---

## Consejos

- **Siempre guarda una copia** de la carpeta antes de hacer muchos cambios.
- Después de editar, **recarga la página** en el navegador (F5 o Ctrl+F5 para ver cambios de estilos).
- Los nombres de archivo en `imagenes/` **deben coincidir** exactamente con lo que pones en el HTML o en `productos-data.js` (mayúsculas/minúsculas importan en muchos servidores).
- Para imágenes propias, formato **JPG o PNG** y al menos **800 px de ancho** suele verse bien en móvil y escritorio.

Con esto puedes editar todo el contenido, sustituir todas las imágenes por las tuyas y hacer los ajustes que necesites sin depender de nadie más.
