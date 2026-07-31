(() => {
  "use strict";

  const data = window.H2O_DATA || {};
  const contact = data.contact || {};
  const page = document.body.dataset.page || "";

  const navItems = [
    ["index.html", "Home", "home"],
    ["about.html", "About", "about"],
    ["services.html", "Services", "services"],
    ["products.html", "Products", "products"],
    ["gallery.html", "Gallery", "gallery"],
    ["feedback.html", "Reviews", "feedback"],
    ["faq.html", "FAQ", "faq"],
    ["contact.html", "Contact", "contact"]
  ];

  const icon = (name) => `<span class="icon icon-${name}" aria-hidden="true"></span>`;

  function buildHeader() {
    const target = document.getElementById("siteHeader");
    if (!target) return;

    target.innerHTML = `
      <header class="site-header" id="siteHeaderBar">
        <div class="top-strip">
          <div class="container top-strip-inner">
            <a href="tel:${contact.phone}" aria-label="Call H2O Care Technologies">${icon("phone")} ${contact.phoneDisplay}</a>
            <span>${icon("location")} Manapparai, Trichy</span>
            <span class="top-strip-message">Certified water treatment service for homes and businesses</span>
          </div>
        </div>
        <div class="container navbar">
          <a class="brand" href="index.html" aria-label="H2O Care Technologies home">
            <img src="assets/images/logo.svg" alt="H2O Care Technologies logo">
          </a>
          <button class="nav-toggle" id="navToggle" type="button" aria-label="Open navigation" aria-controls="primaryNav" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
          <nav class="primary-nav" id="primaryNav" aria-label="Primary navigation">
            ${navItems.map(([href, label, key]) => `<a href="${href}" class="${page === key ? "active" : ""}">${label}</a>`).join("")}
            <a class="btn btn-sm btn-primary nav-book" href="book-service.html">Book Service</a>
          </nav>
        </div>
      </header>`;

    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("primaryNav");
    toggle?.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
      document.body.classList.toggle("nav-open", !open);
    });

    nav?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle?.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      });
    });

    window.addEventListener("scroll", () => {
      document.getElementById("siteHeaderBar")?.classList.toggle("scrolled", window.scrollY > 20);
    }, { passive: true });
  }

  function buildFooter() {
    const target = document.getElementById("siteFooter");
    if (!target) return;
    const year = new Date().getFullYear();

    target.innerHTML = `
      <footer class="site-footer">
        <div class="footer-wave footer-wave-one"></div>
        <div class="footer-wave footer-wave-two"></div>
        <div class="container footer-grid">
          <div class="footer-about">
            <img src="assets/images/logo.svg" alt="H2O Care Technologies" class="footer-logo">
            <p>Engineering pure, safe water for homes and businesses across Tamil Nadu — one certified installation and honest service visit at a time.</p>
            <div class="footer-contact-list">
              <a href="tel:${contact.phone}">${icon("phone")} ${contact.phoneDisplay}</a>
              <a href="mailto:${contact.email}">${icon("mail")} ${contact.email}</a>
              <span>${icon("location")} ${contact.address}</span>
            </div>
          </div>
          <div>
            <h3>Company</h3>
            <a href="about.html">About Us</a>
            <a href="career.html">Careers</a>
            <a href="blog.html">Blog</a>
            <a href="gallery.html">Gallery</a>
            <a href="feedback.html">Reviews</a>
          </div>
          <div>
            <h3>Services</h3>
            <a href="services.html#domestic-ro-installation">RO Installation</a>
            <a href="services.html#ro-repair-maintenance">RO Repair & Maintenance</a>
            <a href="amc.html">AMC Plans</a>
            <a href="services.html#industrial-ro">Commercial & Industrial RO</a>
            <a href="book-service.html?booking=emergency">Emergency Service</a>
          </div>
          <div>
            <h3>Quick Action</h3>
            <a class="btn btn-secondary footer-action" href="book-service.html">Book a Technician</a>
            <a class="btn btn-outline-light footer-action" href="tel:${contact.phone}">Call Now</a>
            <p class="footer-hours"><strong>Working Hours</strong><br>${(contact.hours || []).join("<br>")}</p>
          </div>
        </div>
        <div class="container footer-bottom">
          <p>© ${year} H2O Care Technologies. All rights reserved.</p>
          <div><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms of Service</a></div>
        </div>
      </footer>`;
  }

  function setupReveals() {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    elements.forEach((element) => observer.observe(element));
  }

  function setupAccordions(scope = document) {
    scope.querySelectorAll(".accordion-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".accordion-item");
        const panel = item?.querySelector(".accordion-panel");
        if (!item || !panel) return;
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", String(!expanded));
        item.classList.toggle("open", !expanded);
        panel.style.maxHeight = expanded ? "0px" : `${panel.scrollHeight}px`;
      });
    });
  }

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modal.querySelector("button, input, select, textarea, a")?.focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  function setupModals(scope = document) {
    scope.querySelectorAll("[data-modal-open]").forEach((trigger) => {
      trigger.addEventListener("click", () => openModal(document.getElementById(trigger.dataset.modalOpen)));
    });
    scope.querySelectorAll("[data-modal-close]").forEach((trigger) => {
      trigger.addEventListener("click", () => closeModal(trigger.closest(".modal")));
    });
    scope.querySelectorAll(".modal").forEach((modal) => {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal(modal);
      });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeModal(document.querySelector(".modal.open"));
    });
  }

  function showToast(message, type = "success") {
    let region = document.getElementById("toastRegion");
    if (!region) {
      region = document.createElement("div");
      region.id = "toastRegion";
      region.className = "toast-region";
      region.setAttribute("aria-live", "polite");
      document.body.appendChild(region);
    }
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    region.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("show"));
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  function setupWaterCanvas() {
    const canvas = document.getElementById("waterCanvas");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationId;
    const droplets = [];
    const rings = [];

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      droplets.length = 0;
      const count = Math.max(24, Math.floor(width / 42));
      for (let i = 0; i < count; i += 1) {
        droplets.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 2 + Math.random() * 5,
          speed: 0.2 + Math.random() * 0.75,
          drift: -0.25 + Math.random() * 0.5,
          alpha: 0.12 + Math.random() * 0.28
        });
      }
    }

    function drawWave(baseY, amplitude, frequency, speed, alpha, offset) {
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 8) {
        const y = baseY + Math.sin((x + performance.now() * speed + offset) * frequency) * amplitude;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = `rgba(1, 135, 203, ${alpha})`;
      ctx.fill();
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      drawWave(height * 0.66, 20, 0.012, 0.03, 0.16, 0);
      drawWave(height * 0.73, 28, 0.009, -0.023, 0.12, 120);
      drawWave(height * 0.82, 17, 0.016, 0.018, 0.11, 260);

      droplets.forEach((drop) => {
        drop.y -= drop.speed;
        drop.x += drop.drift;
        if (drop.y < -10) {
          drop.y = height + 10;
          drop.x = Math.random() * width;
        }
        ctx.beginPath();
        ctx.arc(drop.x, drop.y, drop.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${drop.alpha})`;
        ctx.fill();
      });

      rings.forEach((ring) => {
        ring.radius += 0.7;
        ring.alpha -= 0.008;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,255,255,${Math.max(ring.alpha, 0)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });
      while (rings.length && rings[0].alpha <= 0) rings.shift();
      if (Math.random() < 0.018) rings.push({ x: Math.random() * width, y: height * (0.55 + Math.random() * 0.35), radius: 3, alpha: 0.35 });
      animationId = requestAnimationFrame(animate);
    }

    resize();
    animate();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(animationId);
      else animate();
    });
  }

  function setupCountUp() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const target = Number(element.dataset.count || 0);
        const suffix = element.dataset.suffix || "";
        const duration = 1100;
        const start = performance.now();
        const update = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          element.textContent = `${Math.floor(target * eased).toLocaleString("en-IN")}${suffix}`;
          if (progress < 1) requestAnimationFrame(update);
        };
        requestAnimationFrame(update);
        observer.unobserve(element);
      });
    }, { threshold: 0.7 });
    counters.forEach((counter) => observer.observe(counter));
  }

  function setupBackToTop() {
    const button = document.createElement("button");
    button.className = "back-to-top";
    button.type = "button";
    button.setAttribute("aria-label", "Back to top");
    button.innerHTML = "↑";
    document.body.appendChild(button);
    window.addEventListener("scroll", () => button.classList.toggle("visible", window.scrollY > 600), { passive: true });
    button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  function setupGenericForms() {
    document.querySelectorAll("form[data-demo-form]").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        showToast(form.dataset.success || "Thank you. Your request has been recorded for this demo.");
        form.reset();
      });
    });
  }

  buildHeader();
  buildFooter();
  setupReveals();
  setupAccordions();
  setupModals();
  setupWaterCanvas();
  setupCountUp();
  setupBackToTop();
  setupGenericForms();

  window.H2O = { data, icon, openModal, closeModal, setupModals, setupAccordions, setupReveals, showToast };
})();
