# Cómo poner la web operativa hoy (Netlify + Stripe)

Sigue estos pasos para tener la tienda online con pagos reales en menos de 30 minutos.

---

## 1. Cuenta Stripe (gratis)

1. Entra en [stripe.com](https://stripe.com) y crea una cuenta (o inicia sesión).
2. En el panel de Stripe ve a **Developers → API keys**.
3. Copia la **Secret key** (empieza por `sk_test_` para pruebas o `sk_live_` para producción).
   - Para probar sin cobrar de verdad usa **Test mode** (cambia el interruptor en la esquina) y la clave `sk_test_...`.

---

## 2. Subir la web a Netlify

1. Entra en [netlify.com](https://www.netlify.com) y regístrate (puedes usar “Sign up with GitHub” o email).
2. En el panel: **Add new site → Deploy manually**.
3. **Arrastra la carpeta completa** `centro-estetica-laser` (con todo dentro: index.html, productos.html, imagenes, netlify, styles.css, script.js, etc.) a la zona de “Drag and drop your site output folder here”.
4. Netlify desplegará el sitio y te dará una URL tipo `https://nombre-random-12345.netlify.app`. Ya está la web online.

---

## 3. Configurar la clave de Stripe en Netlify

1. En Netlify, entra en tu sitio → **Site configuration** (o **Site settings**) → **Environment variables**.
2. **Add a variable** (o “Add variable” / “New variable”):
   - **Key:** `STRIPE_SECRET_KEY`
   - **Value:** la clave que copiaste de Stripe (por ejemplo `sk_test_...`).
3. Guarda. Netlify puede pedirte un **nuevo deploy** para que la variable se aplique: en **Deploys** haz clic en **Trigger deploy → Deploy site** (o “Clear cache and deploy site”).

---

## 4. Probar el pago

1. Abre tu URL de Netlify (por ejemplo `https://nombre-random-12345.netlify.app`).
2. Añade un producto al carrito, ve a “Ir al pago”, rellena datos de envío y en el paso de pago pulsa **“Pagar ahora”**.
3. Serás redirigido a Stripe. En modo **test** puedes usar la tarjeta de prueba:
   - Número: `4242 4242 4242 4242`
   - Fecha: cualquier fecha futura (ej. 12/34)
   - CVC: cualquier 3 dígitos (ej. 123)
4. Después de pagar, Stripe te devuelve a tu página de **Pedido realizado** (`order-success.html`).

---

## 5. Pasar a pagos reales (cuando quieras)

1. En Stripe, completa la verificación de tu cuenta (datos del negocio, cuenta bancaria).
2. En Stripe, cambia a **Live mode** y copia la **Secret key** que empieza por `sk_live_...`.
3. En Netlify, en **Environment variables**, edita `STRIPE_SECRET_KEY` y pega la nueva clave `sk_live_...`.
4. Haz un nuevo deploy en Netlify. A partir de ahí los pagos serán reales.

---

## Resumen

| Paso | Dónde | Qué hacer |
|------|--------|-----------|
| 1 | Stripe | Crear cuenta y copiar **Secret key** (test o live). |
| 2 | Netlify | Subir la carpeta del proyecto (drag & drop). |
| 3 | Netlify | Añadir variable `STRIPE_SECRET_KEY` con la clave de Stripe y volver a desplegar si hace falta. |
| 4 | Tu URL | Probar compra con tarjeta de test `4242 4242 4242 4242`. |

Con esto la página está operativa hoy mismo: web en vivo y pagos con tarjeta funcionando. Los pedidos y cobros aparecen en el panel de Stripe.
