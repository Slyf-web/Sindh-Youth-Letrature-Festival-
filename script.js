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

    const filteredTalents = const talentProfiles = [
  {
    id: 1,
    name: "Shakeel Ahmed",
    city: "Mehrabpur",
    region: "sindh",
    category: "poet",
    categoryLabel: "Young Poet & Short Story Writer",
    description: "Sindhi poet, short story writer and photographer. Author of the poetry collection Udas Raagi, Khamosh Saaz, published in 2017.",
    source: "https://sindhcourier.com/contemporary-sindhi-poetry-o-my-beloved/",
    status: "reported"
  },
  {
    id: 2,
    name: "Waheed Ghahi",
    city: "Hyderabad",
    region: "sindh",
    category: "poet",
    categoryLabel: "Young Sindhi Poet",
    description: "Sindhi poet and author of Khamareel Khuwab, a poetry collection launched at the Sindhi Language Authority in May 2026.",
    source: "https://www.urdupoint.com/en/pakistan/launching-ceremony-of-poetry-book-held-at-sin-2186325.html",
    status: "reported"
  },
  {
    id: 3,
    name: "Ahmad Ali Soomro",
    city: "Larkana",
    region: "sindh",
    category: "researcher",
    categoryLabel: "Young Researcher & Author",
    description: "Sindhi researcher and author of Olhando Phital Naro, a research book documenting the history of a dried-up western stream.",
    source: "https://www.dawn.com/news/1986439/young-researchers-book-on-dried-up-western-stream-launched",
    status: "reported"
  },
  {
    id: 4,
    name: "Aisha Khan",
    city: "Hyderabad",
    region: "sindh",
    category: "writer",
    categoryLabel: "Young Poet & Emerging Writer",
    description: "English-language poet and emerging writer based in Hyderabad. Holds a BS in English Linguistics from the University of Sindh and has published poems and essays.",
    source: "https://sindhcourier.com/the-adieu-poetry-from-hyderabad-sindh/",
    status: "reported"
  },
  {
    id: 5,
    name: "Tahreem Fatima Zehra",
    city: "Karachi",
    region: "sindh",
    category: "poet",
    categoryLabel: "Young Poet",
    description: "A 15-year-old poet from Karachi with an interest in English literature. Her poetry has been featured by Sindh Courier.",
    source: "https://sindhcourier.com/a-golden-harmony-poetry-from-sindh/",
    status: "reported"
  },
  {
    id: 6,
    name: "Jamshed Hasrat Rind",
    city: "Thari Mirwah",
    region: "sindh",
    category: "writer",
    categoryLabel: "Young Multilingual Writer & Poet",
    description: "Reportedly born in 2006 in Thari Mirwah, Khairpur district. Writes in Urdu, Sindhi, Saraiki and English. His literary work includes poetry and fiction.",
    source: "https://en.everybodywiki.com/Jamshed_Hasrat_Rind",
    status: "unverified"
  },
  {
    id: 7,
    name: "Ahmed Shakir Gaincho",
    city: "Mehar",
    region: "sindh",
    category: "poet",
    categoryLabel: "Sindhi Poet & Writer",
    description: "Reportedly born in 1997, with literary contributions in Sindhi poetry and prose. His work has appeared in Sindhi magazines and newspapers.",
    source: "https://azizkingrani.wordpress.com/2014/12/18/poets-and-writers/",
    status: "unverified"
  },
  {
    id: 8,
    name: "Sajjad Yousif Soomro",
    city: "Phulji Station",
    region: "sindh",
    category: "poet",
    categoryLabel: "Poet & Sindhi Literature Graduate",
    description: "Reportedly born in 1995. Writes Sindhi poetry and has a postgraduate degree in Sindhi Literature from the University of Sindh. Has also contributed to literary compilations.",
    source: "https://azizkingrani.wordpress.com/2014/12/18/poets-and-writers/",
    status: "unverified"
  },
  {
    id: 9,
    name: "Farooque Khoso",
    city: "Johi",
    region: "sindh",
    category: "researcher",
    categoryLabel: "Writer, Educationist & Researcher",
    description: "Reportedly born in 1996 in Johi, Dadu. Has a biomedical engineering background and has written articles on health, education and social issues.",
    source: "https://azizkingrani.wordpress.com/2014/12/18/poets-and-writers/",
    status: "unverified"
  },
  {
    id: 10,
    name: "Ghulam Shabir Lashari",
    city: "Wahi Pandhi",
    region: "sindh",
    category: "poet",
    categoryLabel: "Poet, Singer & Journalist",
    description: "Sindhi poet, singer and journalist from the Dadu region. His poetry has appeared in newspapers and literary periodicals.",
    source: "https://azizkingrani.wordpress.com/2014/12/18/poets-and-writers/",
    status: "unverified"
  },
  {
    id: 11,
    name: "Aqil Kalhoro",
    city: "Hyderabad",
    region: "sindh",
    category: "poet",
    categoryLabel: "Young Poet",
    description: "Identified as a young poet in a Sindhi Adabi Sangat literary session reported in May 2026.",
    source: "https://www.urdupoint.com/en/pakistan/sindhi-adabi-sangat-hosts-session-on-ghazal-2180725.html",
    status: "reported"
  },
  {
    id: 12,
    name: "Mustajab Zahra Khoso",
    city: "Tandojam",
    region: "sindh",
    category: "writer",
    categoryLabel: "Sindhi & English Writer",
    description: "Writer from Tandojam with an academic background in Physics and Political Science. Has published Sindhi writings in the daily Kawish and writes on contemporary subjects.",
    source: "https://sindhcourier.com/sindhi-women-in-the-field-of-literature/",
    status: "unverified"
  },
  {
    id: 13,
    name: "Pirah Rasheed",
    city: "Sindh",
    region: "sindh",
    category: "writer",
    categoryLabel: "Young Sindhi Poet & Writer",
    description: "Reported as a young Sindhi woman writer whose poetry and articles have appeared in Sindhi newspapers including Koshish and Kawish. Also participated in university literary activities.",
    source: "https://storifya.com/meet-pirah-rasheed/",
    status: "unverified"
  },
  {
    id: 14,
    name: "Jeem Abbasi",
    city: "Sindh",
    region: "sindh",
    category: "fiction",
    categoryLabel: "Emerging Fiction Writer",
    description: "Described as an emerging young writer with work in Sindhi novels and short stories. His book Raqs Nama was discussed in a literary review.",
    source: "https://www.thenews.com.pk/print/921738-on-the-ayaz-melo",
    status: "unverified"
  },
  {
    id: 15,
    name: "Dadan Saqlain Lashari",
    city: "Sindh",
    region: "sindh",
    category: "poet",
    categoryLabel: "Sindhi Poet & Literary Writer",
    description: "Author of the debut Sindhi poetry collection Mitti Jo Maktab. Also associated with literary criticism and magazine editing. Current youth eligibility has not been established.",
    source: "https://www.dawn.com/news/1763766/poetry-a-poet-of-the-earth",
    status: "unverified"
  }
]; => {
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
const talentProfiles = [
  // Young Voices
  // Verified young writers and poets

  // Sindh Literature
  // Senior and established literary figures
];
