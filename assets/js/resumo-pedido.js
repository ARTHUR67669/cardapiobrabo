document.addEventListener('DOMContentLoaded', () => {
  const formatBRL = (value) => 'R$ ' + value.toFixed(2).replace('.', ',');
  const itemsCountEl = document.getElementById('items-count');
  const subtotalEl = document.getElementById('summary-subtotal');
  const feeEl = document.getElementById('summary-fee');
  const totalEl = document.getElementById('summary-total');
  const confirmBtn = document.getElementById('confirm-order-btn');
  const confirmedBanner = document.getElementById('order-confirmed');

  function recalc() {
    let totalQty = 0;
    let subtotal = 0;

    document.querySelectorAll('.order-item').forEach((item) => {
      if (item.hidden) return;
      const unit = Number(item.dataset.unitPrice || 0);
      const qty = Number(item.dataset.qty || 1);
      const lineTotal = unit * qty;
      totalQty += qty;
      subtotal += lineTotal;

      const qtyNode = item.querySelector('.item-qty');
      const subtotalNode = item.querySelector('.item-subtotal');
      if (qtyNode) qtyNode.textContent = String(qty);
      if (subtotalNode) subtotalNode.textContent = formatBRL(lineTotal);
    });

    const fee = subtotal * 0.10;
    const total = subtotal + fee;

    if (itemsCountEl) {
      itemsCountEl.textContent = totalQty === 1 ? '1 item' : `${totalQty} itens`;
    }
    if (subtotalEl) subtotalEl.textContent = formatBRL(subtotal);
    if (feeEl) feeEl.textContent = formatBRL(fee);
    if (totalEl) totalEl.textContent = formatBRL(total);
  }

  document.querySelectorAll('.order-item').forEach((item) => {
    const minusBtn = item.querySelector('.item-minus');
    const plusBtn = item.querySelector('.item-plus');
    const removeBtn = item.querySelector('.item-remove');

    if (minusBtn) {
      minusBtn.addEventListener('click', () => {
        const qty = Number(item.dataset.qty || 1);
        if (qty > 1) {
          item.dataset.qty = String(qty - 1);
          recalc();
        }
      });
    }

    if (plusBtn) {
      plusBtn.addEventListener('click', () => {
        const qty = Number(item.dataset.qty || 1);
        item.dataset.qty = String(qty + 1);
        recalc();
      });
    }

    if (removeBtn) {
      removeBtn.addEventListener('click', () => {
        item.hidden = true;
        recalc();
      });
    }
  });

  if (confirmBtn && confirmedBanner) {
    confirmBtn.addEventListener('click', () => {
      confirmedBanner.hidden = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
