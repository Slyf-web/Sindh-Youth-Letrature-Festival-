/* =========================================
   SYLF — DIRECTORY FILTER SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const data = window.SYLF_DATA;
  if (!data) {
    console.error("SYLF_DATA not loaded. Check talent-data.js");
    return;
  }

  // Detect page mode: "young" | "senior" | "all"
  const mode = document.body.dataset.directory || "all";

  const searchInput = document.getElementById("talent-search");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const categorySelect = document.getElementById("talent-category");
  const container = document.getElementById("talent-container");
  const countEl = document.getElementById("talent-count");

  if (!container) {
    console.error("talent-container not found");
    return;
  }

  // Base set based on page
  let baseData;
  if (mode === "young") baseData = data.young;
  else if (mode === "senior") baseData = data.senior;
  else baseData = data.all;

  let activeFilter = "all";

  function applyFilters() {
    const search = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const category = categorySelect ? categorySelect.value : "all";

    const results = baseData.filter(person => {
      const matchesSearch =
        !search ||
        (person.name || "").toLowerCase().includes(search) ||
        (person.bio || "").toLowerCase().includes(search) ||
        (person.location || "").toLowerCase().includes(search) ||
        (person.category || "").toLowerCase().includes(search) ||
        (person.tags || []).some(t => t.toLowerCase().includes(search));

      const matchesGeneration =
        activeFilter === "all" || person.generation === activeFilter;

      const matchesCategory =
        category === "all" || (person.tags || []).includes(category);

      return matchesSearch && matchesGeneration && matchesCategory;
    });

    renderTalentCards(results, container);

    if (countEl) {
      const label = results.length === 1 ? "Personality" : "Personalities";
      countEl.innerHTML = `<em>${results.length}</em> ${label} Found`;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  if (categorySelect) {
    categorySelect.addEventListener("change", applyFilters);
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      applyFilters();
    });
  });

  // Initial render
  applyFilters();
});
