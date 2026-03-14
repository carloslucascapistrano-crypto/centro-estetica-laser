/**
 * Netlify Function: crea una sesión de Stripe Checkout y devuelve la URL.
 * Variables de entorno en Netlify: STRIPE_SECRET_KEY
 */
const Stripe = require('stripe');

exports.handler = async function (event, context) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Método no permitido' }) };
  }

  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    console.error('STRIPE_SECRET_KEY no configurada');
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Pasarela de pago no configurada. Contacta con el administrador.' })
    };
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch (e) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Cuerpo de la petición inválido' }) };
  }

  const { items, totalCents, email, nombre, direccion, cp, ciudad, telefono, comentarios } = body;
  if (!items || !Array.isArray(items) || items.length === 0 || typeof totalCents !== 'number' || totalCents < 50) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Carrito inválido o total insuficiente' })
    };
  }

  const siteUrl = process.env.URL || process.env.DEPLOY_PRIME_URL || 'https://tu-sitio.netlify.app';
  const successUrl = body.successUrl || (siteUrl + '/order-success.html?session_id={CHECKOUT_SESSION_ID}');
  const cancelUrl = body.cancelUrl || (siteUrl + '/order-cancel.html');

  const stripe = new Stripe(secret);

  var baseUrl = siteUrl.replace(/\/$/, '');
  const lineItems = items.map(function (item) {
    var productData = {
      name: item.nombre || 'Producto',
      description: item.cantidad ? 'Cantidad: ' + item.cantidad : undefined
    };
    if (item.imagen) {
      var imgUrl = item.imagen.startsWith('http') ? item.imagen : baseUrl + '/' + item.imagen;
      try { productData.images = [imgUrl]; } catch (e) {}
    }
    return {
      price_data: {
        currency: 'eur',
        product_data: productData,
        unit_amount: Math.round(item.precioCents)
      },
      quantity: Math.max(1, parseInt(item.qty, 10) || 1)
    };
  });

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      customer_email: email || undefined,
      locale: 'es',
      metadata: {
        nombre: nombre || '',
        direccion: direccion || '',
        cp: cp || '',
        ciudad: ciudad || '',
        telefono: telefono || '',
        comentarios: comentarios || ''
      }
    });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: session.url })
    };
  } catch (err) {
    console.error('Stripe error:', err.message);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message || 'Error al crear la sesión de pago' })
    };
  }
};
