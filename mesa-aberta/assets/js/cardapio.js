document.addEventListener('DOMContentLoaded', () => {
  const tabs = Array.from(document.querySelectorAll('.menu-tab'));
  const panels = document.querySelectorAll('.menu-panel');
  const dietChips = document.querySelectorAll('.diet-chip');
  const dishCards = document.querySelectorAll('.dish-card');
  let activeDiet = 'all';

  function activateTab(selectedTab) {
    const targetId = selectedTab.getAttribute('aria-controls');
    tabs.forEach((tab) => {
      const isSelected = tab === selectedTab;
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      tab.tabIndex = isSelected ? 0 : -1;
      tab.classList.toggle('is-active', isSelected);
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== targetId;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));

    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      const nextIndex = (index + direction + tabs.length) % tabs.length;
      tabs[nextIndex].focus();
      activateTab(tabs[nextIndex]);
    });
  });

  dietChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeDiet = chip.dataset.diet || 'all';
      dietChips.forEach((item) => {
        const isSelected = item === chip;
        item.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        item.classList.toggle('is-active', isSelected);
      });
      dishCards.forEach((card) => {
        const tags = (card.dataset.dietTags || '').split(' ').filter(Boolean);
        card.hidden = activeDiet !== 'all' && !tags.includes(activeDiet);
      });
    });
  });
});
