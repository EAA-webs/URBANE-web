
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);

  const name = params.get('nombre') || 'Producto URBANE';
  const price = Number(params.get('precio')) || 0;
  const image = params.get('imagen') || '';
  const description = params.get('descripcion') ||
    'Una prenda URBANE diseñada para aportar comodidad y estilo urbano.';

  const nameElement = document.getElementById('detail-name');
  const priceElement = document.getElementById('detail-price');
  const imageElement = document.getElementById('detail-image');
  const descriptionElement = document.getElementById('detail-description');
  const sizeElement = document.getElementById('detail-size');
  const addButton = document.getElementById('detail-add');
  const message = document.getElementById('detail-message');

  nameElement.textContent = name.toUpperCase();
  priceElement.textContent = price.toFixed(2).replace('.', ',') + ' €';
  descriptionElement.textContent = description;

  if (image) {
    imageElement.src = image;
    imageElement.alt = name;
  }

  addButton.addEventListener('click', () => {
    const size = sizeElement.value;

    if (!size) {
      message.textContent = 'Por favor, selecciona una talla.';
      return;
    }

    let cart = [];

    try {
      cart = JSON.parse(localStorage.getItem('urbaneCart')) || [];
    } catch {
      cart = [];
    }

    const existing = cart.find(item =>
      item.name === name && item.size === size
    );

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({
        name,
        price,
        size,
        quantity: 1,
        image
      });
    }

    localStorage.setItem('urbaneCart', JSON.stringify(cart));

    message.textContent = '¡Prenda añadida correctamente!';

    setTimeout(() => {
      window.location.href = 'index.html?abrirBolsa=true';
    }, 700);
  });
});
