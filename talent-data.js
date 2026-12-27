/* =========================================
   SYLF — LITERARY PERSONALITIES DATABASE
   No images (CSS pattern fallback)
========================================= */

const youngLiteraryFigures = [
  {name:"Waheed Ghahi", tags:["Poet"], generation:"young", image:"", bio:"Author of Khamareel Khuwab — a fresh voice in contemporary Sindhi ghazal.", location:"Asan Region, Sindh"},
  {name:"Fayaz Jatoi", tags:["Poet","Writer"], generation:"young", image:"", bio:"A contemporary Sindhi poet and prose writer representing the new generation.", location:"Sindh, Pakistan"},
  {name:"Zamin Ali Qais", tags:["Poet","Writer"], generation:"young", image:"", bio:"A young Sindhi poet, writer and actor. Founder of Creative Youth Community.", location:"Nawabshah, Sindh"},
  {name:"Amjad Mirani", tags:["Folk Poet"], generation:"young", image:"", bio:"A young Sindhi lyricist and vocalist bringing Sindhi poetry into contemporary music.", location:"Larkana, Sindh"},
  {name:"Masum Sahil", tags:["Poet","Translator"], generation:"young", image:"", bio:"A Sindhi poet, translator and font developer — Pakistan's youngest Sindhi font maker.", location:"Chachro, Tharparkar"},
  {name:"Sham Bai", tags:["Folk Poet"], generation:"young", image:"", bio:"An 18-year-old folk poet and musician turning climate grief into song.", location:"Rural Sindh"},
  {name:"Lareb Soomro", tags:["Novelist"], generation:"young", image:"", bio:"The youngest published author from Sindh — wrote her first novel at 15.", location:"Larkana, Sindh"},
  {name:"Azhar Noonari", tags:["Writer","Translator"], generation:"young", image:"", bio:"A Sindhi fiction writer and translator known for Black Bird in a White Cage.", location:"Sindh, Pakistan"},
  {name:"Khusboo Baloch", tags:["Short Story Writer"], generation:"young", image:"", bio:"A young Sindhi fiction writer whose stories explore social realities.", location:"Johi, Dadu"},
  {name:"Owais Sagar Soomro", tags:["Poet","Translator"], generation:"young", image:"", bio:"A multilingual Sindhi writer experimenting with ghazal, waee and haiku.", location:"Khairpur Mirs, Sindh"}
];

const seniorLiteraryFigures = [
  {name:"Shah Abdul Latif Bhittai", tags:["Poet"], generation:"senior", image:"", bio:"The greatest classical poet of Sindhi literature and author of Shah Jo Risalo.", location:"Bhit Shah, Sindh"},
  {name:"Sachal Sarmast", tags:["Poet"], generation:"senior", image:"", bio:"One of Sindh's greatest mystical poets, celebrated for his poetry of divine love.", location:"Daraza, Sindh"},
  {name:"Shaikh Ayaz", tags:["Poet","Writer"], generation:"senior", image:"", bio:"A revolutionary figure in modern Sindhi poetry.", location:"Shikarpur, Sindh"},
  {name:"Jamal Abro", tags:["Short Story Writer","Writer"], generation:"senior", image:"", bio:"A pioneering Sindhi short-story writer whose Pishoo Pasha is a landmark.", location:"Sindh, Pakistan"},
  {name:"Imdad Hussaini", tags:["Poet","Scholar"], generation:"senior", image:"", bio:"A distinguished Sindhi poet who reimagined the haiku for Sindhi literature.", location:"Sindh, Pakistan"},
  {name:"Amar Jaleel", tags:["Writer"], generation:"senior", image:"", bio:"A Sindhi fiction writer and columnist influenced by Sufi philosophy.", location:"Rohri, Sindh"},
  {name:"Amar Sindhu", tags:["Poet","Scholar"], generation:"senior", image:"", bio:"A prominent feminist voice, poet and academic in Sindh.", location:"Jamshoro, Sindh"},
  {name:"Noor-ul-Huda Shah", tags:["Writer","Playwright"], generation:"senior", image:"", bio:"A leading Sindhi short-story and drama writer.", location:"Sindh, Pakistan"},
  {name:"Attiya Dawood", tags:["Poet","Writer"], generation:"senior", image:"", bio:"A celebrated Sindhi feminist poet and writer.", location:"Sindh, Pakistan"},
  {name:"Adal Soomro", tags:["Poet","Scholar"], generation:"senior", image:"", bio:"A prominent Sindhi poet and academic known for poetry, prose and children's literature.", location:"Khairpur, Sindh"},
  {name:"Arfana Mallah", tags:["Writer","Scholar"], generation:"senior", image:"", bio:"A Sindhi writer, academic and human rights activist.", location:"Sindh, Pakistan"},
  {name:"Nafeesa Hoodbhoy", tags:["Writer","Scholar"], generation:"senior", image:"", bio:"A writer and women's rights activist.", location:"Sindh, Pakistan"},
  {name:"Dr Nukhbah Taj Langah", tags:["Scholar","Writer"], generation:"senior", image:"", bio:"An academic, researcher and literary scholar.", location:"Sindh, Pakistan"},
  {name:"Akbar Zaidi", tags:["Scholar","Writer"], generation:"senior", image:"", bio:"A renowned scholar, political economist and columnist.", location:"Karachi, Sindh"},
  {name:"Dr Fayaz Latif", tags:["Scholar","Poet"], generation:"senior", image:"", bio:"A Sindhi scholar and poet.", location:"Sindh, Pakistan"},
  {name:"Prof Abdul Majeed Chandio", tags:["Scholar","Writer"], generation:"senior", image:"", bio:"A professor, scholar and Sindhi literary figure.", location:"Sindh, Pakistan"},
  {name:"Dr Parveen Moosa", tags:["Scholar","Writer"], generation:"senior", image:"", bio:"A scholar and literary figure.", location:"Sindh, Pakistan"},
  {name:"Naseer Memon", tags:["Writer","Scholar"], generation:"senior", image:"", bio:"A Sindhi writer and columnist.", location:"Sindh, Pakistan"},
  {name:"Fazil Jamili", tags:["Poet","Writer"], generation:"senior", image:"", bio:"A Sindhi poet and journalist.", location:"Sindh, Pakistan"},
  {name:"Riazat Buriro", tags:["Poet","Scholar"], generation:"senior", image:"", bio:"A Sindhi poet and scholar.", location:"Sindh, Pakistan"},
  {name:"Jami Chandio", tags:["Poet","Writer"], generation:"senior", image:"", bio:"A Sindhi poet and writer.", location:"Sindh, Pakistan"},
  {name:"Dr Ishaq Samejo", tags:["Scholar","Poet"], generation:"senior", image:"", bio:"A Sindhi scholar, poet and academic.", location:"Jamshoro, Sindh"}
];

const allLiteraryFigures = [
  ...youngLiteraryFigures,
  ...seniorLiteraryFigures
];

window.SYLF_DATA = {
  young: youngLiteraryFigures,
  senior: seniorLiteraryFigures,
  all: allLiteraryFigures
};
