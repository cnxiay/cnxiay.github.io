(() => {
  "use strict";
  const {publicationGroups, renderWorkGroups, patentGroup} = window.PROFILE_UI;
  const catalogue = document.querySelector("#research-work-groups");
  const sort = document.querySelector("#research-sort");
  const patents = {...patentGroup, render: patent => patentGroup.render(patent, true)};
  renderWorkGroups(catalogue, [...publicationGroups(), patents], {sortAll: sort});
})();
