(() => {
  "use strict";
  const { services } = window.H2O_DATA;
  const grid = document.getElementById("servicesGrid");
  const filters = document.getElementById("serviceFilters");
  const search = document.getElementById("serviceSearch");
  const modal = document.getElementById("serviceModal");
  const categories = ["All", ...new Set(services.map((service) => service.category))];
  let activeCategory = "All";
  let query = "";

  function renderFilters() {
    filters.innerHTML = categories.map((category) => `<button type="button" class="filter-chip ${category === activeCategory ? "active" : ""}" data-category="${category}">${category === "All" ? "All Services" : category}</button>`).join("");
    filters.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderFilters();
      renderServices();
    }));
  }

  function renderServices() {
    const term = query.trim().toLowerCase();
    const filtered = services.filter((service) => {
      const categoryMatch = activeCategory === "All" || service.category === activeCategory;
      const searchMatch = !term || `${service.title} ${service.summary} ${service.description} ${service.features.join(" ")}`.toLowerCase().includes(term);
      return categoryMatch && searchMatch;
    });

    grid.innerHTML = filtered.length ? filtered.map((service) => `
      <article class="service-card service-card-full reveal" id="${service.id}">
        <div class="card-media"><img src="${service.image}" alt="${service.title}" loading="lazy"></div>
        <div class="card-body">
          <span class="eyebrow">${service.category}</span>
          <h2>${service.title}</h2>
          <p>${service.summary}</p>
          <div class="card-actions">
            <button class="btn btn-outline btn-sm" type="button" data-learn="${service.id}">Learn More</button>
            <a class="btn btn-primary btn-sm" href="book-service.html?service=${service.id}">Book Service</a>
          </div>
        </div>
      </article>`).join("") : `<div class="empty-state"><h3>No matching services</h3><p>Try another keyword or choose All Services.</p></div>`;

    grid.querySelectorAll("[data-learn]").forEach((button) => button.addEventListener("click", () => openService(button.dataset.learn)));
    window.H2O.setupReveals(grid);
  }

  function openService(id) {
    const service = services.find((item) => item.id === id);
    if (!service) return;
    modal.querySelector("[data-service-image]").src = service.image;
    modal.querySelector("[data-service-image]").alt = service.title;
    modal.querySelector("[data-service-category]").textContent = service.category;
    modal.querySelector("[data-service-title]").textContent = service.title;
    modal.querySelector("[data-service-description]").textContent = service.description;
    modal.querySelector("[data-service-features]").innerHTML = service.features.map((feature) => `<li>${feature}</li>`).join("");
    modal.querySelector("[data-service-book]").href = `book-service.html?service=${service.id}`;
    window.H2O.openModal(modal);
  }

  search.addEventListener("input", () => {
    query = search.value;
    renderServices();
  });

  renderFilters();
  renderServices();
  window.H2O.setupModals(document);

  if (window.location.hash) {
    setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView({ behavior: "smooth", block: "center" }), 250);
  }
})();
