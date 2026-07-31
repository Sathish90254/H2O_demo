(() => {
  "use strict";
  const form = document.getElementById("contactForm");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const values = Object.fromEntries(new FormData(form).entries());
    const messages = JSON.parse(localStorage.getItem("h2oDemoMessages") || "[]");
    messages.push({ ...values, createdAt: new Date().toISOString() });
    localStorage.setItem("h2oDemoMessages", JSON.stringify(messages));
    window.H2O.showToast("Message recorded. H2O Care will contact you shortly.");
    form.reset();
  });
})();
