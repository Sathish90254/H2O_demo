(() => {
  "use strict";
  const { products } = window.H2O_DATA;
  const grid = document.getElementById("productsGrid");
  const filters = document.getElementById("productFilters");
  const search = document.getElementById("productSearch");
  const modal = document.getElementById("enquiryModal");
  const form = document.getElementById("enquiryForm");
  const categories = ["All", ...new Set(products.map((product) => product.category))];
  let activeCategory = "All";
  let query = "";

  function renderFilters() {
    filters.innerHTML = categories.map((category) => `<button type="button" class="filter-chip ${category === activeCategory ? "active" : ""}" data-category="${category}">${category === "All" ? "All Products" : category}</button>`).join("");
    filters.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderFilters();
      render();
    }));
  }

  function render() {
    const term = query.trim().toLowerCase();
    const filtered = products.filter((product) => (activeCategory === "All" || product.category === activeCategory) && (!term || `${product.name} ${product.summary} ${product.category}`.toLowerCase().includes(term)));
    grid.innerHTML = filtered.length ? filtered.map((product) => `
      <article class="product-card reveal" id="${product.id}">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-card-content">
          <span class="product-category">${product.category}</span>
          <h2>${product.name}</h2>
          <p>${product.summary}</p>
          <button class="btn btn-primary btn-sm" type="button" data-enquire="${product.id}">Enquire Now</button>
        </div>
      </article>`).join("") : `<div class="empty-state"><h3>No products found</h3><p>Try a different category or keyword.</p></div>`;
    grid.querySelectorAll("[data-enquire]").forEach((button) => button.addEventListener("click", () => openEnquiry(button.dataset.enquire)));
    window.H2O.setupReveals(grid);
  }

  function openEnquiry(id) {
    const product = products.find((item) => item.id === id);
    if (!product) return;
    form.elements.productId.value = product.id;
    form.elements.productName.value = product.name;
    modal.querySelector("[data-product-title]").textContent = product.name;
    modal.querySelector("[data-product-image]").src = product.image;
    modal.querySelector("[data-product-image]").alt = product.name;
    window.H2O.openModal(modal);
  }

  search.addEventListener("input", () => { query = search.value; render(); });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const values = Object.fromEntries(new FormData(form).entries());
    const enquiries = JSON.parse(localStorage.getItem("h2oDemoProductEnquiries") || "[]");
    enquiries.push({ ...values, createdAt: new Date().toISOString() });
    localStorage.setItem("h2oDemoProductEnquiries", JSON.stringify(enquiries));
    window.H2O.closeModal(modal);
    window.H2O.showToast("Product enquiry recorded. The team will contact you shortly.");
    form.reset();
  });

  renderFilters();
  render();
  if (window.location.hash) setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView({ behavior: "smooth", block: "center" }), 220);
})();
