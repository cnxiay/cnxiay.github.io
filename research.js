(() => {
  "use strict";
  const {publicationGroups, renderWorkGroups, patentGroup} = window.PROFILE_UI;
  const catalogue = document.querySelector("#research-work-groups");
  const sort = document.querySelector("#research-sort");
  const patents = {...patentGroup, render: patent => patentGroup.render(patent, true)};
  renderWorkGroups(catalogue, [...publicationGroups("research-paper", true), patents], {sortAll: sort});

  catalogue.addEventListener("click", async event => {
    const abstractToggle = event.target.closest("[data-abstract-toggle]");
    if (abstractToggle) {
      const expanded = abstractToggle.getAttribute("aria-expanded") === "false";
      const abstract = document.getElementById(abstractToggle.getAttribute("aria-controls"));
      abstract.classList.toggle("paper-abstract-text--collapsed", !expanded);
      abstractToggle.setAttribute("aria-expanded", String(expanded));
      abstractToggle.textContent = expanded ? "Show less" : "Show more";
      return;
    }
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
