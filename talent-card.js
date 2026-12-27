/* =========================================
   SYLF — TALENT CARD RENDERER
   CSS pattern only — no images
   Sirf Naam + Introduction
========================================= */

function renderTalentCard(person) {
  const card = document.createElement("article");
  card.className = "talent-card";

  /* Media — CSS pattern (no image) */
  const media = document.createElement("div");
  media.className = "talent-card__media";

  /* Content — Name + Introduction */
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
