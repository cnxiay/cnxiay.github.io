(() => {
  "use strict";
  const {projects, awards} = window.PROFILE_DATA;
  const {esc, lineIcon} = window.PROFILE_UI;

  document.querySelector("#project-list").innerHTML = projects.map(project => `
    <article class="project-card">
      <div class="project-card-header">
        <span class="achievement-icon">${lineIcon(project.icon)}</span>
        <span class="achievement-date">${esc(project.period)}</span>
      </div>
      <p class="project-category">${esc(project.category)}</p>
      <h3>${esc(project.title)}</h3>
      <p class="project-role">${esc(project.role)}</p>
      ${project.description ? `<p class="project-description">${esc(project.description)}</p>` : ""}
      <dl class="project-details">
        ${project.details.map(({label, value}) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("")}
      </dl>
    </article>`).join("");

  document.querySelector("#award-list").innerHTML = awards.map(award => `
    <li class="award-row">
      <span class="achievement-icon">${lineIcon("award")}</span>
      <div>
        <h3>${esc(award.title)}</h3>
        <p>${esc(award.issuer)}</p>
      </div>
      <time class="achievement-date" datetime="${esc(award.date)}">${esc(award.dateLabel)}</time>
    </li>`).join("");
})();
