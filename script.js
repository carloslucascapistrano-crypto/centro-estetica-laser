/**
 * Capistrano Estética Láser - Interactividad + Tienda
 */

document.addEventListener('DOMContentLoaded', function () {
  // --- TIENDA: datos y carrito (localStorage) ---
  var CART_KEY = 'capistrano_cart';
  var productList = typeof PRODUCTOS_CAPISTRANO !== 'undefined' ? PRODUCTOS_CAPISTRANO : [];

  function getCart() {
    try {
      var raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateCartUI();
  }

  function addToCart(id, qty) {
    qty = Math.max(1, parseInt(qty, 10) || 1);
    var cart = getCart();
    var i = cart.findIndex(function (x) { return x.id === id; });
    if (i >= 0) cart[i].qty += qty;
    else cart.push({ id: id, qty: qty });
    saveCart(cart);
  }

  function removeFromCart(id) {
    var cart = getCart().filter(function (x) { return x.id !== id; });
    saveCart(cart);
  }

  function setCartItemQty(id, qty) {
    if (qty < 1) { removeFromCart(id); return; }
    var cart = getCart();
    var i = cart.findIndex(function (x) { return x.id === id; });
    if (i >= 0) { cart[i].qty = qty; saveCart(cart); }
  }

  function getProductById(id) {
    return productList.find(function (p) { return p.id === id; }) || null;
  }

  function formatPrecio(num) {
    return (num || 0).toFixed(2).replace('.', ',') + ' €';
  }

  function renderPrecioOferta(p) {
    if (p.precioAntes != null && p.precioAntes > p.precio) {
      var pct = Math.round((1 - p.precio / p.precioAntes) * 100);
      return '<span class="producto-precio-antes">' + formatPrecio(p.precioAntes) + '</span> ' +
             '<span class="producto-precio-ahora">' + formatPrecio(p.precio) + '</span>' +
             '<span class="producto-oferta-badge">-' + pct + '%</span>';
    }
    return '<span class="producto-precio-ahora">' + formatPrecio(p.precio) + '</span>';
  }

  function updateCartUI() {
    var cart = getCart();
    var totalItems = cart.reduce(function (sum, x) { return sum + (x.qty || 0); }, 0);
    var countEl = document.getElementById('nav-cart-count');
    if (countEl) {
      countEl.textContent = totalItems;
      countEl.setAttribute('data-count', totalItems);
      countEl.style.display = totalItems ? 'inline-flex' : 'none';
    }
    // Drawer
    var emptyEl = document.getElementById('cart-drawer-empty');
    var listEl = document.getElementById('cart-drawer-list');
    var footerEl = document.getElementById('cart-drawer-footer');
    var totalEl = document.getElementById('cart-drawer-total');
    if (emptyEl) emptyEl.style.display = cart.length ? 'none' : 'block';
    if (listEl) {
      listEl.innerHTML = '';
      var total = 0;
      cart.forEach(function (item) {
        var p = getProductById(item.id);
        if (!p) return;
        var sub = p.precio * item.qty;
        total += sub;
        var li = document.createElement('li');
        li.className = 'cart-drawer-item';
        li.innerHTML =
          '<img src="' + (p.imagen || '') + '" alt="" class="cart-drawer-item-img" onerror="this.src=\'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=128\'">' +
          '<div class="cart-drawer-item-info">' +
            '<div class="cart-drawer-item-name">' + (p.nombre || '') + '</div>' +
            '<div class="cart-drawer-item-qty">Cant: ' + item.qty + ' · ' + formatPrecio(p.precio) + '</div>' +
            '<div class="cart-drawer-item-precio">' + formatPrecio(sub) + '</div>' +
          '</div>' +
          '<button type="button" class="cart-drawer-item-remove" data-id="' + p.id + '" aria-label="Quitar">×</button>';
        listEl.appendChild(li);
        li.querySelector('.cart-drawer-item-remove').addEventListener('click', function () {
          removeFromCart(p.id);
        });
      });
      if (totalEl) totalEl.textContent = formatPrecio(total);
    }
    if (footerEl) footerEl.classList.toggle('hidden', !cart.length);
  }

  // Render grid de productos
  var gridEl = document.getElementById('productos-grid');
  if (gridEl && productList.length) {
    productList.forEach(function (p) {
      var art = document.createElement('article');
      art.className = 'producto-card';
      art.setAttribute('data-aos', '');
      art.setAttribute('data-product-id', p.id);
      art.innerHTML =
        '<div class="producto-img-wrap">' +
          (p.precioAntes != null && p.precioAntes > p.precio ? '<span class="producto-oferta-badge-card">Oferta</span>' : '') +
          '<img src="' + (p.imagen || '') + '" alt="' + (p.nombre || '') + '" loading="lazy" onerror="this.src=\'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400\'">' +
        '</div>' +
        '<div class="producto-content">' +
          '<h3>' + (p.nombre || '') + '</h3>' +
          (p.cantidad ? '<p class="producto-cantidad">' + p.cantidad + '</p>' : '') +
          '<p class="producto-precio">' + renderPrecioOferta(p) + '</p>' +
          '<p>' + (p.resumen || '') + '</p>' +
          '<span class="link-arrow">Ver más →</span>' +
        '</div>';
      gridEl.appendChild(art);
      art.addEventListener('click', function () {
        openProductModal(p.id);
      });
    });
  }

  // Destacados en inicio: 3 productos que enlazan a la tienda
  var destacadosEl = document.getElementById('productos-destacados');
  if (destacadosEl && productList.length) {
    var formatPrecioDest = function (num) { return (num || 0).toFixed(2).replace('.', ',') + ' €'; };
    var take = Math.min(3, productList.length);
    for (var d = 0; d < take; d++) {
      var p = productList[d];
      var a = document.createElement('a');
      a.href = 'productos.html';
      a.className = 'producto-destacado-card';
      a.setAttribute('data-aos', '');
      a.innerHTML =
        '<div class="producto-destacado-img">' +
          '<img src="' + (p.imagen || '') + '" alt="' + (p.nombre || '') + '" loading="lazy" onerror="this.src=\'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400\'">' +
        '</div>' +
        '<div class="producto-destacado-content">' +
          '<h3>' + (p.nombre || '') + '</h3>' +
          '<p class="producto-destacado-precio">' + (p.precioAntes != null && p.precioAntes > p.precio ? '<span class="producto-precio-antes">' + formatPrecioDest(p.precioAntes) + '</span> ' : '') + '<span class="producto-precio-ahora">' + formatPrecioDest(p.precio) + '</span></p>' +
          '<span class="link-arrow">Ver en tienda →</span>' +
        '</div>';
      destacadosEl.appendChild(a);
    }
  }

  // Modal producto
  var modalOverlay = document.getElementById('producto-modal-overlay');
  var modal = document.getElementById('producto-modal');
  var modalClose = document.getElementById('producto-modal-close');
  var modalTitle = document.getElementById('producto-modal-title');
  var modalPrecio = document.getElementById('producto-modal-precio');
  var modalResumen = document.getElementById('producto-modal-resumen');
  var modalDesc = document.getElementById('producto-modal-desc');
  var modalMas = document.getElementById('producto-modal-mas');
  var modalImgWrap = document.getElementById('producto-modal-img');
  var modalQty = document.getElementById('producto-modal-qty');
  var modalAdd = document.getElementById('producto-modal-add');

  function openProductModal(id) {
    var p = getProductById(id);
    if (!p) return;
    if (modalTitle) modalTitle.textContent = p.nombre || '';
    if (modalPrecio) {
      modalPrecio.innerHTML = p.precioAntes != null && p.precioAntes > p.precio
        ? '<span class="producto-precio-antes">' + formatPrecio(p.precioAntes) + '</span> <span class="producto-precio-ahora">' + formatPrecio(p.precio) + '</span> <span class="producto-oferta-badge">-' + Math.round((1 - p.precio / p.precioAntes) * 100) + '%</span>'
        : '<span class="producto-precio-ahora">' + formatPrecio(p.precio) + '</span>';
    }
    if (document.getElementById('producto-modal-cantidad')) {
      document.getElementById('producto-modal-cantidad').textContent = p.cantidad ? p.cantidad : '';
      document.getElementById('producto-modal-cantidad').style.display = p.cantidad ? 'block' : 'none';
    }
    if (modalResumen) modalResumen.textContent = p.resumen || '';
    if (modalDesc) {
      modalDesc.textContent = p.descripcion || '';
      modalDesc.classList.add('collapsed');
    }
    if (modalMas) {
      modalMas.textContent = 'Mostrar más';
      modalMas.onclick = function () {
        var desc = modalDesc;
        if (desc.classList.contains('collapsed')) {
          desc.classList.remove('collapsed');
          modalMas.textContent = 'Mostrar menos';
        } else {
          desc.classList.add('collapsed');
          modalMas.textContent = 'Mostrar más';
        }
      };
    }
    if (modalImgWrap) {
      modalImgWrap.innerHTML = '<img src="' + (p.imagen || '') + '" alt="' + (p.nombre || '') + '" onerror="this.src=\'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600\'">';
    }
    if (modalQty) modalQty.value = 1;
    if (modalAdd) {
      modalAdd.onclick = function () {
        addToCart(p.id, modalQty ? modalQty.value : 1);
        if (modalOverlay) modalOverlay.classList.remove('open');
      };
    }
    if (modalOverlay) {
      modalOverlay.classList.add('open');
      modalOverlay.setAttribute('aria-hidden', 'false');
    }
  }

  if (modalClose) modalClose.addEventListener('click', function () {
    if (modalOverlay) { modalOverlay.classList.remove('open'); modalOverlay.setAttribute('aria-hidden', 'true'); }
  });
  if (modalOverlay) modalOverlay.addEventListener('click', function (e) {
    if (e.target === modalOverlay) { modalOverlay.classList.remove('open'); modalOverlay.setAttribute('aria-hidden', 'true'); }
  });

  // Carrito drawer
  var cartBtn = document.getElementById('nav-cart-btn');
  var cartOverlay = document.getElementById('cart-overlay');
  var cartDrawer = document.getElementById('cart-drawer');
  var cartDrawerClose = document.getElementById('cart-drawer-close');
  var cartCheckout = document.getElementById('cart-drawer-checkout');

  function openCart() {
    updateCartUI();
    if (cartOverlay) cartOverlay.classList.add('open');
    if (cartDrawer) cartDrawer.classList.add('open');
  }
  function closeCart() {
    if (cartOverlay) cartOverlay.classList.remove('open');
    if (cartDrawer) cartDrawer.classList.remove('open');
  }

  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (cartDrawerClose) cartDrawerClose.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
  if (cartCheckout) cartCheckout.addEventListener('click', function () {
    closeCart();
    openCheckout();
  });

  // Checkout
  var checkoutOverlay = document.getElementById('checkout-overlay');
  var checkoutClose = document.getElementById('checkout-close');
  var checkoutSteps = document.getElementById('checkout-steps');
  var step1 = document.getElementById('checkout-step-1');
  var step2 = document.getElementById('checkout-step-2');
  var step3 = document.getElementById('checkout-step-3');
  var step4 = document.getElementById('checkout-step-4');
  var checkoutCartList = document.getElementById('checkout-cart-list');
  var checkoutCartTotal = document.getElementById('checkout-cart-total');
  var checkoutToShipping = document.getElementById('checkout-to-shipping');
  var shippingForm = document.getElementById('checkout-shipping-form');
  var checkoutPaymentSummary = document.getElementById('checkout-payment-summary');
  var checkoutToConfirm = document.getElementById('checkout-to-confirm');
  var checkoutConfirmEmail = document.getElementById('checkout-confirm-email');
  var checkoutConfirmId = document.getElementById('checkout-confirm-id');
  var checkoutConfirmClose = document.getElementById('checkout-confirm-close');

  var currentCheckoutStep = 1;
  var checkoutData = { email: '', orderId: '' };

  function setCheckoutStep(n) {
    currentCheckoutStep = n;
    [step1, step2, step3, step4].forEach(function (el, i) {
      if (el) { el.hidden = i + 1 !== n; }
    });
    if (checkoutSteps) {
      checkoutSteps.querySelectorAll('.checkout-step').forEach(function (s) {
        var step = parseInt(s.getAttribute('data-step'), 10);
        s.classList.remove('active', 'done');
        if (step === n) s.classList.add('active');
        else if (step < n) s.classList.add('done');
      });
    }
  }

  function renderCheckoutCart() {
    var cart = getCart();
    var total = 0;
    if (checkoutCartList) {
      checkoutCartList.innerHTML = '';
      cart.forEach(function (item) {
        var p = getProductById(item.id);
        if (!p) return;
        var sub = p.precio * item.qty;
        total += sub;
        var div = document.createElement('div');
        div.className = 'checkout-cart-item';
        div.innerHTML = '<span class="checkout-cart-item-name">' + (p.nombre || '') + ' <span class="checkout-cart-item-qty">x' + item.qty + '</span></span><span class="checkout-cart-item-precio">' + formatPrecio(sub) + '</span>';
        checkoutCartList.appendChild(div);
      });
    }
    if (checkoutCartTotal) checkoutCartTotal.textContent = formatPrecio(total);
  }

  function openCheckout() {
    var cart = getCart();
    if (!cart.length) return;
    renderCheckoutCart();
    setCheckoutStep(1);
    if (checkoutOverlay) {
      checkoutOverlay.classList.add('open');
      checkoutOverlay.setAttribute('aria-hidden', 'false');
    }
  }

  if (checkoutClose) checkoutClose.addEventListener('click', function () {
    if (checkoutOverlay) { checkoutOverlay.classList.remove('open'); checkoutOverlay.setAttribute('aria-hidden', 'true'); }
  });
  checkoutOverlay.addEventListener('click', function (e) {
    if (e.target === checkoutOverlay) { checkoutOverlay.classList.remove('open'); checkoutOverlay.setAttribute('aria-hidden', 'true'); }
  });

  if (checkoutToShipping) checkoutToShipping.addEventListener('click', function () {
    setCheckoutStep(2);
  });

  if (shippingForm) shippingForm.addEventListener('submit', function (e) {
    e.preventDefault();
    checkoutData.nombre = document.getElementById('co-nombre').value;
    checkoutData.email = document.getElementById('co-email').value;
    checkoutData.telefono = document.getElementById('co-telefono').value;
    checkoutData.direccion = document.getElementById('co-direccion').value;
    checkoutData.cp = document.getElementById('co-cp').value;
    checkoutData.ciudad = document.getElementById('co-ciudad').value;
    checkoutData.comentarios = document.getElementById('co-comentarios').value;
    setCheckoutStep(3);
    var cart = getCart();
    var total = 0;
    var lines = [];
    cart.forEach(function (item) {
      var p = getProductById(item.id);
      if (!p) return;
      var sub = p.precio * item.qty;
      total += sub;
      lines.push((p.nombre || '') + ' x' + item.qty + ': ' + formatPrecio(sub));
    });
    if (checkoutPaymentSummary) checkoutPaymentSummary.innerHTML = '<strong>Total: ' + formatPrecio(total) + '</strong><br>' + lines.join('<br>') + '<br><span class="checkout-iva-inline">Todos los precios incluyen IVA.</span>';
  });

  if (checkoutToConfirm) checkoutToConfirm.addEventListener('click', function () {
    var btn = checkoutToConfirm;
    var metodo = (document.querySelector('input[name="metodo-pago"]:checked') || {}).value;
    if (metodo === 'tarjeta') {
      var cart = getCart();
      var total = 0;
      var payloadItems = [];
      cart.forEach(function (item) {
        var p = getProductById(item.id);
        if (!p) return;
        var sub = p.precio * item.qty;
        total += sub;
        payloadItems.push({
          id: p.id,
          nombre: p.nombre,
          cantidad: p.cantidad,
          precioCents: Math.round(p.precio * 100),
          qty: item.qty,
          imagen: p.imagen
        });
      });
      var totalCents = Math.round(total * 100);
      if (totalCents < 50) return;
      var origin = window.location.origin;
      var successUrl = origin + '/order-success.html?session_id={CHECKOUT_SESSION_ID}';
      var cancelUrl = origin + '/order-cancel.html';
      btn.disabled = true;
      btn.textContent = 'Redirigiendo a pago seguro...';
      fetch('/.netlify/functions/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: payloadItems,
          totalCents: totalCents,
          email: checkoutData.email,
          nombre: checkoutData.nombre,
          direccion: checkoutData.direccion,
          cp: checkoutData.cp,
          ciudad: checkoutData.ciudad,
          telefono: checkoutData.telefono,
          comentarios: checkoutData.comentarios,
          successUrl: successUrl,
          cancelUrl: cancelUrl
        })
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data.url) {
            window.location.href = data.url;
            return;
          }
          throw new Error(data.error || 'Error al iniciar el pago');
        })
        .catch(function (err) {
          btn.disabled = false;
          btn.textContent = 'Pagar ahora';
          alert(err.message || 'No se pudo conectar con la pasarela de pago. Comprueba que el sitio está desplegado en Netlify y que STRIPE_SECRET_KEY está configurada.');
        });
      return;
    }
    if (metodo === 'transferencia' || metodo === 'paypal') {
      alert('De momento solo está disponible el pago con tarjeta. Selecciona "Tarjeta de crédito/débito" para continuar.');
      return;
    }
    checkoutData.orderId = 'CAP-' + Date.now();
    if (checkoutConfirmEmail) checkoutConfirmEmail.textContent = checkoutData.email || '';
    if (checkoutConfirmId) checkoutConfirmId.textContent = checkoutData.orderId;
    setCheckoutStep(4);
    saveCart([]);
    updateCartUI();
  });

  if (checkoutConfirmClose) checkoutConfirmClose.addEventListener('click', function () {
    if (checkoutOverlay) { checkoutOverlay.classList.remove('open'); checkoutOverlay.setAttribute('aria-hidden', 'true'); }
  });

  updateCartUI();

  // --- FIN TIENDA ---

  // Año en footer
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menú móvil
  var navToggle = document.getElementById('nav-toggle');
  var navMenu = document.getElementById('nav-menu');
  var navOverlay = document.getElementById('nav-overlay');

  function closeNavMenu() {
    if (navToggle) navToggle.classList.remove('active');
    if (navMenu) navMenu.classList.remove('active');
    if (navOverlay) {
      navOverlay.classList.remove('active');
      navOverlay.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
  }

  function openNavMenu() {
    if (navOverlay) {
      navOverlay.classList.add('active');
      navOverlay.setAttribute('aria-hidden', 'false');
    }
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpening = !navMenu.classList.contains('active');
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      if (isOpening) openNavMenu();
      else if (navOverlay) { navOverlay.classList.remove('active'); navOverlay.setAttribute('aria-hidden', 'true'); }
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    if (navOverlay) {
      navOverlay.addEventListener('click', closeNavMenu);
    }

    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNavMenu);
    });
  }

  // Header al hacer scroll
  var header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // Slider hero
  var slides = document.querySelectorAll('.hero-slide');
  var prevBtn = document.querySelector('.hero-prev');
  var nextBtn = document.querySelector('.hero-next');
  var currentSlide = 0;
  var totalSlides = slides.length;

  function goToSlide(index) {
    if (index >= totalSlides) currentSlide = 0;
    else if (index < 0) currentSlide = totalSlides - 1;
    else currentSlide = index;
    slides.forEach(function (s) { s.classList.remove('active'); });
    if (slides[currentSlide]) slides[currentSlide].classList.add('active');
  }

  if (prevBtn) prevBtn.addEventListener('click', function () { goToSlide(currentSlide - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { goToSlide(currentSlide + 1); });

  if (totalSlides > 1) {
    setInterval(function () { goToSlide(currentSlide + 1); }, 5000);
  }

  // Observador para animaciones al scroll
  var observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, observerOptions);

  document.querySelectorAll('[data-aos]').forEach(function (el) {
    observer.observe(el);
  });

  // Formulario de contacto
  var form = document.getElementById('contacto-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var originalText = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Enviando...';

      setTimeout(function () {
        btn.textContent = 'Mensaje enviado';
        btn.style.background = '#2d5a27';
        form.reset();
        setTimeout(function () {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.disabled = false;
        }, 3000);
      }, 800);
    });
  }

  // ----- Asistente / Agente (múltiples respuestas y temas) -----
  var agentPanel = document.getElementById('agent-panel');
  var agentToggle = document.getElementById('agent-toggle');
  var agentClose = document.getElementById('agent-close');
  var agentMessages = document.getElementById('agent-messages');
  var agentInput = document.getElementById('agent-input');
  var agentSend = document.getElementById('agent-send');
  var agentSuggestions = document.getElementById('agent-suggestions');

  function escaparHtml(s) {
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function elegirAlAzar(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  var AGENT_REGLAS = [
    {
      patrones: [/\bhola\b/, /\bhey\b/, /\bbuenas\b/, /\bhello\b/, /\bqué tal\b/, /\bque tal\b/],
      respuestas: [
        'Hola 👋 ¿En qué puedo ayudarte hoy? Puedes preguntarme por horarios, tratamientos, precios o reservar cita.',
        '¡Hola! Soy el asistente de Capistrano. ¿Tienes alguna duda sobre nuestros tratamientos o quieres reservar?',
        'Buenas, aquí estoy para ayudarte. ¿Necesitas información sobre horarios, ubicación o tratamientos?'
      ],
      sugerencias: [
        { q: '¿Cuál es el horario?', label: 'Horario' },
        { q: '¿Qué tratamientos tenéis?', label: 'Tratamientos' },
        { q: 'Quiero reservar cita', label: 'Reservar' }
      ]
    },
    {
      patrones: [/\bhorario\b/, /\bhoras\b/, /\babierto\b/, /\babrimos\b/, /\bcerramos\b/, /\bcuando (abren|abris|abre)\b/, /\bqué días\b/, /\bque dias\b/],
      respuestas: [
        'Estamos abiertos de lunes a viernes de 9:00 a 21:00. Para reservar puedes llamarnos al 690 155 560 o escribir por WhatsApp.',
        'Nuestro horario es de lunes a viernes, de 9:00 a 21:00. Te atendemos por teléfono y WhatsApp en ese mismo horario.',
        'Abrimos de lunes a viernes de 9:00 a 21:00. ¿Quieres que te indique cómo reservar cita?'
      ],
      sugerencias: [
        { q: 'Quiero reservar cita', label: 'Reservar' },
        { q: '¿Dónde estáis?', label: 'Ubicación' }
      ]
    },
    {
      patrones: [/\bdónde\b/, /\bdonde\b/, /\bubicacion\b/, /\bubicación\b/, /\bdireccion\b/, /\bdirección\b/, /\bdirigirme\b/, /\bllegar\b/, /\bvigo\b/, /\bzamora\b/, /\bdirigen\b/],
      respuestas: [
        'Estamos en Rúa de Zamora, 77 Bajo B, 36203 Vigo (Pontevedra). Puedes ver la ubicación exacta en Google Maps desde la sección Contacto de la web.',
        'Nos encontrarás en Rúa de Zamora, 77 Bajo B, en Vigo. Si necesitas indicaciones, escríbenos por WhatsApp al 690 155 560.',
        'El centro está en Rúa de Zamora, 77 Bajo B, 36203 Vigo. En la web tienes un enlace directo a Google Maps.'
      ],
      sugerencias: [
        { q: '¿Hay parking?', label: 'Parking' },
        { q: '¿Cuál es el horario?', label: 'Horario' }
      ]
    },
    {
      patrones: [/\bparking\b/, /\baparcar\b/, /\baparcamiento\b/, /\bestacionar\b/, /\bdonde aparco\b/, /\bdónde aparco\b/],
      respuestas: [
        'En la zona hay opciones de aparcamiento en la calle y zonas cercanas. Si vienes en transporte público, estamos bien comunicados en Vigo.',
        'Rúa de Zamora tiene zona de aparcamiento en la vía pública. Te recomendamos venir con un poco de margen la primera vez para localizar sitio.',
        'Puedes aparcar en la calle en la zona. Para más detalle sobre accesos puedes preguntarnos por WhatsApp al 690 155 560.'
      ],
      sugerencias: [
        { q: '¿Dónde estáis?', label: 'Ubicación' },
        { q: 'Quiero reservar cita', label: 'Reservar' }
      ]
    },
    {
      patrones: [/\breservar\b/, /\breserva\b/, /\bcita\b/, /\bcitas\b/, /\bpedir (hora|turno)\b/, /\bquiero (una )?cita\b/, /\bappointment\b/],
      respuestas: [
        'Para reservar cita puedes llamarnos al 690 155 560, escribir por WhatsApp o rellenar el formulario de la sección Contacto. Te contestamos lo antes posible.',
        'Puedes reservar por teléfono (690 155 560), WhatsApp o desde el formulario de contacto de la web. Indicamos disponibilidad y te confirmamos.',
        'Reservas por teléfono al 690 155 560, por WhatsApp o con el formulario de contacto. ¿Necesitas saber algo más antes de reservar?'
      ],
      sugerencias: [
        { q: '¿Cuál es el horario?', label: 'Horario' },
        { q: 'Es mi primera vez, ¿qué debo saber?', label: 'Primera visita' }
      ]
    },
    {
      patrones: [/\bcancelar\b/, /\bcambio de cita\b/, /\bcambiar cita\b/, /\banular\b/, /\bposponer\b/],
      respuestas: [
        'Para cancelar o cambiar una cita, llámanos al 690 155 560 o escríbenos por WhatsApp con la mayor antelación posible para poder reorganizar.',
        'Puedes cancelar o modificar tu cita por teléfono (690 155 560) o WhatsApp. Te agradecemos que nos avises con tiempo.',
        'Para anular o cambiar tu cita contáctanos por teléfono o WhatsApp al 690 155 560. Te ayudamos a buscar otra fecha.'
      ],
      sugerencias: [
        { q: 'Quiero reservar cita', label: 'Reservar' }
      ]
    },
    {
      patrones: [/\bprecio\b/, /\bprecios\b/, /\bcuanto cuesta\b/, /\bcuánto cuesta\b/, /\bcuanto vale\b/, /\bpresupuesto\b/, /\binformación de precios\b/, /\bcoste\b/],
      respuestas: [
        'Los precios dependen del tratamiento y de la zona. Te recomendamos llamarnos al 690 155 560 o escribir a centrocapistranoinfo@gmail.com para un presupuesto personalizado.',
        'Cada tratamiento tiene un precio distinto. Para recibir información ajustada a lo que buscas, contacta por teléfono (690 155 560) o WhatsApp y te lo detallamos.',
        'Te damos presupuesto sin compromiso. Escríbenos o llámanos al 690 155 560 indicando el tratamiento que te interesa y te respondemos con la información.'
      ],
      sugerencias: [
        { q: '¿Qué tratamientos tenéis?', label: 'Tratamientos' },
        { q: 'Quiero reservar cita', label: 'Reservar' }
      ]
    },
    {
      patrones: [/\btratamiento\b/, /\btratamientos\b/, /\bqué (hacéis|hacen|ofrecéis)\b/, /\bque (hacéis|hacen|ofrecéis)\b/, /\bservicios\b/],
      respuestas: [
        'Trabajamos mascarilla Hollywood, HIFU, tratamientos faciales (hydrafacial, radiofrecuencia, peelings), fisioterapia, láser y depilación láser, y tratamientos corporales (cavidad, criolipólisis, presoterapia). En la web tienes cada uno explicado; si quieres, dime uno y te cuento más.',
        'Tenemos tratamientos faciales (mascarilla Hollywood, HIFU, hydrafacial, etc.), corporales (cavidad, criolipólisis) y fisioterapia. También depilación láser. ¿Te interesa alguno en concreto?',
        'Ofrecemos mascarilla Hollywood, HIFU, tratamientos faciales y corporales, fisioterapia y depilación láser. Puedes ver los detalles en la sección Tratamientos de la web o preguntarme por uno concreto.'
      ],
      sugerencias: [
        { q: '¿Qué es la mascarilla Hollywood?', label: 'Hollywood' },
        { q: '¿Qué es el HIFU?', label: 'HIFU' },
        { q: '¿Cuánto cuesta?', label: 'Precios' }
      ]
    },
    {
      patrones: [/\bhollywood\b/, /\bmascarilla hollywood\b/],
      respuestas: [
        'La mascarilla Hollywood es un tratamiento facial que combina limpieza profunda, exfoliación y mascarilla personalizada. Ideal para un cutis radiante. La duración y el número de sesiones te lo indicamos en la primera valoración. ¿Quieres reservar o recibir precio?',
        'Es uno de nuestros tratamientos estrella: limpieza profunda, exfoliación y mascarilla a medida para una piel más luminosa. Para detalles y precios, llámanos al 690 155 560 o escríbenos por WhatsApp.'
      ],
      sugerencias: [
        { q: 'Quiero reservar cita', label: 'Reservar' },
        { q: '¿Cuánto cuesta?', label: 'Precios' }
      ]
    },
    {
      patrones: [/\bhifu\b/, /\bultrasonidos\b/, /\blifting sin cirugía\b/],
      respuestas: [
        'El HIFU son ultrasonidos focalizados de alta intensidad que estimulan el colágeno y tensan la piel en cara y cuerpo, sin cirugía. Te explicamos sesiones y resultados en una primera valoración. ¿Quieres que te indique cómo reservar?',
        'HIFU es lifting sin cirugía mediante ultrasonidos que reactivan el colágeno. Trabajamos cara y cuerpo. Para información personalizada y precios: 690 155 560 o WhatsApp.'
      ],
      sugerencias: [
        { q: 'Quiero reservar cita', label: 'Reservar' },
        { q: '¿Cuánto cuesta?', label: 'Precios' }
      ]
    },
    {
      patrones: [/\bfacial\b/, /\bfaciales\b/, /\bhydrafacial\b/, /\bradiofrecuencia\b/, /\bpeeling\b/, /\bantiage\b/, /\banti-edad\b/],
      respuestas: [
        'Tenemos varios tratamientos faciales: hydrafacial, radiofrecuencia, microdermoabrasión, peelings y protocolos antiage personalizados. Te recomendamos una valoración para indicarte el más adecuado. ¿Quieres reservar?',
        'Trabajamos hydrafacial, radiofrecuencia, peelings y tratamientos antiage. En la primera visita valoramos tu piel y te proponemos el mejor plan. Contacto: 690 155 560 o WhatsApp.'
      ],
      sugerencias: [
        { q: '¿Qué es la mascarilla Hollywood?', label: 'Hollywood' },
        { q: 'Quiero reservar cita', label: 'Reservar' }
      ]
    },
    {
      patrones: [/\bfisio\b/, /\bfisioterapia\b/, /\brecuperación\b/, /\blesion\b/, /\blesión\b/, /\bpunción seca\b/, /\belectroterapia\b/],
      respuestas: [
        'Ofrecemos fisioterapia y recuperación: terapia manual, punción seca, electroterapia y readaptación para lesiones y bienestar musculoesquelético. Para reservar o más información: 690 155 560 o WhatsApp.',
        'Tenemos fisioterapia con terapia manual, punción seca y electroterapia. Te podemos explicar el proceso en la primera visita. Contacto por teléfono o WhatsApp.'
      ],
      sugerencias: [
        { q: 'Quiero reservar cita', label: 'Reservar' },
        { q: '¿Cuál es el horario?', label: 'Horario' }
      ]
    },
    {
      patrones: [/\bláser\b/, /\blaser\b/, /\bdepilación\b/, /\bdepilacion\b/, /\bdepilar\b/, /\bmanchas\b/, /\bcicatrices\b/],
      respuestas: [
        'Trabajamos depilación láser definitiva, tratamiento de manchas, cicatrices y rejuvenecimiento cutáneo con láser. La cantidad de sesiones depende de cada caso. Para valoración y precios: 690 155 560 o WhatsApp.',
        'Ofrecemos depilación láser y tratamientos con láser para manchas y rejuvenecimiento. Te indicamos número de sesiones y precios en la primera consulta. ¿Quieres reservar?'
      ],
      sugerencias: [
        { q: 'Quiero reservar cita', label: 'Reservar' },
        { q: '¿Cuánto cuesta?', label: 'Precios' }
      ]
    },
    {
      patrones: [/\bcorporal\b/, /\bcorporales\b/, /\bcavidad\b/, /\bcriolipólisis\b/, /\bcriolipolisis\b/, /\bpresoterapia\b/, /\bcelulitis\b/, /\bgrasa localizada\b/],
      respuestas: [
        'Tenemos tratamientos corporales: cavidad, criolipólisis, presoterapia, masajes reductores y protocolos para celulitis y grasa localizada. Te asesoramos en la primera visita. Contacto: 690 155 560 o WhatsApp.',
        'Trabajamos cavidad, criolipólisis, presoterapia y masajes para mejorar celulitis y grasa localizada. Para información y reservas: 690 155 560 o formulario de contacto.'
      ],
      sugerencias: [
        { q: 'Quiero reservar cita', label: 'Reservar' },
        { q: '¿Cuánto cuesta?', label: 'Precios' }
      ]
    },
    {
      patrones: [/\bproducto\b/, /\bproductos\b/, /\bcomprar\b/, /\bventa\b/, /\bcrema\b/, /\bserum\b/, /\bcatálogo\b/, /\bcatalogo\b/],
      respuestas: [
        'En centro tenemos productos de cuidado facial, corporal y protección solar, los mismos que usamos en los tratamientos. Para disponibilidad y precios llama al 690 155 560, escribe por WhatsApp o usa el formulario de contacto.',
        'Vendemos productos de cuidado facial, corporal y protección solar. Puedes consultar disponibilidad por teléfono, WhatsApp o en la sección Contacto de la web.',
        'Trabajamos con productos profesionales de facial, corporal y solar. Pregunta por disponibilidad en el 690 155 560 o por WhatsApp.'
      ],
      sugerencias: [
        { q: 'Quiero reservar cita', label: 'Reservar' },
        { q: '¿Dónde estáis?', label: 'Ubicación' }
      ]
    },
    {
      patrones: [/\bprimera vez\b/, /\bprimera visita\b/, /\bqué debo saber\b/, /\bque debo saber\b/, /\bqué esperar\b/, /\bque esperar\b/, /\bcomo es\b/, /\bcómo es\b/, /\bvaloración\b/, /\bvaloracion\b/],
      respuestas: [
        'En la primera visita te recibimos, valoramos tu piel o tu caso y te explicamos el tratamiento más adecuado, duración y precios. No hace falta preparación especial. Puedes reservar por teléfono (690 155 560), WhatsApp o formulario de contacto.',
        'La primera vez hacemos una valoración personalizada y te contamos pasos, sesiones y precios. Ven sin compromiso. Para reservar: 690 155 560 o WhatsApp.',
        'En la primera cita te asesoramos y te indicamos el mejor tratamiento para ti. Si tienes dudas antes de venir, escríbenos por WhatsApp o llámanos al 690 155 560.'
      ],
      sugerencias: [
        { q: 'Quiero reservar cita', label: 'Reservar' },
        { q: '¿Cuál es el horario?', label: 'Horario' },
        { q: '¿Dónde estáis?', label: 'Ubicación' }
      ]
    },
    {
      patrones: [/\bpreparar\b/, /\bpreparación\b/, /\bpreparacion\b/, /\bantes del tratamiento\b/, /\bqué llevar\b/, /\bque llevar\b/, /\bcontraindicacion\b/, /\bcontraindicación\b/],
      respuestas: [
        'Depende del tratamiento. En general no hace falta una preparación especial; te lo indicamos al reservar. Si tomas medicación o tienes alguna condición de piel, coméntalo en la primera visita.',
        'Te daremos las indicaciones al confirmar la cita (por ejemplo para depilación láser o tratamientos con sol). Para dudas concretas, escríbenos por WhatsApp al 690 155 560.',
        'Cada tratamiento tiene sus recomendaciones. Al reservar te diremos si hay que evitar sol, cremas o algo concreto. ¿Quieres que te indique cómo reservar?'
      ],
      sugerencias: [
        { q: 'Es mi primera vez, ¿qué debo saber?', label: 'Primera visita' },
        { q: 'Quiero reservar cita', label: 'Reservar' }
      ]
    },
    {
      patrones: [/\bduración\b/, /\bduracion\b/, /\bcuánto dura\b/, /\bcuanto dura\b/, /\bcuántas sesiones\b/, /\bcuantas sesiones\b/, /\bsesiones\b/],
      respuestas: [
        'La duración y el número de sesiones dependen del tratamiento y de cada persona. En la valoración te lo indicamos de forma personalizada. ¿Quieres reservar una primera cita?',
        'Cada tratamiento tiene una duración y un número de sesiones recomendado. Te lo explicamos en la primera visita. Contacto: 690 155 560 o WhatsApp.',
        'Te damos esa información en la valoración inicial. Puedes reservar por teléfono, WhatsApp o el formulario de contacto.'
      ],
      sugerencias: [
        { q: 'Quiero reservar cita', label: 'Reservar' },
        { q: '¿Qué tratamientos tenéis?', label: 'Tratamientos' }
      ]
    },
    {
      patrones: [/\bpago\b/, /\bpagar\b/, /\bformas de pago\b/, /\btarjeta\b/, /\btransferencia\b/, /\befectivo\b/],
      respuestas: [
        'Aceptamos varias formas de pago. Te indicamos los detalles al reservar o en la primera visita. Para más información: 690 155 560 o WhatsApp.',
        'Puedes pagar con las opciones que tenemos en centro; te las explicamos cuando vengas o al confirmar la cita. ¿Necesitas algo más?'
      ],
      sugerencias: [
        { q: 'Quiero reservar cita', label: 'Reservar' },
        { q: '¿Cuánto cuesta?', label: 'Precios' }
      ]
    },
    {
      patrones: [/\bresultado\b/, /\bresultados\b/, /\bcuándo se nota\b/, /\bcuando se nota\b/, /\bseguimiento\b/],
      respuestas: [
        'Los resultados varían según el tratamiento y la persona. En la valoración te explicamos qué puedes esperar y en qué plazos. ¿Quieres reservar una primera cita?',
        'Te indicamos tiempos y resultados esperados en la primera visita. Para reservar o más información: 690 155 560 o WhatsApp.'
      ],
      sugerencias: [
        { q: 'Quiero reservar cita', label: 'Reservar' },
        { q: '¿Qué tratamientos tenéis?', label: 'Tratamientos' }
      ]
    },
    {
      patrones: [/\bemail\b/, /\bcorreo\b/, /\be-mail\b/, /\bcontacto\b/, /\bcontactar\b/, /\bllamar\b/, /\bteléfono\b/, /\btelefono\b/, /\bwhatsapp\b/],
      respuestas: [
        'Puedes contactarnos por teléfono (690 155 560), WhatsApp (mismo número), email (centrocapistranoinfo@gmail.com) o el formulario de la web. Horario de atención: lunes a viernes de 9:00 a 21:00.',
        'Nos encuentras por teléfono y WhatsApp al 690 155 560, por email en centrocapistranoinfo@gmail.com o con el formulario de contacto. Estamos de lunes a viernes de 9:00 a 21:00.',
        'Contáctanos por teléfono/WhatsApp (690 155 560), por email (centrocapistranoinfo@gmail.com) o rellenando el formulario en la sección Contacto. Te respondemos lo antes posible.'
      ],
      sugerencias: [
        { q: 'Quiero reservar cita', label: 'Reservar' },
        { q: '¿Dónde estáis?', label: 'Ubicación' }
      ]
    },
    {
      patrones: [/\bgracias\b/, /\bgenial\b/, /\bperfecto\b/, /\bvale\b/, /\bok\b/, /\bde acuerdo\b/, /\bentendido\b/],
      respuestas: [
        'De nada. Si necesitas algo más, aquí estoy. ¡Hasta pronto!',
        'Perfecto. Cualquier otra duda, pregúntame o escríbenos al 690 155 560. ¡Hasta pronto!',
        '¡Genial! Para reservar o más información: 690 155 560 o WhatsApp. ¡Hasta luego!'
      ],
      sugerencias: []
    },
    {
      patrones: [/\badiós\b/, /\badios\b/, /\bhasta luego\b/, /\bbye\b/, /\bchao\b/],
      respuestas: [
        'Hasta pronto. Para reservar o consultas: 690 155 560 o WhatsApp. ¡Te esperamos!',
        '¡Hasta luego! Cualquier cosa, ya sabes: 690 155 560 o la sección Contacto. ¡Cuídate!'
      ],
      sugerencias: []
    }
  ];

  var RESPUESTAS_DEFAULT = [
    'Puedo ayudarte con horarios (lun–vie 9:00–21:00), ubicación (Rúa de Zamora 77, Vigo), tratamientos, precios y reservas. ¿Sobre qué quieres información?',
    'Sobre horarios, ubicación, tratamientos o reservas puedo orientarte. Escribe algo como "horario", "reservar cita" o "qué tratamientos tenéis" y te respondo. También puedes llamar al 690 155 560 o escribir por WhatsApp.',
    'No he entendido bien. ¿Quieres saber el horario, la ubicación, reservar cita o información sobre algún tratamiento? Dímelo y te ayudo.',
    'Puedes preguntarme por: horario, ubicación, reservas, precios, tratamientos (Hollywood, HIFU, facial, fisio, láser, corporal), primera visita o productos. O contactar directamente al 690 155 560 / WhatsApp.'
  ];

  function obtenerRespuestaAgente(texto) {
    var t = (texto || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (!t) return { mensaje: 'Escribe tu pregunta o elige una opción de abajo.', sugerencias: [] };

    for (var i = 0; i < AGENT_REGLAS.length; i++) {
      var regla = AGENT_REGLAS[i];
      for (var j = 0; j < regla.patrones.length; j++) {
        if (regla.patrones[j].test(t)) {
          return {
            mensaje: elegirAlAzar(regla.respuestas),
            sugerencias: regla.sugerencias || []
          };
        }
      }
    }

    return {
      mensaje: elegirAlAzar(RESPUESTAS_DEFAULT),
      sugerencias: [
        { q: '¿Cuál es el horario?', label: 'Horario' },
        { q: '¿Qué tratamientos tenéis?', label: 'Tratamientos' },
        { q: 'Quiero reservar cita', label: 'Reservar' }
      ]
    };
  }

  function abrirPanel() {
    if (agentPanel) agentPanel.classList.add('open');
  }

  function cerrarPanel() {
    if (agentPanel) agentPanel.classList.remove('open');
  }

  function añadirMensajeUsuario(texto) {
    if (!agentMessages || !texto.trim()) return;
    var div = document.createElement('div');
    div.className = 'agent-msg agent-user';
    div.innerHTML = '<p>' + escaparHtml(texto.trim()) + '</p>';
    agentMessages.appendChild(div);
    agentMessages.scrollTop = agentMessages.scrollHeight;
  }

  function añadirMensajeBot(texto, sugerencias) {
    if (!agentMessages) return;
    var div = document.createElement('div');
    div.className = 'agent-msg agent-bot';
    div.innerHTML = '<p>' + escaparHtml(texto) + '</p>';
    agentMessages.appendChild(div);
    agentMessages.scrollTop = agentMessages.scrollHeight;

    if (agentSuggestions && sugerencias && sugerencias.length > 0) {
      agentSuggestions.innerHTML = '';
      sugerencias.forEach(function (s) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'agent-quick-btn';
        btn.setAttribute('data-question', s.q);
        btn.textContent = s.label;
        btn.addEventListener('click', function () {
          var q = this.getAttribute('data-question');
          if (q) {
            agentSuggestions.innerHTML = '';
            añadirMensajeUsuario(q);
            setTimeout(function () {
              var r = obtenerRespuestaAgente(q);
              añadirMensajeBot(r.mensaje, r.sugerencias);
            }, 400);
          }
        });
        agentSuggestions.appendChild(btn);
      });
    } else if (agentSuggestions) {
      agentSuggestions.innerHTML = '';
    }
  }

  if (agentToggle) agentToggle.addEventListener('click', abrirPanel);
  if (agentClose) agentClose.addEventListener('click', cerrarPanel);

  function enviarMensaje() {
    var texto = agentInput ? agentInput.value.trim() : '';
    if (!texto) return;
    añadirMensajeUsuario(texto);
    if (agentInput) agentInput.value = '';
    setTimeout(function () {
      var r = obtenerRespuestaAgente(texto);
      añadirMensajeBot(r.mensaje, r.sugerencias);
    }, 400);
  }

  if (agentSend) agentSend.addEventListener('click', enviarMensaje);
  if (agentInput) agentInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') enviarMensaje();
  });

  document.querySelectorAll('.agent-quick-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var q = this.getAttribute('data-question');
      if (q) {
        if (agentSuggestions) agentSuggestions.innerHTML = '';
        añadirMensajeUsuario(q);
        setTimeout(function () {
          var r = obtenerRespuestaAgente(q);
          añadirMensajeBot(r.mensaje, r.sugerencias);
        }, 400);
      }
    });
  });
});
