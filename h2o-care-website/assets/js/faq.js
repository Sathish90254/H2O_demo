(() => {
  "use strict";
  const { faqs } = window.H2O_DATA;
  const list = document.getElementById("faqList");
  const filters = document.getElementById("faqFilters");
  const search = document.getElementById("faqSearch");
  const count = document.getElementById("faqCount");
  const categories = ["All", ...new Set(faqs.map((faq) => faq.category))];
  let active = "All";
  let query = "";

  function renderFilters() {
    filters.innerHTML = categories.map((category) => `<button type="button" class="filter-chip ${category === active ? "active" : ""}" data-category="${category}">${category}</button>`).join("");
    filters.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => { active = button.dataset.category; renderFilters(); render(); }));
  }

  function render() {
    const term = query.trim().toLowerCase();
    const items = faqs.filter((faq) => (active === "All" || faq.category === active) && (!term || `${faq.question} ${faq.answer}`.toLowerCase().includes(term)));
    count.textContent = `${items.length} question${items.length === 1 ? "" : "s"}`;
    list.innerHTML = items.length ? items.map((faq) => `
      <article class="accordion-item">
        <button class="accordion-trigger" type="button" aria-expanded="false"><span>${faq.question}</span><b aria-hidden="true">+</b></button>
        <div class="accordion-panel"><p>${faq.answer}</p></div>
      </article>`).join("") : `<div class="empty-state"><h3>No matching questions</h3><p>Try another keyword or contact our support team.</p></div>`;
    window.H2O.setupAccordions(list);
  }

  search.addEventListener("input", () => { query = search.value; render(); });
  renderFilters();
  render();
})();
