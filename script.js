
document.addEventListener('DOMContentLoaded', () => {
  const cartKey = 'urbaneCart';

  let cart = [];

  try {
    cart = JSON.parse(localStorage.getItem(cartKey)) || [];
  } catch {
    cart = [];
  }

  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  const cartItems = document.getElementById('cart-items');
  const cartCount = document.getElementById('cart-count');
  const cartTotal = document.getElementById('cart-total');

  function saveCart() {
    localStorage.setItem(cartKey, JSON.stringify(cart));
  }

  function formatPrice(price) {
    return Number(price).toFixed(2).replace('.', ',') + ' €';
  }

  function updateCart() {
    if (!cartItems) return;

    cart = cart.filter(item =>
      item && item.name && Number(item.price) >= 0 &&
      Number(item.quantity) > 0
    );

    saveCart();

    const count = cart.reduce((sum, item) =>
      sum + Number(item.quantity), 0
    );

    const total = cart.reduce((sum, item) =>
      sum + Number(item.price) * Number(item.quantity), 0
    );

    if (cartCount) cartCount.textContent = count;
    if (cartTotal) cartTotal.textContent = formatPrice(total);

    if (cart.length === 0) {
      cartItems.innerHTML = '<p class="empty-cart">TU BOLSA ESTÁ VACÍA</p>';
      return;
    }

    cartItems.innerHTML = '';

    cart.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'cart-item';

      const info = document.createElement('div');
      info.className = 'cart-item-info';

      const name = document.createElement('strong');
      name.textContent = item.name;

      const price = document.createElement('p');
      price.textContent = formatPrice(item.price);

      if (item.size) {
        const size = document.createElement('p');
        size.textContent = 'Talla: ' + item.size;
        info.appendChild(size);
      }

      const controls = document.createElement('div');
      controls.className = 'cart-item-controls';

      const minus = document.createElement('button');
      minus.type = 'button';
      minus.textContent = '−';
      minus.setAttribute('aria-label', 'Quitar una unidad');

      const quantity = document.createElement('span');
      quantity.textContent = item.quantity;

      const plus = document.createElement('button');
      plus.type = 'button';
      plus.textContent = '+';
      plus.setAttribute('aria-label', 'Añadir una unidad');

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Eliminar';
      remove.className = 'cart-remove';

      minus.addEventListener('click', () => {
        item.quantity--;
        if (item.quantity <= 0) cart.splice(index, 1);
        updateCart();
      });

      plus.addEventListener('click', () => {
        item.quantity++;
        updateCart();
      });

      remove.addEventListener('click', () => {
        cart.splice(index, 1);
        updateCart();
      });

      controls.append(minus, quantity, plus, remove);
      info.append(name, price, controls);
      row.appendChild(info);
      cartItems.appendChild(row);
    });
  }

  function openCart() {
    if (!drawer || !overlay) return;
    drawer.classList.add('open');
    overlay.classList.add('open');
  }

  function closeCart() {
    if (!drawer || !overlay) return;
    drawer.classList.remove('open');
    overlay.classList.remove('open');
  }

  document.getElementById('open-cart')?.addEventListener('click', openCart);
  document.getElementById('close-cart')?.addEventListener('click', closeCart);
  document.getElementById('continue-shopping')?.addEventListener('click', closeCart);
  overlay?.addEventListener('click', closeCart);

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeCart();
  });

  document.querySelectorAll('.product-card').forEach(card => {
    const addButton = card.querySelector('.add-button');
    const image = card.querySelector('.product-image img');

    if (!addButton || !image) return;

    const name = addButton.dataset.name;
    const price = Number(addButton.dataset.price);

    if (!name || !Number.isFinite(price)) return;

    if (!card.querySelector('.view-product-button')) {
      const link = document.createElement('a');

      const parameters = new URLSearchParams({
        nombre: name,
        precio: String(price),
        imagen: image.src,
        descripcion: 'Una prenda URBANE diseñada para aportar comodidad y estilo urbano.'
      });

      link.href = 'producto.html?' + parameters.toString();
      link.textContent = 'VER PRODUCTO';
      link.className = 'view-product-button';

      card.querySelector('.product-info').insertBefore(link, addButton);
    }

    addButton.addEventListener('click', () => {
      const existing = cart.find(item =>
        item.name === name && !item.size
      );

      if (existing) {
        existing.quantity++;
      } else {
        cart.push({
          name,
          price,
          quantity: 1,
          image: image.src
        });
      }

      updateCart();
      openCart();
    });
  });

  updateCart();

  if (new URLSearchParams(window.location.search).get('abrirBolsa') === 'true') {
    openCart();
    window.history.replaceState({}, '', window.location.pathname);
  }
});
