/* =========================================
   SYLF – LITERARY PERSONALITIES DATABASE
   Young & Emerging / Senior & Established
========================================= */

const youngLiteraryFigures = [

  {
    name: "Zamin Ali Qais",
    category: "Young Poet & Writer",
    generation: "young",
    birth: "2006",
    bio: "A young Sindhi poet, writer and actor. Founder of Creative Youth Community and co-founder of Katha Autobiography Academy.",
    image: "",
    location: "Nawabshah, Sindh"
  },

  {
    name: "Amjad Mirani",
    category: "Lyricist & Vocalist",
    generation: "young",
    birth: "2004",
    bio: "A young Sindhi lyricist and vocalist bringing Sindhi poetry and folk storytelling into contemporary music.",
    image: "",
    location: "Larkana, Sindh"
  },

  {
    name: "Masum Sahil",
    category: "Poet & Font Developer",
    generation: "young",
    birth: "2002",
    bio: "A Sindhi poet, translator and font developer contributing to digital preservation of the Sindhi language.",
    image: "",
    location: "Chachro, Tharparkar"
  },

  {
    name: "Fayaz Jatoi",
    category: "Poet & Prose Writer",
    generation: "young",
    birth: "1991",
    bio: "A contemporary Sindhi poet and prose writer representing the new generation of Sindhi literature.",
    image: "",
    location: "Sindh, Pakistan"
  },

  {
    name: "Dadan Saqlain Lashari",
    category: "Poet & Literary Critic",
    generation: "young",
    birth: "1988",
    bio: "Author of Mitti Jo Maktab. His poetry addresses poverty, injustice and contemporary social realities.",
    image: "",
    location: "Qambar, Sindh"
  },

  {
    name: "Owais Sagar Soomro",
    category: "Poet & Translator",
    generation: "young",
    birth: "1994",
    bio: "A multilingual Sindhi literary writer experimenting with ghazal, waee, bait, haiku and prose poetry.",
    image: "",
    location: "Khairpur Mirs, Sindh"
  },

  {
    name: "Khusboo Baloch",
    category: "Short Story Writer",
    generation: "young",
    bio: "A young Sindhi fiction writer whose collection Samaj Ain Sachai explores social realities.",
    image: "",
    location: "Johi, Dadu"
  },

  {
    name: "Azhar Noonari",
    category: "Fiction Writer & Translator",
    generation: "young",
    bio: "A Sindhi fiction writer and translator known for Black Bird in a White Cage and The Stranger.",
    image: "",
    location: "Sindh, Pakistan"
  },

  {
    name: "Pirah Rasheed",
    category: "Poet & Columnist",
    generation: "young",
    bio: "A Sindhi and English poet, columnist and entrepreneur.",
    image: "",
    location: "Thul, Jacobabad"
  },

  {
    name: "Waheed Ghahi",
    category: "Ghazal Poet",
    generation: "young",
    bio: "Author of Khamareel Khuwab, bringing a fresh sensibility to contemporary Sindhi ghazal.",
    image: "",
    location: "Asan Region, Sindh"
  }

];


/* =========================================
   SENIOR & ESTABLISHED PERSONALITIES
========================================= */

const seniorLiteraryFigures = [

  {
    name: "Shah Abdul Latif Bhittai",
    category: "Classical Sufi Poet",
    generation: "senior",
    birth: "1689",
    death: "1752",
    bio: "The greatest classical poet of Sindhi literature and author of Shah Jo Risalo.",
    image: "",
    location: "Bhit Shah, Sindh"
  },

  {
    name: "Sachal Sarmast",
    category: "Sufi Poet",
    generation: "senior",
    birth: "1739",
    death: "1827",
    bio: "One of Sindh's greatest mystical poets, celebrated for his poetry of divine love and spiritual freedom.",
    image: "",
    location: "Daraza, Sindh"
  },

  {
    name: "Shaikh Ayaz",
    category: "Modern Poet & Writer",
    generation: "senior",
    birth: "1923",
    death: "1997",
    bio: "A revolutionary figure in modern Sindhi poetry who introduced new literary trends and social consciousness.",
    image: "",
    location: "Shikarpur, Sindh"
  },

  {
    name: "Ghulam Rabbani Agro",
    category: "Short Story Writer",
    generation: "senior",
    birth: "1933",
    death: "2010",
    bio: "A pioneer of modern Sindhi short fiction and an important literary intellectual.",
    image: "",
    location: "Naushehro Feroze"
  },

  {
    name: "Noor-ul-Huda Shah",
    category: "Writer & Dramatist",
    generation: "senior",
    bio: "A leading Sindhi short-story and drama writer known for powerful social narratives.",
    image: "",
    location: "Sindh, Pakistan"
  },

  {
    name: "Mahtab Mehboob",
    category: "Short Story Writer",
    generation: "senior",
    bio: "An influential Sindhi short-story writer whose literary career began in the early 1960s.",
    image: "",
    location: "Sindh, Pakistan"
  },

  {
    name: "Dr. Muhammad Ishaq Samejo",
    category: "Poet, Critic & Academic",
    generation: "senior",
    bio: "A Sindhi scholar, poet and academic with extensive contributions to Sindhi language and literature.",
    image: "",
    location: "Jamshoro, Sindh"
  },

  {
    name: "Adal Soomro",
    category: "Poet & Academic",
    generation: "senior",
    birth: "1955",
    bio: "A prominent Sindhi poet and academic known for poetry, prose and children's literature.",
    image: "",
    location: "Khairpur, Sindh"
  },

  {
    name: "Hassan Dars",
    category: "Poet",
    generation: "senior",
    bio: "A celebrated Sindhi poet whose verses portray rural life, nature and the landscape of Sindh.",
    image: "",
    location: "Sindh, Pakistan"
  },

  {
    name: "Siraj-ul-Haq Memon",
    category: "Writer & Linguist",
    generation: "senior",
    bio: "A multifaceted Sindhi intellectual, journalist, lawyer, writer and linguist.",
    image: "",
    location: "Sindh, Pakistan"
  }

];


/* =========================================
   COMBINED DATABASE
========================================= */

const allLiteraryFigures = [
  ...youngLiteraryFigures,
  ...seniorLiteraryFigures
];


/* =========================================
   RENDER FUNCTIONS
========================================= */

function renderLiteraryDirectory(type = "all") {

  const container = document.getElementById("talent-container");

  if (!container) {
    console.error("Talent container not found!");
    return;
  }

  let profiles = allLiteraryFigures;

  if (type === "young") {
    profiles = youngLiteraryFigures;
  }

  if (type === "senior") {
    profiles = seniorLiteraryFigures;
  }

  container.innerHTML = "";

  profiles.forEach(person => {
    container.appendChild(renderTalentCard(person));
  });

}


/* =========================================
   INITIAL LOAD
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderLiteraryDirectory("all");
});
