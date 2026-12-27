/* =========================================
   SYLF — TALENT CARD RENDERER
========================================= */

const PLACEHOLDER_IMG = "images/talent-placeholder.svg";

function getInitials(name) {
  return name.split(/\s+/).slice(0, 2).map(w => w[0] || "").join("").toUpperCase();
}

function renderTalentCard(person) {
  const card = document.createElement("article");
  card.className = "talent-card";

  // Media
  const media = document.createElement("div");
  media.className = "talent-card__media";

  const img = document.createElement("img");
  img.className = "talent-card__image";
  img.src = person.image || PLACEHOLDER_IMG;
  img.alt = person.name || "Literary personality";
  img.loading = "lazy";
  img.onerror = function () {
    if (!this.src.endsWith("talent-placeholder.svg")) {
      this.src = PLACEHOLDER_IMG;
    }
  };

  const badge = document.createElement("span");
  badge.className = "talent-card__badge";
  badge.textContent = person.generation === "young" ? "Young Voice" : "Sindh Literature";

  media.append(img, badge);

  // Content
  const content = document.createElement("div");
  content.className = "talent-card__content";

  const role = document.createElement("span");
  role.className = "talent-card__role";
  role.textContent = person.category || "Literary Personality";

  const name = document.createElement("h3");
  name.textContent = person.name || "Name unavailable";

  const location = document.createElement("div");
  location.className = "talent-card__location";
  location.textContent = person.location || "Sindh, Pakistan";

  const bio = document.createElement("p");
  bio.className = "talent-card__bio";
  bio.textContent = person.bio || "";

  // Tags
  const tagsWrap = document.createElement("div");
  tagsWrap.className = "talent-card__tags";
  (person.tags || []).forEach(tag => {
    const t = document.createElement("span");
    t.className = "talent-tag";
    t.textContent = tag;
    tagsWrap.appendChild(t);
  });

  // Link
  const link = document.createElement("a");
  link.className = "talent-card__link";
  link.href = `https://www.google.com/search?q=${encodeURIComponent(person.name + " Sindhi " + (person.tags?.[0] || "writer"))}`;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Learn More →";

  content.append(role, name, location, bio, tagsWrap, link);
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
      </div>
    `;
    return;
  }

  profiles.forEach(person => {
    container.appendChild(renderTalentCard(person));
  });
}
