(() => {
  "use strict";
  const { services, contact } = window.H2O_DATA;
  const form = document.getElementById("bookingForm");
  const steps = [...document.querySelectorAll(".booking-step")];
  const progressItems = [...document.querySelectorAll(".booking-progress-item")];
  const serviceSelect = document.getElementById("serviceType");
  const dateInput = document.getElementById("preferredDate");
  const summary = document.getElementById("bookingSummary");
  const successModal = document.getElementById("bookingSuccessModal");
  let currentStep = 0;

  serviceSelect.innerHTML = `<option value="">Select a service</option>${services.map((service) => `<option value="${service.id}">${service.title}</option>`).join("")}`;
  const params = new URLSearchParams(window.location.search);
  if (params.get("service")) serviceSelect.value = params.get("service");
  const bookingParam = params.get("booking");
  const bookingSelect = document.getElementById("bookingType");
  if (bookingParam === "emergency") bookingSelect.value = "Emergency Service";
  else if (["Standard Booking", "Emergency Service", "Free Water Testing", "AMC Renewal"].includes(bookingParam)) bookingSelect.value = bookingParam;

  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  dateInput.min = localToday;

  function showStep(index) {
    currentStep = Math.max(0, Math.min(index, steps.length - 1));
    steps.forEach((step, idx) => step.classList.toggle("active", idx === currentStep));
    progressItems.forEach((item, idx) => {
      item.classList.toggle("active", idx === currentStep);
      item.classList.toggle("complete", idx < currentStep);
    });
    if (currentStep === 2) updateSummary();
    window.scrollTo({ top: document.querySelector(".booking-shell").offsetTop - 100, behavior: "smooth" });
  }

  function validateStep(index) {
    const fields = [...steps[index].querySelectorAll("input, select, textarea")].filter((field) => field.required);
    for (const field of fields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        field.focus();
        return false;
      }
    }
    return true;
  }

  function updateSummary() {
    const selectedService = services.find((service) => service.id === serviceSelect.value);
    const values = new FormData(form);
    summary.innerHTML = `
      <div><span>Service</span><strong>${selectedService?.title || "—"}</strong></div>
      <div><span>Booking Type</span><strong>${values.get("bookingType") || "—"}</strong></div>
      <div><span>Visit</span><strong>${values.get("preferredDate") || "—"} · ${values.get("preferredTime") || "—"}</strong></div>
      <div><span>Customer</span><strong>${values.get("fullName") || "—"} · ${values.get("phone") || "—"}</strong></div>`;
  }

  document.querySelectorAll("[data-next-step]").forEach((button) => button.addEventListener("click", () => {
    if (validateStep(currentStep)) showStep(currentStep + 1);
  }));
  document.querySelectorAll("[data-prev-step]").forEach((button) => button.addEventListener("click", () => showStep(currentStep - 1)));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateStep(currentStep) || !form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const values = Object.fromEntries(new FormData(form).entries());
    const bookingId = `H2O-${Date.now().toString().slice(-7)}`;
    const records = JSON.parse(localStorage.getItem("h2oDemoBookings") || "[]");
    records.push({ bookingId, ...values, createdAt: new Date().toISOString() });
    localStorage.setItem("h2oDemoBookings", JSON.stringify(records));
    successModal.querySelector("[data-booking-id]").textContent = bookingId;
    successModal.querySelector("[data-booking-phone]").textContent = contact.phoneDisplay;
    window.H2O.openModal(successModal);
    form.reset();
    showStep(0);
  });

  showStep(0);
})();
