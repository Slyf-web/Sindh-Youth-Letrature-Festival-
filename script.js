// SYLF — Young Voices Search & Filters
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("talentSearch");
  const categoryFilter = document.getElementById("talentCategory");
  const regionFilter = document.getElementById("talentRegion");
  const resultsContainer = document.getElementById("talentResults");

  if (!searchInput || !categoryFilter || !regionFilter || !resultsContainer) {
    return;
  }

  // Verified profiles will be added here.
  // Do not add unverified or fictional records.
  const talentProfiles = [];

  function renderTalents() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedRegion = regionFilter.value;

    const filteredTalents = talentProfiles.filter((person) => {
      const searchableText = [
        person.name,
        person.city,
        person.category,
        person.categoryLabel,
        person.region,
        person.description
      ].filter(Boolean).join(" ").toLowerCase();

      const matchesSearch = searchableText.includes(searchTerm);

      const matchesCategory =
        selectedCategory === "all" ||
        person.category === selectedCategory;

      const matchesRegion =
        selectedRegion === "all" ||
        person.region === selectedRegion;

      return matchesSearch && matchesCategory && matchesRegion;
    });

    resultsContainer.innerHTML = "";

    if (filteredTalents.length === 0) {
      const emptyState = document.createElement("div");
      emptyState.className = "talent-empty";

      const heading = document.createElement("h3");
      heading.textContent = "Young Voices Are Growing";

      const message = document.createElement("p");
      message.textContent =
        "No verified profiles found for this search. Young literary contributors will appear here as verified records are added.";

      emptyState.append(heading, message);
      resultsContainer.appendChild(emptyState);
      return;
    }

    filteredTalents.forEach((person) => {
      const card = document.createElement("article");
      card.className = "talent-card";

      const name = document.createElement("h3");
      name.textContent = person.name || "Unnamed Contributor";

      const category = document.createElement("p");
      category.textContent =
        person.categoryLabel || person.category || "";

      const city = document.createElement("span");
      city.textContent = person.city || "";

      const description = document.createElement("p");
      description.textContent = person.description || "";

      card.append(name, category, city, description);
      resultsContainer.appendChild(card);
    });
  }

  searchInput.addEventListener("input", renderTalents);
  categoryFilter.addEventListener("change", renderTalents);
  regionFilter.addEventListener("change", renderTalents);

  renderTalents();
});
