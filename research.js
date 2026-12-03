(() => {
  "use strict";
  const {publicationGroups, renderWorkGroups, patentGroup} = window.PROFILE_UI;
  const catalogue = document.querySelector("#research-work-groups");
  const sort = document.querySelector("#research-sort");
  renderWorkGroups(catalogue, [...publicationGroups("research-paper", true), patentGroup], {sortAll: sort});

  catalogue.addEventListener("click", async event => {
    const button = event.target.closest("[data-bib-src]");
    if (!button) return;
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const expanded = panel.hidden;
    panel.hidden = !expanded;
    button.setAttribute("aria-expanded", String(expanded));
    if (!expanded || panel.dataset.bibState) return;

    const code = panel.querySelector("code");
    panel.dataset.bibState = "loading";
    code.textContent = "Loading BibTeX…";
    try {
      const response = await fetch(button.dataset.bibSrc);
      if (!response.ok) throw new Error("BibTeX unavailable");
      code.textContent = (await response.text()).trim();
      panel.dataset.bibState = "loaded";
    } catch {
      code.textContent = "Preview unavailable. Use the download link below.";
      delete panel.dataset.bibState;
    }
  });
})();
