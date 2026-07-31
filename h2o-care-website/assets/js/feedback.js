(() => {
  "use strict";
  const { reviews, services } = window.H2O_DATA;
  const track = document.getElementById("reviewMarqueeTrack");
  const form = document.getElementById("feedbackForm");
  const modal = document.getElementById("feedbackModal");
  const stars = [...document.querySelectorAll(".star-input button")];
  const ratingInput = document.getElementById("feedbackRating");

  const cards = reviews.map((review) => `
    <article class="review-card marquee-review">
      <div class="review-stars" aria-label="${review.rating} out of 5 stars">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</div>
      <p>“${review.text}”</p>
      <div class="review-author"><span>${review.name.charAt(0)}</span><div><strong>${review.name}</strong><small>${review.location} · ${review.service}</small></div></div>
    </article>`).join("");
  track.innerHTML = cards + cards;

  form.service.innerHTML = `<option value="">Select service</option>${services.map((service) => `<option>${service.shortTitle}</option>`).join("")}`;
  stars.forEach((button, index) => button.addEventListener("click", () => {
    const value = index + 1;
    ratingInput.value = value;
    stars.forEach((star, starIndex) => star.classList.toggle("selected", starIndex < value));
  }));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity() || !ratingInput.value) {
      if (!ratingInput.value) window.H2O.showToast("Please select a star rating.", "error");
      form.reportValidity();
      return;
    }
    const values = Object.fromEntries(new FormData(form).entries());
    const records = JSON.parse(localStorage.getItem("h2oDemoFeedback") || "[]");
    records.push({ ...values, createdAt: new Date().toISOString() });
    localStorage.setItem("h2oDemoFeedback", JSON.stringify(records));
    window.H2O.closeModal(modal);
    window.H2O.showToast("Thank you for sharing your feedback.");
    form.reset();
    ratingInput.value = "";
    stars.forEach((star) => star.classList.remove("selected"));
  });
})();
