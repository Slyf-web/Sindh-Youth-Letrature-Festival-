/* =========================================
   SYLF — TALENT CARD (Themed images + icons)
========================================= */

const PLACEHOLDER_IMG = "images/talent-placeholder.svg";

/* ── Category → Real photo + SVG icon ── */
const CATEGORY_THEMES = {

  "Poet": {
    // Mushaira / poetry gathering (real photo)
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>`
  },

  "Writer": {
    // Pen on paper (real photo)
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`
  },

  "Novelist": {
    // Stack of books (real photo)
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`
  },

  "Playwright": {
    // Theatre stage (real photo)
    image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=800&q=80",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8s2-4 5-4 5 4 5 4"/><path d="M12 8s2-4 5-4 5 4 5 4"/><path d="M2 8v5a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V8"/></svg>`
  },

  "Short Story Writer": {
    // Open book (real photo)
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`
  },

  "Scholar": {
    // Library / study (real photo)
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`
  },

  "Translator": {
    // Book with pen (real photo)
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=800&q=80",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
  },

  "Folk Poet": {
    // Folk music / performance (real photo)
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`
  }
};

/* ── Default fallback ── */
const DEFAULT_THEME = {
  image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
  icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`
};

/* ── Pick theme based on tags / category ── */
function getTheme(person) {
  const tags = person.tags || [];

  // 1) Try tags first
  for (const tag of tags) {
    if (CATEGORY_THEMES[tag]) return CATEGORY_THEMES[tag];
  }

  // 2) Try category text
  if (person.category) {
    for (const key of Object.keys(CATEGORY_THEMES)) {
      if (person.category.toLowerCase().includes(key.toLowerCase())) {
        return CATEGORY_THEMES[key];
      }
    }
  }

  // 3) Fallback
  return DEFAULT_THEME;
}

/* ── Render one card ── */
function renderTalentCard(person) {
  const theme = getTheme(person);

  const card = document.createElement("article");
  card.className = "talent-card";

  /* Media */
  const media = document.createElement("div");
  media.className = "talent-card__media";

  const img = document.createElement("img");
  img.className = "talent-card__image";
  img.src = person.image || theme.image;
  img.alt = person.name ? `${person.name} — ${person.category || "literary personality"}` : "Literary personality";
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

  /* Content */
  const content = document.createElement("div");
  content.className = "talent-card__content";

  // Role with icon
  const role = document.createElement("span");
  role.className = "talent-card__role";
  role.innerHTML = `<span class="role-icon">${theme.icon}</span><span>${person.category || "Literary Personality"}</span>`;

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

/* ── Render list ── */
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
