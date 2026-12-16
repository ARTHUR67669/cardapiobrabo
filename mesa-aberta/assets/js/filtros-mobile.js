document.addEventListener('DOMContentLoaded', () => {
  const sheetInputs = document.querySelectorAll('#filter-sheet input');
  const applyCounter = document.getElementById('sheet-apply-count');

  function updateSheetState() {
    let activeCount = 0;

    sheetInputs.forEach((input) => {
      const pill = input.closest('.filter-pill');
      const isSelected =
        input.type === 'radio' ? input.checked && input.value !== 'all' : input.checked;

      if (pill) {
        pill.classList.toggle('is-active', input.checked && !(input.type === 'radio' && input.value === 'all'));
      }
      if (isSelected) activeCount += 1;
    });

    if (applyCounter) {
      applyCounter.textContent = activeCount > 0 ? `Aplicar filtros (${activeCount})` : 'Aplicar filtros';
    }
  }

  sheetInputs.forEach((input) => {
    input.addEventListener('change', updateSheetState);
  });

  updateSheetState();
});
