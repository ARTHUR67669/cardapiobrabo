document.addEventListener('DOMContentLoaded', () => {
  let qty = 1;
  const qtyEl = document.getElementById('qty-value');
  const labelEl = document.getElementById('add-order-label');
  const minusBtn = document.getElementById('qty-minus');
  const plusBtn = document.getElementById('qty-plus');

  function update() {
    if (qtyEl) qtyEl.textContent = String(qty);
    if (labelEl) {
      labelEl.textContent = qty > 1 ? `Adicionar (${qty}) ao pedido` : 'Adicionar ao pedido';
    }
  }

  if (minusBtn) {
    minusBtn.addEventListener('click', () => {
      if (qty > 1) {
        qty -= 1;
        update();
      }
    });
  }

  if (plusBtn) {
    plusBtn.addEventListener('click', () => {
      qty += 1;
      update();
    });
  }

  update();
});
