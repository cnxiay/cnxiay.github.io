(() => {
  "use strict";
  const data = window.PROFILE_DATA;
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value || "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const fileUrl = file => file.split("/").map(encodeURIComponent).join("/");
  const documentLink = (item, label, className) => {
    if (!item.file) return "";
    const name = esc(item.title || item.label);
    const preview = /\.(jpg|jpeg|png|webp)$/i.test(item.file)
      ? ` data-image-document data-document-title="${name}" aria-haspopup="dialog"`
      : "";
    return `<a class="${className}" href="${fileUrl(item.file)}" target="_blank" rel="noopener noreferrer"${preview}>${label}</a>`;
  };
  const icon = name => `<span class="social-icon" aria-hidden="true">${{
    scholar:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2-12 8 12 8 9-6v7h2V10Zm0 4 7.4 4-7.4 4.9L4.6 10Z"/><path d="M6 15v5c4 2.7 8 2.7 12 0v-5l-6 4Z"/></svg>',
    github:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.75-1.33-3.75-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.47-.28-5.08-1.24-5.08-5.54 0-1.22.43-2.22 1.15-3-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.08 1.14a10.66 10.66 0 0 1 5.61 0c2.13-1.44 3.07-1.14 3.07-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.78 1.15 3 0 4.31-2.61 5.26-5.1 5.53.4.35.76 1.02.76 2.07v3.22c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>',
    orcid:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11.5" fill="currentColor"/><g fill="white"><circle cx="6.6" cy="6.5" r="1.1"/><path d="M5.7 9h1.8v9H5.7ZM10 9h4.1a4.5 4.5 0 0 1 0 9H10Zm1.8 1.6v5.8h2.3a2.9 2.9 0 0 0 0-5.8Z"/></g></svg>',
    email:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="m3 6 9 7 9-7"/></svg>',
    linkedin:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 1H4a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3V4a3 3 0 0 0-3-3ZM7 19H4.5V9H7ZM5.75 7.5A1.5 1.5 0 1 1 5.75 4a1.5 1.5 0 0 1 0 3.5ZM20 19h-2.5v-5.2c0-3-3-2.8-3 0V19H12V9h2.5v1.4C16 8.1 20 8.5 20 12.6Z"/></svg>'
  }[name]}</span>`;
  const symbols = {
    doi: '<path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2m3 5a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2"/>',
    bib: '<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2V4Zm0 13a2 2 0 0 1 2-2h12M9 8h6m-6 4h4"/>',
    pdf: '<path d="M7 3h7l4 4v14H6V4a1 1 0 0 1 1-1Zm7 0v5h4m-6 2v6m-3-3 3 3 3-3"/>',
    code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
    sentiment: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm4 7a3.5 3.5 0 0 0 6 0M9 9h.01M15 9h.01"/>',
    causality: '<circle cx="6" cy="7" r="2.5"/><circle cx="18" cy="17" r="2.5"/><path d="M6 9.5v4a3.5 3.5 0 0 0 3.5 3.5h6M13 8h6m-3-3 3 3-3 3"/>',
    multimodal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-14 6h2l2-3 3 6 2-3h2"/>',
    video: '<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m10 9 5 3-5 3V9Z"/>',
    visitor: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="10" r="1.5"/><path d="M5.5 15a2.5 2.5 0 0 1 5 0M13 10h5m-5 4h5"/>',
    education: '<path d="m2.5 9.5 9.5-5 9.5 5-9.5 5-9.5-5ZM6 12v4.5a10 10 0 0 0 12 0V12m3.5-2.5V16"/>',
    award: '<circle cx="12" cy="8.5" r="5"/><path d="m8.5 12-2 8 5.5-2.5 5.5 2.5-2-8M12 6.8v3.4m-1.7-1.7h3.4"/>'
  };
  const lineIcon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`;
  const paperResources = [["doi", "DOI"], ["bib", "BibTeX"], ["pdf", "PDF"], ["code", "Code"]];
  const paperLinks = (paper, previewBib = false) => {
    const links = paperResources.filter(([kind]) => paper[kind]).map(([kind, label]) => {
      const isCitation = kind === "bib";
      const url = isCitation ? paper.bib.file : paper[kind];
      if (isCitation && previewBib) {
        return `<button class="paper-link" type="button" data-resource="bib" data-bib-src="${esc(url)}" aria-controls="bib-${esc(paper.id)}" aria-expanded="false">${lineIcon(kind)}${label}</button>`;
      }
      const attributes = isCitation ? "download" : 'target="_blank" rel="noopener noreferrer"';
      return `<a class="paper-link" href="${esc(url)}" data-resource="${kind}" ${attributes}>${lineIcon(kind)}${esc(label)}</a>`;
    });
    return links.length ? `<div class="paper-links">${links.join("")}</div>` : "";
  };
  const expandableNames = (names, id, limit, noun) => {
    const extra = names.length - limit;
    if (extra <= 0) return names.join(", ");
    const panel = esc(id);
    const label = `Show ${extra} more ${extra === 1 ? noun : `${noun}s`}`;
    return `${names.slice(0, limit).join(", ")}<span id="${panel}" hidden>, ${names.slice(limit).join(", ")}</span> <button type="button" class="authors-toggle" data-authors-toggle="${label}" data-name-kind="${noun}" aria-label="${label}" aria-controls="${panel}" aria-expanded="false">more</button>`;
  };
  const paperAuthors = paper => {
    if (!paper.authors?.length) return "";
    const marker = data.authorRoleMarks[paper.role];
    const authors = paper.authors.map(name => {
      if (name !== "Yan Xia") return esc(name);
      if (!marker) return "<strong>Yan Xia</strong>";
      const roleId = `author-role-${esc(paper.id)}`;
      return `<strong class="paper-author-with-role" tabindex="0" aria-describedby="${roleId}">Yan Xia<sup class="paper-author-mark" aria-hidden="true">${esc(marker)}</sup><span class="paper-author-tooltip" id="${roleId}" role="tooltip">${esc(paper.role)}</span></strong>`;
    });
    return `<p class="paper-authors">${expandableNames(authors, `authors-${paper.id}`, 4, "author")}</p>`;
  };
  const paperMeta = paper => {
    const showYear = paper.year && !paper.venue?.endsWith(` ${paper.year}`);
    return `<div class="paper-meta">
      ${paper.venue ? `<span class="paper-venue">${esc(paper.venue)}</span>` : ""}
      ${showYear ? `<span>${esc(paper.year)}</span>` : ""}
    </div>`;
  };
  const paperMetrics = paper => {
    if (!paper.metrics) return "";
    const {index, quartile, impactFactor} = paper.metrics;
    return `<div class="paper-metrics">
      <span>${esc(index)}</span>
      <span class="impact-factor">IF ${esc(impactFactor)}</span>
      <span class="jcr-quartile">JCR ${esc(quartile)}</span>
    </div>`;
  };
  const publications = data.publicationGroups.flatMap(group => group.papers);
  const featuredWorks = data.featuredWorks.map(id => publications.find(paper => paper.id === id));
  const dateValue = work => work.publicationDate || work.grantedOn || work.year || "";
  const monthFormat = new Intl.DateTimeFormat("en", {month:"short", year:"numeric", timeZone:"UTC"});
  const dayFormat = new Intl.DateTimeFormat("en", {dateStyle:"medium", timeZone:"UTC"});
  const workDate = (paper, useMonth = false) => {
    const date = dateValue(paper);
    if (!date) return "";
    let label = date;
    if (date.length === 7) label = monthFormat.format(new Date(`${date}-01`));
    if (date.length === 10) label = (useMonth ? monthFormat : dayFormat).format(new Date(date));
    return `<time datetime="${esc(date)}">${esc(label)}</time>`;
  };
  const datedByline = (names, date) => date
    ? `<div class="work-byline">${names}<span class="work-byline-date">${date}</span></div>`
    : names;
  const publicationRecord = (paper, groupId, titleTag) => {
    const previewBib = paper.bib && location.protocol !== "file:";
    const venue = groupId === "preprints" ? "" : paper.venue;
    const venueDetail = paper.bibliographicVenue ? ` title="${esc(paper.bibliographicVenue)}"` : "";
    const venueLabel = venue ? `<span class="publication-venue"${venueDetail}>${esc(venue)}</span>` : "";
    const metrics = paperMetrics(paper);
    const ccf = paper.ccf ? `<span class="ccf-rank">CCF ${esc(paper.ccf)}</span>` : "";
    const badges = venueLabel + metrics + ccf;
    const abstractId = `abstract-${esc(paper.id)}`;
    return `
    <article class="publication-record publication-paper" id="publication-${esc(paper.id)}">
      <div class="publication-record-description">
        <${titleTag} class="paper-title">${esc(paper.title)}</${titleTag}>
        ${badges ? `<div class="publication-badges">${badges}</div>` : ""}
        ${datedByline(paperAuthors(paper), workDate(paper, true))}
      </div>
      ${paper.abstract ? `<section class="paper-abstract" aria-label="Abstract">
        <p class="paper-abstract-text paper-abstract-text--collapsed" id="${abstractId}">${esc(paper.abstract)}</p>
        <button type="button" class="paper-abstract-toggle" data-abstract-toggle aria-expanded="false" aria-controls="${abstractId}">Show more</button>
      </section>` : ""}
      ${paperLinks(paper, previewBib)}
      ${previewBib ? `<div class="bib-preview" id="bib-${esc(paper.id)}" hidden>
        <pre><code></code></pre>
        <a class="text-link" href="${esc(paper.bib.file)}" download>Download BibTeX</a>
      </div>` : ""}
    </article>`;
  };
  const sortByDate = (first, second) => dateValue(first).localeCompare(dateValue(second));
  const publicationSorts = {
    newest: (first, second) => sortByDate(second, first),
    oldest: sortByDate,
    type: (first, second) => first.type.localeCompare(second.type)
  };
  const publicationGroups = ({titleTag = "h3"} = {}) => data.publicationGroups.map(group => ({
    id: group.id,
    heading: group.heading,
    entries: group.papers,
    render: paper => publicationRecord(paper, group.id, titleTag)
  }));
  const renderWorkGroups = (container, groups, {sortAll, headingTag = sortAll ? "h2" : "h3"} = {}) => {
    container.innerHTML = groups.map(group => {
      const title = `${esc(group.heading)} <span>(${group.entries.length})</span>`;
      const groupHeading = sortAll
        ? `<button type="button" class="publication-group-toggle" aria-controls="works-${group.id}" aria-expanded="true">${title}</button>`
        : title;
      return `
      <section class="publication-group" aria-labelledby="group-${group.id}">
        <header class="publication-toolbar">
          <${headingTag} id="group-${group.id}" class="publication-group-title">${groupHeading}</${headingTag}>
          ${group.actions || (sortAll ? "" : `<label class="publication-sort">
            <span>Sort by</span>
            <select aria-label="Sort ${esc(group.heading.toLowerCase())}">
              <option value="listed">Listed order</option>
              <option value="newest">Date (newest first)</option>
              <option value="oldest">Date (oldest first)</option>
              ${new Set(group.entries.map(entry => entry.type)).size > 1 ? '<option value="type">Type (A to Z)</option>' : ''}
            </select>
          </label>`)}
        </header>
        <div class="publication-rows" id="works-${group.id}">${group.entries.map(entry => group.render(entry)).join("")}</div>
        ${sortAll || group.actions ? "" : '<span class="visually-hidden" role="status"></span>'}
      </section>`;
    }).join("");
    const sections = groups.map((group, index) => {
      const section = container.children[index];
      const rows = section.querySelector(".publication-rows");
      const toggle = section.querySelector(".publication-group-toggle");
      toggle?.addEventListener("click", () => {
        rows.hidden = !rows.hidden;
        toggle.setAttribute("aria-expanded", String(!rows.hidden));
      });
      const select = section.querySelector("select");
      const records = Array.from(rows.children, (element, position) => ({element, entry: group.entries[position]}));
      const sortRecords = value => {
        const compare = publicationSorts[value];
        const ordered = compare ? [...records].sort((a, b) => compare(a.entry, b.entry)) : records;
        rows.append(...ordered.map(record => record.element));
      };
      select?.addEventListener("change", () => {
        sortRecords(select.value);
        section.querySelector('[role="status"]').textContent = `${group.heading} · ${select.selectedOptions[0].textContent}`;
      });
      return {section, heading: group.heading, sortRecords};
    });
    container.querySelectorAll("[data-patent-toggle]").forEach(bindPatentToggle);
    if (sortAll) {
      sortAll.value = "listed";
      sortAll.disabled = false;
      sortAll.addEventListener("change", () => {
        const ordered = sortAll.value === "type"
          ? [...sections].sort((a, b) => a.heading.localeCompare(b.heading))
          : sections;
        ordered.forEach(group => group.sortRecords(sortAll.value));
        container.append(...ordered.map(group => group.section));
      });
    }
  };
  const patentText = (english, chinese) => `<span data-patent-text data-english="${esc(english)}" data-chinese="${esc(chinese)}">${esc(english)}</span>`;
  const patentInventors = patent => {
    const inventors = patent.inventors.map(([english, chinese]) => {
      const name = patentText(english, chinese);
      return english === "Xia Yan" ? `<strong>${name}</strong>` : name;
    });
    return expandableNames(inventors, `inventors-${patent.researchOrder}`, 3, "inventor");
  };
  const patentGroup = {
    id: "patents",
    heading: "Invention patents",
    entries: data.patents
      .filter(patent => patent.researchOrder)
      .sort((first, second) => first.researchOrder - second.researchOrder)
      .map(patent => ({...patent, type: "Invention patent"})),
    actions: '<button type="button" class="patent-toggle" aria-controls="works-patents" data-patent-toggle hidden>Preview in Chinese</button>',
    render(patent, {card = false} = {}) {
      const inventors = `<p class="paper-authors patent-inventors">${patentInventors(patent)}</p>`;
      const date = workDate(patent);
      const granted = date ? `Granted ${date}` : "";
      const number = `<span class="patent-number">Patent No. <strong class="record-number">${esc(patent.number)}</strong></span>`;
      return `
      <article class="publication-record patent-record ${card ? "patent-card" : "patent-row"}">
        <div class="publication-record-description">
          <h3 class="paper-title">${patentText(patent.title, patent.titleZh)}</h3>
          ${card ? `${inventors}<div class="patent-meta">${number}${granted ? `<span>${granted}</span>` : ""}</div>`
            : `<div class="publication-badges">${number}</div>${datedByline(inventors, granted)}`}
        </div>
      </article>`;
    }
  };
  const bindPatentToggle = button => {
    const list = document.getElementById(button.getAttribute("aria-controls"));
    let showChinese = false;
    button.hidden = false;
    button.addEventListener("click", () => {
      if (list.hidden) button.closest(".publication-toolbar").querySelector(".publication-group-toggle")?.click();
      showChinese = !showChinese;
      for (const item of list.querySelectorAll("[data-patent-text]")) {
        item.textContent = showChinese ? item.dataset.chinese : item.dataset.english;
        item.lang = showChinese ? "zh-CN" : "en";
      }
      button.textContent = showChinese ? "Preview in English" : "Preview in Chinese";
    });
  };
  window.PROFILE_UI = {
    esc, icon, lineIcon, paperLinks, paperAuthors, paperMeta,
    publicationGroups, renderWorkGroups, featuredWorks, patentGroup, fileUrl, documentLink
  };
  document.addEventListener("click", async event => {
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
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-authors-toggle]");
    if (!button) return;
    const authors = document.getElementById(button.getAttribute("aria-controls"));
    const expanded = authors.hidden;
    authors.hidden = !expanded;
    button.setAttribute("aria-expanded", String(expanded));
    button.setAttribute("aria-label", expanded ? `Show fewer ${button.dataset.nameKind}s` : button.dataset.authorsToggle);
    button.textContent = expanded ? "less" : "more";
  });
  const dialog = $("#document-dialog");
  const documentImage = $("#document-image");
  let documentTrigger;
  document.addEventListener("click", event => {
    const link = event.target.closest("a[data-image-document]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0 || typeof dialog?.showModal !== "function") return;
    event.preventDefault();
    documentTrigger = link;
    const documentTitle = link.dataset.documentTitle;
    $("#document-title").textContent = documentTitle;
    documentImage.src = link.href;
    documentImage.alt = documentTitle;
    $("#document-original").href = link.href;
    dialog.showModal();
  });
  $("#dialog-close")?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog?.addEventListener("close", () => {
    documentImage.removeAttribute("src");
    documentTrigger?.focus();
  });
  const links = [
    ...data.academicProfiles,
    {name:"Email",icon:"email",href:`mailto:${data.email}`}
  ];
  if (data.linkedin) links.push({name:"LinkedIn",icon:"linkedin",href:data.linkedin});
  const socialLinks = $("#social-links");
  if (socialLinks) {
    socialLinks.innerHTML = links.map(link => {
      const attributes = link.icon === "email" ? `title="${esc(data.email)}"` : 'target="_blank" rel="noopener noreferrer"';
      return `<a class="social-link ${link.icon}" href="${esc(link.href)}" ${attributes}>${icon(link.icon)}<span>${link.name}</span></a>`;
    }).join("");
  }
  const storage = {get(key){try{return localStorage.getItem(key);}catch{return null;}},set(key,value){try{localStorage.setItem(key,value);}catch{}}};
  let theme = storage.get('yan-xia-theme') === 'dark' ? 'dark' : 'light';
  const themeToggle = $("#theme-toggle");
  const titles = {home:"Research & Academic Profile", research:"Research", projects:"Projects & Awards", cv:"CV"};
  document.title = `Yan Xia · ${titles[$("#main").dataset.page]}`;
  const update = () => {
    document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute('aria-label',theme==='dark'?'Switch to light theme':'Switch to dark theme');
    themeToggle.setAttribute('aria-pressed',String(theme==='dark'));
    const themeColor = $("meta[name='theme-color']");
    if (themeColor) themeColor.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  };
  update();
  themeToggle.addEventListener('click',()=>{theme=theme==='light'?'dark':'light';storage.set('yan-xia-theme',theme);update();});
  const closeMenu = () => {if(!$("#mobile-nav"))return;$("#mobile-nav").hidden=true;$("#menu-toggle").setAttribute('aria-expanded','false');};
  $("#menu-toggle")?.addEventListener('click',()=>{const open=$("#mobile-nav").hidden;$("#mobile-nav").hidden=!open;$("#menu-toggle").setAttribute('aria-expanded',String(open));});
  $("#mobile-nav")?.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
  window.matchMedia('(min-width: 851px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
  if ($("#copyright-year")) $("#copyright-year").textContent=new Date().getFullYear();
})();
