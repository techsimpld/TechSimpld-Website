/*
  TechSimpld - Guides Archive Filter, Search & Grid/List Toggle (js/posts-filter.js)
*/

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('postsGrid');
  const searchInput = document.getElementById('postsSearch');
  const topicBtns = Array.from(document.querySelectorAll('.rack-filter-btn[data-topic]'));
  const viewGridBtn = document.getElementById('viewGridBtn');
  const viewListBtn = document.getElementById('viewListBtn');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('.rack-post-card'));
  let activeTopic = 'all';

  function applyFilters() {
    const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    cards.forEach(card => {
      const topicMatch = activeTopic === 'all' || card.dataset.topic === activeTopic;
      const textMatch = !q || card.textContent.toLowerCase().includes(q);
      card.hidden = !(topicMatch && textMatch);
    });
  }

  topicBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeTopic = btn.dataset.topic || 'all';
      topicBtns.forEach(b => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      applyFilters();
    });
  });

  if (searchInput) {
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get('q');
    if (initialQ) searchInput.value = initialQ;
    searchInput.addEventListener('input', applyFilters);
  }

  function setView(isList) {
    grid.classList.toggle('is-list', isList);
    if (viewGridBtn) {
      viewGridBtn.classList.toggle('active', !isList);
      viewGridBtn.setAttribute('aria-pressed', !isList ? 'true' : 'false');
    }
    if (viewListBtn) {
      viewListBtn.classList.toggle('active', isList);
      viewListBtn.setAttribute('aria-pressed', isList ? 'true' : 'false');
    }
  }

  if (viewGridBtn) viewGridBtn.addEventListener('click', () => setView(false));
  if (viewListBtn) viewListBtn.addEventListener('click', () => setView(true));

  applyFilters();
});
