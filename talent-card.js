/* =========================================
   SYLF — CARD RENDERER
   Sirf: Image (cropped face) + Name + Introduction
========================================= */

const PLACEHOLDER_IMG = "images/talent-placeholder.svg";

const CATEGORY_IMAGES = {
  Poet: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=80",
  Writer: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
  Novelist: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80",
  Playwright: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=900&q=80",
  Scholar: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80",
  "Folk Poet": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80",
  "Short Story Writer": "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
  Translator: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=900&q=80"
};

const DEFAULT_IMG = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80";

function getFallbackImage(person) {
  const tags = person.tags || [];
  for (const t of tags) if (CATEGORY_IMAGES[t]) return CATEGORY_IMAGES[t];
  return DEFAULT_IMG;
}

function renderTalentCard(person) {
  const card = document.createElement("article");
  card.className = "talent-card";

  /* Media (poster crop) */
  const media = document.createElement("div");
  media.className = "talent-card__media";

  const frame = document.createElement("div");
  frame.className = "poster-frame";

  const img = document.createElement("img");
  img.className = person.image ? "poster" : "";
  img.src = person.image || getFallbackImage(person);
  img.alt = person.name || "Literary personality";
  img.loading = "lazy";
  img.onerror = function () {
    if (!this.src.endsWith("talent-placeholder.svg")) {
      this.src = PLACEHOLDER_IMG;
      this.classList.remove("poster");
    }
  };

  frame.appendChild(img);
  media.appendChild(frame);

  /* Content: Name + Introduction only */
  const content = document.createElement("div");
  content.className = "talent-card__content";

  const name = document.createElement("h3");
  name.textContent = person.name || "Name unavailable";

  const bio = document.createElement("p");
  bio.className = "talent-card__bio";
  bio.textContent = person.bio || "Literary personality of Sindh.";

  content.append(name, bio);
  card.append(media, content);

  return card;
}

function renderTalentCards(profiles, container) {
  if (!container) return;
  container.innerHTML = "";

  if (!Array.isArray(profiles) || profiles.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No Personalities Found</h3>
        <p>Try a different search or filter.</p>
      </div>`;
    return;
  }

  profiles.forEach(p => container.appendChild(renderTalentCard(p)));
}
