(() => {
  "use strict";
  const data = window.PROFILE_DATA;
  const {esc, icon, publicationGroups, renderWorkGroups, patentGroup} = window.PROFILE_UI;
  const $ = selector => document.querySelector(selector);

  $("#cv-contact").innerHTML = `
    <dt>Name</dt><dd>Yan Xia</dd>
    <dt>Research interests</dt><dd>${esc(data.cv.researchInterests)}</dd>
    <dt>Email</dt><dd><a href="mailto:${esc(data.email)}">${esc(data.email)}</a></dd>
    <dt>Profiles</dt><dd class="cv-contact-profiles">
      <a href="https://scholar.google.com/citations?user=37cHnNcAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">${icon("scholar")}Google Scholar</a>
      <a href="https://github.com/xiay9" target="_blank" rel="noopener noreferrer">${icon("github")}GitHub</a>
      <a href="https://orcid.org/0009-0006-3559-4680" target="_blank" rel="noopener noreferrer">${icon("orcid")}ORCID</a>
      ${data.linkedin ? `<a href="${esc(data.linkedin)}" target="_blank" rel="noopener noreferrer">${icon("linkedin")}LinkedIn</a>` : ""}
    </dd>
  `;
  const entries = items => items.map(item => `
    <article class="cv-entry">
      <div class="cv-entry-date">
        <span class="cv-period">${esc(item.period)}</span>
        ${item.location ? `<span class="cv-location">${esc(item.location)}</span>` : ""}
      </div>
      <div class="cv-entry-body">
        <h3>${esc(item.title)}</h3>
        <p class="cv-institution">${esc(item.institution)}</p>
        ${item.researchFocus ? `<p class="cv-description">Research focus · ${esc(item.researchFocus)}</p>` : ""}
        ${item.description ? `<p class="cv-description">${esc(item.description)}</p>` : ""}
      </div>
    </article>`).join("");

  $("#cv-education-list").innerHTML = entries(data.cv.education);
  $("#cv-experience-list").innerHTML = entries(data.cv.experience);
  renderWorkGroups($("#cv-paper-groups"), publicationGroups("cv-paper"));
  renderWorkGroups($("#cv-patent-group"), [patentGroup], {headingTag: "h2"});

})();
