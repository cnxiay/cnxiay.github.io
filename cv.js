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
      ${data.academicProfiles.map(profile => `<a href="${esc(profile.href)}" target="_blank" rel="noopener noreferrer">${icon(profile.icon)}${esc(profile.name)}</a>`).join("")}
      ${data.linkedin ? `<a href="${esc(data.linkedin)}" target="_blank" rel="noopener noreferrer">${icon("linkedin")}LinkedIn</a>` : ""}
    </dd>
  `;
  $("#cv-summary").innerHTML = data.cv.summary.split(/\n\s*\n/)
    .map(paragraph => `<p>${esc(paragraph)}</p>`).join("");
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
