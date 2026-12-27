/* =========================================
   SYLF — TALENT CARD (Real Literary & Crowd Photos)
   No red letter boxes, no giant mic, no red numbers
========================================= */

const PLACEHOLDER_IMG = "images/talent-placeholder.svg";

/* Curated real photographs: Sindhi/desi mushairas, crowds, books, pen, folk music */
const LITERARY_PHOTOS = {
  crowd: [
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80", // audience/crowd
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80", // gathering lights
    "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=900&q=80", // crowd event
    "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80"  // conference audience
  ],
  mushaira: [
    "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=80", // stage speaker
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80", // event stage
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80"  // hall audience
  ],
  books: [
    "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80", // open book
    "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80", // stack books
    "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80"  // library shelves
  ],
  pen: [
    "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80", // writing pen
    "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=900&q=80", // journal pen
    "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=80"  // study desk
  ],
  folk: [
    "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80", // live music (cropped clean)
    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80", // concert crowd
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80"  // community group
  ]
};

/* Small clean inline icons (no red boxes) */
const ICONS = {
  Poet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/></svg>`,
  Writer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>`,
  Novelist: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  Playwright: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 8s2-4 5-4 5 4 5 4"/><path d="M12 8s2-4 5-4 5 4 5 4"/><path d="M2 8v5a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V8"/></svg>`,
  Scholar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  Translator: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10"/></svg>`,
  Folk: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`
};

function pickPhoto(person, index) {
  if (person.image && person.image.trim() !== "") return person.image;
  const tags = person.tags || [];
  const cat = (person.category || "").toLowerCase();

  // Deterministic bucket by category, rotated by index so crowd doesn't see same photo
  if (cat.includes("folk") || tags.includes("Folk Poet")) {
    return LITERARY_PHOTOS.folk[index % LITERARY_PHOTOS.folk.length];
  }
  if (cat.includes("novel") || cat.includes("book") || tags.includes("Novelist")) {
    return LITERARY_PHOTOS.books[index % LITERARY_PHOTOS.books.length];
  }
  if (cat.includes("play") || tags.includes("Playwright")) {
    return LITERARY_PHOTOS.mushaira[index % LITERARY_PHOTOS.mushaira.length];
  }
  if (cat.includes("poet") || tags.includes("Poet")) {
    // Alternate between mushairas & sindhi crowd gatherings
    const pool = index % 2 === 0 ? LITERARY_PHOTOS.mushaira : LITERARY_PHOTOS.crowd;
    return pool[index % pool.length];
  }
  if (cat.includes("writer") || tags.includes("Writer")) {
    return LITERARY_PHOTOS.pen[index % LITERARY_PHOTOS.pen.length];
  }
  // Scholar/Translator/Default → crowd/book
  const pool = index % 2 === 0 ? LITERARY_PHOTOS.books : LITERARY_PHOTOS.crowd;
  return pool[index % pool.length];
}

function pickIcon(person) {
  const cat = (person.category || "").toLowerCase();
  const tags = person.tags || [];
  if (tags.includes("Poet") || cat.includes("poet")) return ICONS.Poet;
  if (tags.includes("Novelist") || cat.includes("novel")) return ICONS.Novelist;
  if (tags.includes("Playwright") || cat.includes("play")) return ICONS.Playwright;
  if (tags.includes("Folk Poet") || cat.includes("folk")) return ICONS.Folk;
  if (tags.includes("Scholar") || cat.includes("scholar")) return ICONS.Scholar;
  if (tags.includes("Translator") || cat.includes("translat")) return ICONS.Translator;
  return ICONS.Writer;
}

let cardIndex = 0;

function renderTalentCard(person) {
  const i = cardIndex++;
  const photo = pickPhoto(person, i);
  const icon = pickIcon(person);

  const card = document.createElement("article");
  card.className = "talent-card";

  const media = document.createElement("div");
  media.className = "talent-card__media";

  const img = document.createElement("img");
  img.className = "talent-card__image";
  img.src = photo;
  img.alt = person.name || "Sindhi literary gathering";
  img.loading = "lazy";
  img.onerror = function () {
    if (!this.src.endsWith("talent-placeholder.svg")) this.src = PLACEHOLDER_IMG;
  };

  media.append(img);

  const content = document.createElement("div");
  content.className = "talent-card__content";

  const role = document.createElement("span");
  role.className = "talent-card__role";
  role.innerHTML = `<span class="role-icon">${icon}</span><span>${person.category || "Literary Personality"}</span>`;

  const name = document.createElement("h3");
  name.textContent = person.name || "Name unavailable";

  const location = document.createElement("div");
  location.className = "talent-card__location";
  location.textContent = person.location || "Sindh, Pakistan";

  const bio = document.createElement("p");
  bio.className = "talent-card__bio";
  bio.textContent = person.bio || "";

  const tagsWrap = document.createElement("div");
  tagsWrap.className = "talent-card__tags";
  (person.tags || []).forEach(tag => {
    const t = document.createElement("span");
    t.className = "talent-tag";
    t.textContent = tag;
    tagsWrap.appendChild(t);
  });

  const link = document.createElement("a");
  link.className = "talent-card__link";
  link.href = `https://www.google.com/search?q=${encodeURIComponent(person.name + " Sindhi " + (person.tags?.[0] || "writer"))}`;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "View Profile →";

  content.append(role, name, location, bio, tagsWrap, link);
  card.append(media, content);
  return card;
}

function renderTalentCards(profiles, container) {
  if (!container) return;
  cardIndex = 0; // reset rotation on each filter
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
