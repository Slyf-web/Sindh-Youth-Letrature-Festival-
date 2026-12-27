/* =========================================
   SYLF — LITERARY PERSONALITIES DATABASE
   Young Voices + Sindh Literature
   Categories: Poet, Writer, Novelist, Playwright, Scholar, Translator, Folk Poet, Short Story Writer
========================================= */

const youngLiteraryFigures = [
  {name:"Waheed Ghahi", category:"Ghazal Poet", tags:["Poet"], generation:"young", bio:"Author of Khamareel Khuwab, bringing a fresh sensibility to contemporary Sindhi ghazal.", location:"Asan Region, Sindh"},
  {name:"Fayaz Jatoi", category:"Poet & Prose Writer", tags:["Poet","Writer"], generation:"young", bio:"A contemporary Sindhi poet and prose writer representing the new generation of Sindhi literature.", location:"Sindh, Pakistan"},
  {name:"Zamin Ali Qais", category:"Young Poet & Writer", tags:["Poet","Writer"], generation:"young", bio:"A young Sindhi poet, writer and actor. Founder of Creative Youth Community.", location:"Nawabshah, Sindh"},
  {name:"Amjad Mirani", category:"Lyricist & Vocalist", tags:["Folk Poet","Writer"], generation:"young", bio:"A young Sindhi lyricist and vocalist bringing Sindhi poetry and folk storytelling into contemporary music.", location:"Larkana, Sindh"},
  {name:"Masum Sahil", category:"Poet & Font Developer", tags:["Poet","Translator"], generation:"young", bio:"A Sindhi poet, translator and font developer contributing to digital preservation of the Sindhi language.", location:"Chachro, Tharparkar"},
  {name:"Sham Bai", category:"Folk Poet & Musician", tags:["Folk Poet"], generation:"young", bio:"An 18-year-old folk poet and musician using her voice to turn climate grief into song.", location:"Rural Sindh"},
  {name:"Lareb Soomro", category:"Novelist", tags:["Novelist","Writer"], generation:"young", bio:"The youngest published author from Sindh, having written her first novel at age 15.", location:"Larkana, Sindh"},
  {name:"Sohail Ahmed Chandio", category:"Young Author", tags:["Writer"], generation:"young", bio:"Author of Never Give Up, writing poetry that reflects the beauty of Sindh.", location:"Moro, Sindh"},
  {name:"Urooj Fatima", category:"Rapper & Activist", tags:["Folk Poet"], generation:"young", bio:"An activist and rapper from Jhuddo using music for climate advocacy.", location:"Jhuddo, Sindh"},
  {name:"Musawar Mangi", category:"Emerging Literary Voice", tags:["Poet"], generation:"young", bio:"A young Sindhi poet and author speaking forcefully about the state of the Sindhi language.", location:"Sindh, Pakistan"},
  {name:"Babar Mangi", category:"Hip-Hop Artist", tags:["Folk Poet"], generation:"young", bio:"A Sindhi hip-hop artist and cultural advocate blending traditional themes with contemporary music.", location:"Sindh, Pakistan"},
  {name:"Dua Batool", category:"Young Poet", tags:["Poet"], generation:"young", bio:"A student poet from Begum Nusrat Bhutto Women University.", location:"Sukkur, Sindh"},
  {name:"Hadia Ali", category:"Young Poet", tags:["Poet"], generation:"young", bio:"A student poet from Begum Nusrat Bhutto Women University.", location:"Sukkur, Sindh"},
  {name:"Syeda Ariba Batool", category:"Young Poet", tags:["Poet"], generation:"young", bio:"A student poet from BNBWU performing at literary gatherings.", location:"Sukkur, Sindh"},
  {name:"Ume Laila Jaffri", category:"Young Poet", tags:["Poet"], generation:"young", bio:"A student poet from BNBWU contributing to young Sindhi voices.", location:"Sukkur, Sindh"},
  {name:"Syeda Farhuj Fatima", category:"Young Poet", tags:["Poet"], generation:"young", bio:"A student poet from BNBWU contributing to young Sindhi voices.", location:"Sukkur, Sindh"},
  {name:"Khusboo Baloch", category:"Short Story Writer", tags:["Short Story Writer","Writer"], generation:"young", bio:"A young Sindhi fiction writer whose collection Samaj Ain Sachai explores social realities.", location:"Johi, Dadu"},
  {name:"Pirah Rasheed", category:"Poet & Columnist", tags:["Poet","Writer"], generation:"young", bio:"A Sindhi and English poet, columnist and entrepreneur.", location:"Thul, Jacobabad"},
  {name:"Azhar Noonari", category:"Fiction Writer & Translator", tags:["Writer","Translator"], generation:"young", bio:"A Sindhi fiction writer and translator known for Black Bird in a White Cage.", location:"Sindh, Pakistan"},
  {name:"Erum Zehra", category:"Writer & Poet", tags:["Writer","Poet","Novelist"], generation:"young", bio:"A Sindhi and Urdu poet, novelist, short-story writer, and columnist.", location:"Karachi, Sindh"},
  {name:"Mujeeb Sindhi", category:"Emerging Poet", tags:["Poet"], generation:"young", bio:"A young Sindhi poet active in Sindhi Adabi Sangat gatherings.", location:"Sindh, Pakistan"},
  {name:"Asghar Mehrani", category:"Emerging Poet", tags:["Poet"], generation:"young", bio:"A young Sindhi poet whose ghazals are presented at literary gatherings.", location:"Sindh, Pakistan"},
  {name:"Sikandar Sarwan", category:"Emerging Poet", tags:["Poet"], generation:"young", bio:"A young Sindhi poet presenting kafi poetry at literary gatherings.", location:"Sindh, Pakistan"},
  {name:"Syed Ghafoor Shah Taqvi", category:"Emerging Poet", tags:["Poet"], generation:"young", bio:"A young Sindhi poet presenting ghazals at Sindhi Adabi Sangat.", location:"Sindh, Pakistan"},
  {name:"Mir Muhammad Adil", category:"Writer", tags:["Writer"], generation:"young", bio:"An author of short stories and articles in English, Urdu, and Sindhi.", location:"Karachi, Sindh"},
  {name:"Owais Sagar Soomro", category:"Poet & Translator", tags:["Poet","Translator"], generation:"young", bio:"A multilingual Sindhi literary writer experimenting with ghazal, waee, bait, haiku and prose poetry.", location:"Khairpur Mirs, Sindh"},
  {name:"Dadan Saqlain Lashari", category:"Poet & Literary Critic", tags:["Poet"], generation:"young", bio:"Author of Mitti Jo Maktab. His poetry addresses poverty, injustice and contemporary social realities.", location:"Qambar, Sindh"},
  {name:"Ayaz Ammar", category:"Poet & Writer", tags:["Poet","Writer"], generation:"young", bio:"A Sindhi poet celebrated for taking romantic Sindhi poetry to new heights.", location:"Sujawal, Sindh"},
  {name:"Ahmed Ali Soomro", category:"Researcher", tags:["Scholar"], generation:"young", bio:"A young Sindhi researcher whose work documents historical chapters of Sindh.", location:"Larkana, Sindh"},
  {name:"Yaqoob Kalhoro", category:"Playwright", tags:["Playwright"], generation:"young", bio:"A contemporary Sindhi playwright whose comedy dramas engage young audiences.", location:"Sindh, Pakistan"},
  {name:"Mahesh Khilwani", category:"Theatre Writer", tags:["Playwright"], generation:"young", bio:"A well-known Sindhi theatre personality who has scripted numerous plays.", location:"Sindh, Pakistan"},
  {name:"Ahmed Shakir Gaincho", category:"Poet & Writer", tags:["Poet","Writer"], generation:"young", bio:"A Sindhi poet and prose writer contributing since his teens.", location:"Mehar, Dadu"},
  {name:"Abrar Abro", category:"Poet", tags:["Poet"], generation:"young", bio:"Winner of the Shah Abdul Latif Bhittai Award for best poetry collection.", location:"Larkana, Sindh"},
  {name:"Sughar Juman Bhatti", category:"Folk Poet", tags:["Folk Poet"], generation:"young", bio:"A folk poet whose baits reflect the traditional wisdom of Sindh.", location:"Sindh, Pakistan"},
  {name:"Haleema Chandio", category:"Folk Poet", tags:["Folk Poet"], generation:"young", bio:"A Sindhi folk poet preserving oral traditions through baits.", location:"Sindh, Pakistan"},
  {name:"Mehr-un-Nisa Munglo", category:"Folk Poet", tags:["Folk Poet"], generation:"young", bio:"A Sindhi folk poet carrying forward the tradition of women sughars.", location:"Sindh, Pakistan"},
  {name:"Ali Abbas Munglo", category:"Folk Poet", tags:["Folk Poet"], generation:"young", bio:"A Sindhi folk poet preserving the baits and proverbs of Sindh.", location:"Sindh, Pakistan"},
  {name:"Kausar Buriro", category:"Poet", tags:["Poet"], generation:"young", bio:"A Sindhi poet encouraging youth to create about their land and culture.", location:"Khairpur, Sindh"},
  {name:"Murtaza Phal", category:"Poet", tags:["Poet"], generation:"young", bio:"A young Sindhi poet performing at youth literary festivals.", location:"Sindh, Pakistan"},
  {name:"Sajid Jamali", category:"Poet", tags:["Poet"], generation:"young", bio:"A young Sindhi poet performing at youth literary festivals.", location:"Sindh, Pakistan"}
];

