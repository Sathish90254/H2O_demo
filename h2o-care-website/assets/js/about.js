(() => {
  "use strict";
  const grid = document.getElementById("clientGrid");
  if (!grid) return;
  grid.innerHTML = window.H2O_DATA.clients.map((client) => `
    <article class="client-card reveal">
      <span class="client-monogram">${client.name.charAt(0)}</span>
      <h3>${client.name}</h3>
      <p>${client.type}</p>
    </article>`).join("");
  window.H2O.setupReveals(grid);
})();
