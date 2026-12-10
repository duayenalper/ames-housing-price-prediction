(() => {
  const layerControl = document.querySelector('.layer-toggle');
  const dataLayer = document.querySelector('.data-layer');
  layerControl.hidden = false;
  layerControl.addEventListener('click', () => {
    const hidden = dataLayer.toggleAttribute('hidden');
    document.querySelector('.layer-description').hidden = hidden;
    layerControl.setAttribute('aria-pressed', String(!hidden));
    layerControl.querySelector('span').textContent = hidden ? '＋' : '−';
  });
  // Open the technical disclosure when a legacy deep link targets a chapter.
  function revealChapter() {
    const id = location.hash.slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    const parent = target.closest('details');
    if (parent && target !== parent) {
      parent.open = true;
      requestAnimationFrame(() => target.scrollIntoView());
    }
  }
  revealChapter();
  window.addEventListener('hashchange', revealChapter);
})();
