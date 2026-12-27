/* =====================================
   SYLF TALENT DIRECTORY FILTER SYSTEM
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const searchInput = document.getElementById("talent-search");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const categorySelect = document.getElementById("talent-category");

  let activeFilter = "all";

  function applyFilters() {

    const search = searchInput
      ? searchInput.value.toLowerCase().trim()
      : "";

    const category = categorySelect
      ? categorySelect.value
      : "all";

    let results = allLiteraryFigures.filter(person => {

      const matchesSearch =
        (person.name || "").toLowerCase().includes(search) ||
        (person.category || "").toLowerCase().includes(search) ||
        (person.bio || "").toLowerCase().includes(search) ||
        (person.location || "").toLowerCase().includes(search);

      const matchesGeneration =
        activeFilter === "all" ||
        person.generation === activeFilter;

      const matchesCategory =
        category === "all" ||
        person.category === category;

      return matchesSearch &&
             matchesGeneration &&
             matchesCategory;
    });

    const container = document.getElementById("talent-container");

    if (!container) return;

    container.innerHTML = "";

    if (results.length === 0) {
      container.innerHTML = `
        <div class="no-results">
          <h3>No Literary Personalities Found</h3>
          <p>Try another name or search keyword.</p>
        </div>
      `;
      return;
    }

    results.forEach(person => {
      container.appendChild(renderTalentCard(person));
    });

    const count = document.getElementById("talent-count");

    if (count) {
      count.textContent = `${results.length} Personalities Found`;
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

      filterButtons.forEach(btn =>
        btn.classList.remove("active")
      );

      button.classList.add("active");

      applyFilters();

    });

  });

  applyFilters();

});
