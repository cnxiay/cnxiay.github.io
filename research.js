(() => {
  "use strict";
  const {publicationGroups, renderWorkGroups, patentGroup} = window.PROFILE_UI;
  const catalogue = document.querySelector("#research-work-groups");
  const sort = document.querySelector("#research-sort");
  renderWorkGroups(catalogue, [...publicationGroups(), patentGroup], {sortAll: sort});
})();