/* =========================================
   SENIOR & ESTABLISHED PERSONALITIES
========================================= */

const seniorLiteraryFigures = [
  {name:"Shah Abdul Latif Bhittai", category:"Classical Sufi Poet", tags:["Poet"], generation:"senior", bio:"The greatest classical poet of Sindhi literature and author of Shah Jo Risalo.", location:"Bhit Shah, Sindh"},
  {name:"Sachal Sarmast", category:"Sufi Poet", tags:["Poet"], generation:"senior", bio:"One of Sindh's greatest mystical poets, celebrated for his poetry of divine love and spiritual freedom.", location:"Daraza, Sindh"},
  {name:"Shaikh Ayaz", category:"Modern Poet & Writer", tags:["Poet","Writer"], generation:"senior", bio:"A revolutionary figure in modern Sindhi poetry who introduced new literary trends and social consciousness.", location:"Shikarpur, Sindh"},
  {name:"Hassan Dars", category:"Poet", tags:["Poet"], generation:"senior", bio:"A celebrated Sindhi poet whose verses portray rural life, nature and the landscape of Sindh.", location:"Sindh, Pakistan"},
  {name:"Ayaz Gul", category:"Poet & Writer", tags:["Poet","Writer"], generation:"senior", bio:"A contemporary Sindhi poet recognized by the Pakistan Academy of Letters and Sindhi Language Authority.", location:"Sindh, Pakistan"},
  {name:"Ghulam Rabbani Agro", category:"Writer & Scholar", tags:["Writer","Scholar"], generation:"senior", bio:"A pioneer of modern Sindhi short fiction and an important literary intellectual.", location:"Naushehro Feroze"},
  {name:"Siraj ul Haq Memon", category:"Writer & Linguist", tags:["Writer","Scholar"], generation:"senior", bio:"A multifaceted Sindhi intellectual, journalist, lawyer, writer and linguist.", location:"Sindh, Pakistan"},
  {name:"Abdul Qadir Junejo", category:"Dramatist & Writer", tags:["Playwright","Writer"], generation:"senior", bio:"A renowned dramatist, story writer, and literary figure born in Tharparkar.", location:"Jamshoro, Sindh"},
  {name:"Najam Abbasi", category:"Writer & Novelist", tags:["Writer","Novelist"], generation:"senior", bio:"A social realist writer whose work highlights societal inequalities and injustices.", location:"Sindh, Pakistan"},
  {name:"Mahtab Mehboob", category:"Short Story Writer", tags:["Short Story Writer","Writer"], generation:"senior", bio:"An influential Sindhi short-story writer whose literary career began in the early 1960s.", location:"Sindh, Pakistan"},
  {name:"Noor-ul-Huda Shah", category:"Writer & Dramatist", tags:["Writer","Playwright"], generation:"senior", bio:"A leading Sindhi short-story and drama writer known for powerful social narratives.", location:"Sindh, Pakistan"},
  {name:"Naseer Mirza", category:"Poet & Broadcaster", tags:["Poet","Writer"], generation:"senior", bio:"A Sindhi writer and researcher who has written many books in Sindhi.", location:"Hyderabad, Sindh"},
  {name:"Dr. Fehmida Hussain", category:"Scholar & Linguist", tags:["Scholar","Short Story Writer"], generation:"senior", bio:"A researcher, linguist, teacher and short-story writer whose work brings a liberal-feminist perspective.", location:"Sindh, Pakistan"},
  {name:"Dr. Tehmina Mufti", category:"Academic & Writer", tags:["Scholar","Writer"], generation:"senior", bio:"A distinguished academician, researcher, poet, and creative writer.", location:"Sindh, Pakistan"},
  {name:"Adal Soomro", category:"Poet & Academic", tags:["Poet","Scholar"], generation:"senior", bio:"A prominent Sindhi poet and academic known for poetry, prose and children's literature.", location:"Khairpur, Sindh"},
  {name:"Masroor Pirzado", category:"Poet & Translator", tags:["Poet","Translator"], generation:"senior", bio:"A Sindhi and Urdu poet and translator of Rumi, Neruda and Sheikh Ayaz.", location:"Karachi, Sindh"},
  {name:"Ahmed Ali Sabir Chandio", category:"Poet & Novelist", tags:["Poet","Writer","Novelist"], generation:"senior", bio:"A distinguished Sindhi poet, short-story writer, and novelist.", location:"Larkana, Sindh"},
  {name:"Dr. Akash Ansari", category:"Poet", tags:["Poet"], generation:"senior", bio:"A renowned Sindhi poet whose legacy extended far beyond his immediate circle.", location:"Hyderabad, Sindh"},
  {name:"Jawad Jaffri", category:"Poet", tags:["Poet"], generation:"senior", bio:"A distinguished poet and elder of Sindh's literary circles.", location:"Sindh, Pakistan"},
  {name:"Madhosh Bhutto", category:"Poet & Writer", tags:["Poet","Writer"], generation:"senior", bio:"A poet and literary figure who carries a message for the people of Sindh.", location:"Sindh, Pakistan"},
  {name:"Siddique Soomro", category:"Poet", tags:["Poet"], generation:"senior", bio:"A versatile Sindhi poet who has experimented with the ghazal, the bait, and prose poetry.", location:"Larkana, Sindh"},
  {name:"Naveed Naz Bhatti", category:"Poet", tags:["Poet"], generation:"senior", bio:"An important voice of the modern Sindhi ghazal with a masterly command of the form.", location:"Sindh, Pakistan"},
  {name:"Tariq Alam Abro", category:"Novelist & Playwright", tags:["Novelist","Playwright"], generation:"senior", bio:"A Sindhi novelist and playwright born in Qambar Shahdadkot District.", location:"Qambar, Sindh"},
  {name:"Mazhar Abro", category:"Writer", tags:["Writer","Playwright"], generation:"senior", bio:"A prominent short story writer, novelist, playwright, and poet from Sindh.", location:"Sindh, Pakistan"},
  {name:"Khaleel Khumbar", category:"Poet & Columnist", tags:["Poet","Writer"], generation:"senior", bio:"A contemporary Sindhi poet, columnist, and fiction writer from Tharparkar.", location:"Tharparkar, Sindh"},
  {name:"Akhtar Hafeez", category:"Novelist", tags:["Writer","Novelist"], generation:"senior", bio:"A contemporary Sindhi fiction writer whose novels engage pressing social and political themes.", location:"Hyderabad, Sindh"},
  {name:"Yasir Qazi", category:"Writer & Researcher", tags:["Writer","Translator"], generation:"senior", bio:"A radio broadcast journalist, poet, prose writer, researcher, and translator.", location:"Sindh, Pakistan"},
  {name:"Mushtaque Kamlani", category:"Short Story Writer", tags:["Short Story Writer","Writer"], generation:"senior", bio:"A renowned Sindhi writer who dominated Sindhi literature in the late 1970s and mid-1980s.", location:"Thatta, Sindh"},
  {name:"Apa Mariyam Majeedi", category:"Writer & Educationist", tags:["Poet","Writer"], generation:"senior", bio:"A renowned Sindhi poetess, writer, historian, columnist, and educationist.", location:"Sujawal, Sindh"},
  {name:"Dr. Muhammad Ishaq Samejo", category:"Poet, Critic & Academic", tags:["Scholar","Poet"], generation:"senior", bio:"A Sindhi scholar, poet and academic with extensive contributions to Sindhi language and literature.", location:"Jamshoro, Sindh"},
  {name:"Muhammad Khan Abro", category:"Writer & Columnist", tags:["Writer","Scholar"], generation:"senior", bio:"A contemporary Sindhi writer, columnist, and social reformer.", location:"Hyderabad, Sindh"},
  {name:"Azhar Nazeer Malkani", category:"Short Story Writer", tags:["Writer","Short Story Writer"], generation:"senior", bio:"A Sindhi short-story writer known for simple language and accessible style.", location:"Hyderabad, Sindh"},
  {name:"Shabnum Gul", category:"Poet & Scholar", tags:["Poet","Scholar"], generation:"senior", bio:"A Sindhi writer who has contributed 15 books on diverse subjects along with research papers.", location:"Hyderabad, Sindh"},
  {name:"Zubaida Birwani", category:"Novelist", tags:["Novelist","Writer"], generation:"senior", bio:"A Sindhi novelist whose Sufi novel Aaradhni explores progressive modernist female Sufi identity.", location:"Karachi, Sindh"},
  {name:"Rubina Abro", category:"Poet", tags:["Poet"], generation:"senior", bio:"A Sindhi woman poet identified among the courageous women poets of the 1980s onward.", location:"Sindh, Pakistan"},
  {name:"Sabhyan Sangi", category:"Poet & Academic", tags:["Poet","Scholar"], generation:"senior", bio:"A Sindhi woman poet contributing to the transformation of Sindhi poetry's gender landscape.", location:"Sindh, Pakistan"},
  {name:"Dr. Naveeda Katper", category:"Poet & Academic", tags:["Poet","Scholar"], generation:"senior", bio:"A Sindhi and Urdu poet whose collection Mauj-i-Darya confronts patriarchy, grief, and exile.", location:"Sindh, Pakistan"},
  {name:"Nasir Aijaz", category:"Journalist & Poet", tags:["Writer","Poet"], generation:"senior", bio:"A Sindhi poet and journalist based in Karachi with over 48 years in journalism.", location:"Karachi, Sindh"},
  {name:"Abbas Korejo", category:"Writer & Researcher", tags:["Writer","Scholar"], generation:"senior", bio:"A Sindhi writer and researcher contributing to Sindhi literary scholarship.", location:"Sindh, Pakistan"}
];

const allLiteraryFigures = [
  ...youngLiteraryFigures,
  ...seniorLiteraryFigures
];

// Export to window for use in other scripts
window.SYLF_DATA = {
  young: youngLiteraryFigures,
  senior: seniorLiteraryFigures,
  all: allLiteraryFigures
};
