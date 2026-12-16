document.addEventListener('DOMContentLoaded', () => {
  const cards = Array.from(document.querySelectorAll('.restaurant-card'));
  const searchInput = document.getElementById('search-input');
  const resultsCount = document.getElementById('results-count');
  const emptyState = document.getElementById('empty-state');
  const restaurantList = document.getElementById('restaurant-list');
  const quickChips = document.querySelectorAll('.quick-chip');
  const dietChecks = document.querySelectorAll('.sheet-diet');
  const cuisineChecks = document.querySelectorAll('.sheet-cuisine');
  const distanceRadios = document.querySelectorAll('.sheet-distance');
  const filterSheet = document.getElementById('filter-sheet');
  const openSheetBtn = document.getElementById('open-filter-sheet');
  const closeSheetBtn = document.getElementById('close-filter-sheet');
  const applySheetBtn = document.getElementById('sheet-apply-btn');
  const clearSheetBtn = document.getElementById('sheet-clear-btn');
  const emptyClearBtn = document.getElementById('empty-clear-btn');
  const fabBadge = document.getElementById('fab-filter-badge');
  const qrModal = document.getElementById('qr-modal');
  const openQrBtn = document.getElementById('open-qr-btn');
  const closeQrBtn = document.getElementById('close-qr-btn');

  let lastTrigger = null;

  function normalizeText(value) {
    return (value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function syncQuickChips() {
    const selectedDiets = Array.from(dietChecks)
      .filter((checkbox) => checkbox.checked)
      .map((checkbox) => checkbox.value);

    quickChips.forEach((chip) => {
      const isSelected = selectedDiets.includes(chip.dataset.quickDiet);
      chip.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      chip.classList.toggle('is-active', isSelected);
    });
  }

  function applyFilters() {
    const query = normalizeText(searchInput.value);
    const selectedDiets = Array.from(dietChecks)
      .filter((checkbox) => checkbox.checked)
      .map((checkbox) => checkbox.value);
    const selectedCuisines = Array.from(cuisineChecks)
      .filter((checkbox) => checkbox.checked)
      .map((checkbox) => checkbox.value);
    const maxDistance = document.querySelector('.sheet-distance:checked')?.value || 'all';

    let visibleCount = 0;

    cards.forEach((card) => {
      const diets = (card.dataset.diet || '').split(' ').filter(Boolean);
      const cuisine = card.dataset.cuisine || '';
      const distance = Number(card.dataset.distance || 9999);
      const text = normalizeText(card.textContent);

      const matchesQuery = !query || text.includes(query);
      const matchesDiet = selectedDiets.every((diet) => diets.includes(diet));
      const matchesCuisine = selectedCuisines.length === 0 || selectedCuisines.includes(cuisine);
      const matchesDistance = maxDistance === 'all' || distance <= Number(maxDistance);

      const isVisible = matchesQuery && matchesDiet && matchesCuisine && matchesDistance;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    resultsCount.textContent =
      visibleCount === 1 ? '1 local encontrado' : `${visibleCount} locais encontrados`;
    emptyState.hidden = visibleCount > 0;
    restaurantList.hidden = visibleCount === 0;

    const activeCount =
      selectedDiets.length + selectedCuisines.length + (maxDistance !== 'all' ? 1 : 0);
    fabBadge.textContent = String(activeCount);
    fabBadge.hidden = activeCount === 0;

    syncQuickChips();
  }

  function clearAllFilters() {
    searchInput.value = '';
    dietChecks.forEach((checkbox) => {
      checkbox.checked = false;
    });
    cuisineChecks.forEach((checkbox) => {
      checkbox.checked = false;
    });
    distanceRadios.forEach((radio) => {
      radio.checked = radio.value === 'all';
    });
    applyFilters();
  }

  function openModal(modal, triggerEl, focusEl) {
    lastTrigger = triggerEl;
    modal.hidden = false;
    if (focusEl) focusEl.focus();
  }

  function closeModal(modal) {
    modal.hidden = true;
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  quickChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const targetCheckbox = Array.from(dietChecks).find(
        (checkbox) => checkbox.value === chip.dataset.quickDiet
      );
      if (targetCheckbox) {
        targetCheckbox.checked = !targetCheckbox.checked;
        applyFilters();
      }
    });
  });

  openSheetBtn.addEventListener('click', () => {
    openModal(filterSheet, openSheetBtn, closeSheetBtn);
  });

  closeSheetBtn.addEventListener('click', () => {
    closeModal(filterSheet);
  });

  applySheetBtn.addEventListener('click', () => {
    applyFilters();
    closeModal(filterSheet);
  });

  clearSheetBtn.addEventListener('click', clearAllFilters);
  emptyClearBtn.addEventListener('click', clearAllFilters);
  searchInput.addEventListener('input', applyFilters);

  openQrBtn.addEventListener('click', () => {
    openModal(qrModal, openQrBtn, closeQrBtn);
  });

  closeQrBtn.addEventListener('click', () => {
    closeModal(qrModal);
  });

  [filterSheet, qrModal].forEach((modal) => {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModal(modal);
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!qrModal.hidden) closeModal(qrModal);
    if (!filterSheet.hidden) closeModal(filterSheet);
  });
});