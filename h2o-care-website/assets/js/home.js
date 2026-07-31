(() => {
  "use strict";
  const { services, products, gallery, reviews, faqs } = window.H2O_DATA;

  const serviceGrid = document.getElementById("homeServices");
  if (serviceGrid) {
    serviceGrid.innerHTML = services.slice(0, 6).map((service) => `
      <article class="service-card reveal">
        <div class="card-media"><img src="${service.image}" alt="${service.title}" loading="lazy"></div>
        <div class="card-body">
          <span class="eyebrow">${service.category}</span>
          <h3>${service.title}</h3>
          <p>${service.summary}</p>
          <a class="text-link" href="services.html#${service.id}">Learn more <span aria-hidden="true">→</span></a>
        </div>
      </article>`).join("");
  }

  const productGrid = document.getElementById("featuredProducts");
  if (productGrid) {
    productGrid.innerHTML = products.slice(0, 4).map((product) => `
      <article class="product-card reveal">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-card-content">
          <span class="product-category">${product.category}</span>
          <h3>${product.name}</h3>
          <p>${product.summary}</p>
          <a class="btn btn-outline btn-sm" href="products.html#${product.id}">View Product</a>
        </div>
      </article>`).join("");
  }

  const workGrid = document.getElementById("homeWork");
  if (workGrid) {
    workGrid.innerHTML = gallery.slice(0, 6).map((item, index) => `
      <figure class="work-card reveal ${index === 0 || index === 5 ? "work-card-wide" : ""}">
        <img src="${item.image}" alt="${item.title}" loading="lazy">
        <figcaption><span>${item.category}</span><strong>${item.title}</strong></figcaption>
      </figure>`).join("");
  }

  const reviewTrack = document.getElementById("homeReviewTrack");
  if (reviewTrack) {
    reviewTrack.innerHTML = reviews.slice(0, 6).map((review) => `
      <article class="review-card water-card reveal">
        <div class="review-stars" aria-label="${review.rating} out of 5 stars">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</div>
        <p>“${review.text}”</p>
        <div class="review-author"><span>${review.name.charAt(0)}</span><div><strong>${review.name}</strong><small>${review.location} · ${review.service}</small></div></div>
      </article>`).join("");
  }

  const faqList = document.getElementById("homeFaqs");
  if (faqList) {
    faqList.innerHTML = faqs.slice(0, 6).map((faq) => `
      <article class="accordion-item">
        <button class="accordion-trigger" type="button" aria-expanded="false">
          <span>${faq.question}</span><b aria-hidden="true">+</b>
        </button>
        <div class="accordion-panel"><p>${faq.answer}</p></div>
      </article>`).join("");
    window.H2O.setupAccordions(faqList);
  }
  window.H2O.setupReveals(document);
})();
