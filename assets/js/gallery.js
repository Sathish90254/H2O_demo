(() => {
  "use strict";
  const { gallery } = window.H2O_DATA;
  const grid = document.getElementById("galleryGrid");
  const filters = document.getElementById("galleryFilters");
  const lightbox = document.getElementById("galleryLightbox");
  const categories = ["All", ...new Set(gallery.map((item) => item.category))];
  let active = "All";

  function renderFilters() {
    filters.innerHTML = categories.map((category) => `<button class="filter-chip ${category === active ? "active" : ""}" type="button" data-category="${category}">${category === "All" ? "All Work" : category}</button>`).join("");
    filters.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => { active = button.dataset.category; renderFilters(); render(); }));
  }

  function render() {
    const items = gallery.filter((item) => active === "All" || item.category === active);
    grid.innerHTML = items.map((item, index) => `
      <button class="gallery-item reveal" type="button" data-gallery-index="${gallery.indexOf(item)}">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <span><small>${item.category}</small><strong>${item.title}</strong></span>
      </button>`).join("");
    grid.querySelectorAll("[data-gallery-index]").forEach((button) => button.addEventListener("click", () => openItem(Number(button.dataset.galleryIndex))));
    window.H2O.setupReveals(grid);
  }

  function openItem(index) {
    const item = gallery[index];
    lightbox.querySelector("img").src = item.image;
    lightbox.querySelector("img").alt = item.title;
    lightbox.querySelector("[data-lightbox-category]").textContent = item.category;
    lightbox.querySelector("[data-lightbox-title]").textContent = item.title;
    lightbox.querySelector("[data-lightbox-caption]").textContent = item.caption;
    window.H2O.openModal(lightbox);
  }

  renderFilters();
  render();
})();
