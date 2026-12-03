(() => {
  "use strict";
  const {
    esc: escapeHtml, lineIcon, paperLinks, paperAuthors, paperMeta,
    featuredWorks, fileUrl, documentLink
  } = window.PROFILE_UI;
  const $ = (selector) => document.querySelector(selector);
  const paperFigure = (figure) => {
    const preview = `<img src="${fileUrl(figure.file)}" width="${escapeHtml(figure.width)}" height="${escapeHtml(figure.height)}" alt="" loading="lazy" decoding="async">
      <span class="paper-figure-action" aria-hidden="true">Enlarge figure</span>
      <span class="visually-hidden">Enlarge ${escapeHtml(figure.title)}</span>`;
    return `<figure class="paper-figure">
      ${documentLink(figure, preview, "paper-figure-link")}
      <figcaption>${escapeHtml(figure.caption)}</figcaption>
    </figure>`;
  };
  $("#featured-publications").innerHTML = featuredWorks.map(paper => `
    <article class="featured-paper${paper.figure ? ' featured-paper--illustrated' : ''}" id="paper-${escapeHtml(paper.id)}">
      <div class="paper-content">
        <h3 class="paper-title">${escapeHtml(paper.title)}</h3>
        ${paperAuthors(paper)}
        ${paperMeta(paper)}
        ${paperLinks(paper)}
      </div>
      ${paper.figure ? paperFigure(paper.figure) : ""}
    </article>`).join("");
  document.querySelectorAll("[data-topic-icon]").forEach(item => {
    item.innerHTML = lineIcon(item.dataset.topicIcon);
  });
  const navigation = [...document.querySelectorAll(".desktop-nav a")].filter(link => link.hash);
  const sections = navigation.map(link => document.querySelector(link.hash));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        navigation.forEach(link => { if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current"); });
      }
    }, { rootMargin: "-12% 0px -60% 0px", threshold: 0 });
    sections.forEach(section => { if (section) observer.observe(section); });
  }
})();
