/* ==========================================================================
   Al-Hidayah — 5 Daily Prayers Breakdown, Sacred Cities (Makkah, Madinah,
   Al-Aqsa) & Complete Islamic Essentials (EN / FR / DE)
   ========================================================================== */

window.AL_HIDAYAH_ESSENTIALS = {
  prayers: [
    {
      id: "fajr",
      rakahs: 2,
      sunnah: "2 before",
      audible: true,
      arabic: "الفَجْر",
      en: { name: "Fajr", time: "Dawn (before sunrise)", fard: "2 Fard Rak'ahs", sunnah: "2 Sunnah before", voice: "Recited aloud (Rak'ahs 1–2)", note: "A peaceful dawn start before the world wakes up." },
      fr: { name: "Fajr", time: "Aube (avant le lever du soleil)", fard: "2 Raka'at (Obligatoires)", sunnah: "2 Sounna avant", voice: "Récitation à voix haute (1–2)", note: "Un début de journée paisible avant le réveil du monde." },
      de: { name: "Fadschr", time: "Morgendämmerung (vor Sonnenaufgang)", fard: "2 Pflicht-Raka'at (Fard)", sunnah: "2 Sunna davor", voice: "Laut rezitiert (Raka'at 1–2)", note: "Ein friedlicher Start in den Tag vor Sonnenaufgang." }
    },
    {
      id: "dhuhr",
      rakahs: 4,
      sunnah: "4 before, 2 after",
      audible: false,
      arabic: "الظُّهْر",
      en: { name: "Dhuhr", time: "Midday (after sun passes zenith)", fard: "4 Fard Rak'ahs", sunnah: "4 Sunnah before · 2 after", voice: "Recited quietly", note: "A calming midday reset in the middle of work or study." },
      fr: { name: "Dhuhr", time: "Midi (après le zénith)", fard: "4 Raka'at (Obligatoires)", sunnah: "4 Sounna avant · 2 après", voice: "Récitation à voix basse", note: "Une pause apaisante au cœur de la journée de travail." },
      de: { name: "Dhuhr", time: "Mittag (nach Sonnenhöchststand)", fard: "4 Pflicht-Raka'at (Fard)", sunnah: "4 Sunna davor · 2 danach", voice: "Leise rezitiert", note: "Eine beruhigende Auszeit mitten im Arbeits- oder Schulalltag." }
    },
    {
      id: "asr",
      rakahs: 4,
      sunnah: "Optional",
      audible: false,
      arabic: "العَصْر",
      en: { name: "Asr", time: "Late Afternoon", fard: "4 Fard Rak'ahs", sunnah: "Optional voluntary", voice: "Recited quietly", note: "Anchors your afternoon with gratitude and focus." },
      fr: { name: "Asr", time: "Fin d'après-midi", fard: "4 Raka'at (Obligatoires)", sunnah: "Surérogatoire libre", voice: "Récitation à voix basse", note: "Ancre votre après-midi dans la sérénité et la gratitude." },
      de: { name: "Asr", time: "Später Nachmittag", fard: "4 Pflicht-Raka'at (Fard)", sunnah: "Freiwillig optional", voice: "Leise rezitiert", note: "Schenkt dem Nachmittag neue Ruhe und Dankbarkeit." }
    },
    {
      id: "maghrib",
      rakahs: 3,
      sunnah: "2 after",
      audible: true,
      arabic: "المَغْرِب",
      en: { name: "Maghrib", time: "Right After Sunset", fard: "3 Fard Rak'ahs", sunnah: "2 Sunnah after", voice: "Aloud in 1–2 · Quiet in 3", note: "Welcomes the evening and thanks Allah for the day." },
      fr: { name: "Maghrib", time: "Juste après le coucher du soleil", fard: "3 Raka'at (Obligatoires)", sunnah: "2 Sounna après", voice: "Voix haute (1–2) · Basse (3)", note: "Accueille la soirée en remerciant Allah pour la journée." },
      de: { name: "Maghrib", time: "Direkt nach Sonnenuntergang", fard: "3 Pflicht-Raka'at (Fard)", sunnah: "2 Sunna danach", voice: "Laut in 1–2 · Leise in 3", note: "Begrüßt den Abend voller Dank für den vergangenen Tag." }
    },
    {
      id: "isha",
      rakahs: 4,
      sunnah: "2 after + Witr",
      audible: true,
      arabic: "العِشَاء",
      en: { name: "Isha", time: "Night (after twilight fades)", fard: "4 Fard Rak'ahs", sunnah: "2 Sunnah after · Witr", voice: "Aloud in 1–2 · Quiet in 3–4", note: "Closes your day in peace, forgiveness, and trust in Allah." },
      fr: { name: "Isha", time: "Nuit (après le crépuscule)", fard: "4 Raka'at (Obligatoires)", sunnah: "2 Sounna après · Witr", voice: "Voix haute (1–2) · Basse (3–4)", note: "Clôture la journée dans la paix, le pardon et la sérénité." },
      de: { name: "Ischa", time: "Nacht (nach der Abenddämmerung)", fard: "4 Pflicht-Raka'at (Fard)", sunnah: "2 Sunna danach · Witr", voice: "Laut in 1–2 · Leise in 3–4", note: "Beendet den Tag in Frieden, Vergebung und Gottvertrauen." }
    }
  ],

  ui: {
    en: {
      navSacred: "Makkah & Life",
      rakahChartTitle: "The 5 Daily Prayers — Exact Rak'ahs (Units)",
      rakahChartSub: "Total of 17 obligatory (Fard) Rak'ahs per day. Click any prayer below to load its full animated motion!",
      selectPrayerLabel: "Select a Prayer to Animate:",
      rakahOf: "Rak'ah {r} of {total}",
      qiblahBadge: "Facing Qiblah (Ka'bah)",
      midTashahhudTitle: "Mid-Prayer Sitting (First Tashahhud)",
      midTashahhudBody: "After completing Rak'ah 2 of a 3 or 4-Rak'ah prayer, sit briefly and recite the first half of Tashahhud, then stand back up saying 'Allāhu Akbar' for the next Rak'ah.",
      standNextTitle: "Stand for Next Rak'ah",
      standNextBody: "Say 'Allāhu Akbar' and rise smoothly to standing to begin the next Rak'ah with Surah Al-Fatiha.",
      sacredEyebrow: "HOLY PLACES & DAILY LIFE",
      sacredTitle: "The Ka'bah, Madinah & Everything About Islamic Life",
      sacredDesc: "Understand the sacred geography of Islam — why Muslims face the Ka'bah, the beauty of the Prophet's City (Madinah), Masjid al-Aqsa, and everyday Islamic living.",
      placesHeading: "The 3 Sacred Cities of Islam",
      essentialsHeading: "Complete Essentials of Islamic Life",
      phrasesHeading: "Everyday Islamic Words You Will Hear & Love"
    },
    fr: {
      navSacred: "La Mecque & Vie",
      rakahChartTitle: "Les 5 Prières Quotidiennes — Nombre Exact de Raka'at",
      rakahChartSub: "Un total de 17 Raka'at obligatoires (Fard) par jour. Cliquez sur une prière pour lancer son animation complète !",
      selectPrayerLabel: "Choisissez une Prière à Animer :",
      rakahOf: "Raka'a {r} sur {total}",
      qiblahBadge: "Direction Qibla (Kaaba)",
      midTashahhudTitle: "Assise Intermédiaire (Premier Tachahhoud)",
      midTashahhudBody: "Après la 2e Raka'a d'une prière de 3 ou 4 unités, asseyez-vous brièvement pour le premier Tachahhoud, puis levez-vous en disant « Allāhu Akbar » pour la Raka'a suivante.",
      standNextTitle: "Se Relever pour la Raka'a Suivante",
      standNextBody: "Dites « Allāhu Akbar » et relevez-vous calmement pour commencer la Raka'a suivante avec la Fatiha.",
      sacredEyebrow: "LIEUX SAINTS & VIE QUOTIDIENNE",
      sacredTitle: "La Kaaba, Médine & Tout Savoir sur la Vie en Islam",
      sacredDesc: "Découvrez les lieux sacrés de l'Islam — pourquoi nous prions vers la Kaaba, la beauté de Médine, Al-Aqsa, ainsi que les essentiels du quotidien musulman.",
      placesHeading: "Les 3 Villes Saintes de l'Islam",
      essentialsHeading: "Les Essentiels de la Vie Musulmane",
      phrasesHeading: "Expressions Islamiques du Quotidien"
    },
    de: {
      navSacred: "Mekka & Alltag",
      rakahChartTitle: "Die 5 Täglichen Gebete — Genaue Anzahl der Raka'at",
      rakahChartSub: "Insgesamt 17 Pflicht-Raka'at (Fard) pro Tag. Klicke auf ein Gebet, um seine komplette Animation zu laden!",
      selectPrayerLabel: "Wähle ein Gebet für die Animation:",
      rakahOf: "Raka'a {r} von {total}",
      qiblahBadge: "Richtung Qibla (Kaaba)",
      midTashahhudTitle: "Zwischensitzen (Erster Taschahhud)",
      midTashahhudBody: "Nach der 2. Raka'a eines 3- oder 4-Raka'at-Gebets bleibe kurz sitzen, rezitiere den ersten Taschahhud und stehe dann mit ‚Allāhu Akbar‘ für die nächste Raka'a auf.",
      standNextTitle: "Aufstehen zur nächsten Raka'a",
      standNextBody: "Sage ‚Allāhu Akbar‘ und erhebe dich ruhig zum Stehen, um die nächste Raka'a mit Sure Al-Fatiha zu beginnen.",
      sacredEyebrow: "HEILIGE STÄTTEN & ALLTAG",
      sacredTitle: "Die Kaaba, Medina & Alles über das Islamische Leben",
      sacredDesc: "Verstehe die heiligen Stätten des Islam — warum Muslime sich zur Kaaba wenden, die Stadt des Propheten (Medina), Al-Aqsa und das Wichtigste für deinen Alltag.",
      placesHeading: "Die 3 Heiligen Städte des Islam",
      essentialsHeading: "Alles Wichtige für das Islamische Leben",
      phrasesHeading: "Schöne Islamische Ausdrücke im Alltag"
    }
  },

  places: [
    {
      arabic: "مَكَّة وَالكَعْبَة",
      en: {
        name: "Makkah & The Holy Ka'bah",
        badge: "1st Holiest Site · The Qiblah",
        desc: "Located in Makkah, the Ka'bah is the cube-shaped Sacred House built by Prophet Abraham and his son Ishmael (peace be upon them) for the worship of One God. Important for new Muslims: Muslims NEVER worship the Ka'bah — it is simply our unifying direction (Qiblah) so 2 billion Muslims worldwide face one center in unity while worshipping Allah alone. Inside Makkah also flows the blessed Zamzam well.",
        fact: "One prayer in Al-Masjid al-Haram equals 100,000 prayers elsewhere."
      },
      fr: {
        name: "La Mecque & la Sainte Kaaba",
        badge: "1er Lieu Saint · La Qibla",
        desc: "Située à La Mecque, la Kaaba est la Maison Sacrée bâtie par le Prophète Abraham et son fils Ismaël (paix sur eux) pour l'adoration de Dieu Unique. Point essentiel : les musulmans n'adorent JAMAIS la Kaaba — elle est simplement notre direction commune (Qibla) qui unit 2 milliards de croyants tournés vers le même centre tout en adorant Allah Seul.",
        fact: "Une prière à la Mosquée Sacrée (Al-Masjid al-Haram) équivaut à 100 000 prières ailleurs."
      },
      de: {
        name: "Mekka & Die Heilige Kaaba",
        badge: "1. Heiligste Stätte · Die Qibla",
        desc: "In Mekka steht die Kaaba, das würfelförmige Heilige Haus, erbaut von Prophet Abraham und seinem Sohn Ismael (Friede sei auf ihnen) zur Anbetung des Einen Gottes. Wichtig: Muslime beten NIEMALS die Kaaba an — sie ist schlicht die gemeinsame Gebetsrichtung (Qibla), die 2 Milliarden Muslime weltweit in Einheit verbindet, während sie allein Allah anbeten.",
        fact: "Ein Gebet in Al-Masdschid al-Haram entspricht 100.000 Gebeten anderswo."
      }
    },
    {
      arabic: "المَدِينَة المُنَوَّرَة",
      en: {
        name: "Al-Madinah Al-Munawwarah",
        badge: "2nd Holiest Site · The Prophet's City",
        desc: "The Radiant City that welcomed Prophet Muhammad ﷺ after the Hijrah (migration from Makkah in 622 CE) — where he united diverse tribes in brotherhood and peace. It is home to Al-Masjid an-Nabawi (The Prophet's Mosque) with its iconic Green Dome, the blessed Rawdah ('a garden from the gardens of Paradise'), and the resting place of Prophet Muhammad ﷺ.",
        fact: "Known worldwide for its extraordinary tranquility, hospitality, and love for the Prophet ﷺ."
      },
      fr: {
        name: "Médine l'Illuminée (Al-Madinah)",
        badge: "2e Lieu Saint · Cité du Prophète ﷺ",
        desc: "La Ville Radieuse qui accueillit le Prophète Muhammad ﷺ lors de l'Hégire (622), où il fonda la première communauté fraternelle. Elle abrite la Mosquée du Prophète (Al-Masjid an-Nabawi) au dôme vert emblématique, la Rawdah bénie (« un jardin parmi les jardins du Paradis ») et le lieu de repos du Prophète ﷺ.",
        fact: "Célèbre dans le monde entier pour sa sérénité incomparable et son hospitalité."
      },
      de: {
        name: "Medina (Al-Madinah Al-Munawwarah)",
        badge: "2. Heiligste Stätte · Stadt des Propheten ﷺ",
        desc: "Die strahlende Stadt, die Prophet Muhammad ﷺ nach der Hidschra (622 n. Chr.) aufnahm und in der die erste geschwisterliche Gemeinschaft entstand. Hier befindet sich die Prophetenmoschee (Al-Masdschid an-Nabawi) mit ihrer grünen Kuppel, die gesegnete Rawdah und die Ruhestätte des Propheten ﷺ.",
        fact: "Weltweit berühmt für ihren tiefen Frieden, ihre Herzlichkeit und Ruhe."
      }
    },
    {
      arabic: "المَسْجِد الأَقْصَى",
      en: {
        name: "Al-Quds & Masjid al-Aqsa",
        badge: "3rd Holiest Site · The First Qiblah",
        desc: "Located in Jerusalem, Masjid al-Aqsa was the very first direction Muslims faced in prayer and the sacred land of Prophets David, Solomon, and Jesus (peace be upon them). From here, Prophet Muhammad ﷺ ascended during the miraculous Night Journey (Al-Isra wal-Mi'raj), where the gift of the 5 daily prayers was prescribed.",
        fact: "Connects Islam directly to the entire lineage of Abrahamic prophets."
      },
      fr: {
        name: "Al-Qods & la Mosquée Al-Aqsa",
        badge: "3e Lieu Saint · Première Qibla",
        desc: "Située à Jérusalem, Al-Aqsa fut la toute première direction de prière des musulmans et la terre bénie des prophètes David, Salomon et Jésus (paix sur eux). C'est de là que le Prophète Muhammad ﷺ accomplit le Voyage Nocturne (Al-Isra wal-Mi'raj) où les 5 prières quotidiennes furent offertes.",
        fact: "Relie directement l'Islam à toute la lignée des prophètes d'Abraham."
      },
      de: {
        name: "Al-Quds & Die Al-Aqsa-Moschee",
        badge: "3. Heiligste Stätte · Erste Qibla",
        desc: "In Jerusalem gelegen, war Al-Aqsa die allererste Gebetsrichtung der Muslime und das gesegnete Land der Propheten David, Salomo und Jesus (Friede sei auf ihnen). Von hier aus erlebte Prophet Muhammad ﷺ die Nachtreise (Al-Isra wal-Mi'raj), auf der die 5 täglichen Gebete geschenkt wurden.",
        fact: "Verbindet den Islam direkt mit der gesamten Linie der abrahamitischen Propheten."
      }
    }
  ],

  essentials: [
    {
      icon: "🕌",
      en: { title: "Friday Prayer (Jumu'ah)", body: "Every Friday at midday (replacing Dhuhr), Muslims gather at the mosque for a short inspiring sermon (Khutbah) and a 2-Rak'ah congregational prayer — a weekly recharge of faith and community." },
      fr: { title: "Prière du Vendredi (Joumou'a)", body: "Chaque vendredi à midi (à la place de Dhuhr), les musulmans se rassemblent à la mosquée pour un court sermon inspirant (Khoutba) et 2 Raka'at en commun — une recharge spirituelle hebdomadaire." },
      de: { title: "Freitagsgebet (Dschumu'a)", body: "Jeden Freitag mittags (statt Dhuhr) versammeln sich Muslime in der Moschee zu einer kurzen Ansprache (Chutba) und 2 gemeinsamen Raka'at — eine wöchentliche Stärkung von Glaube und Gemeinschaft." }
    },
    {
      icon: "🌙",
      en: { title: "The Two Eids (Celebrations)", body: "Islam has two joyful annual festivals: Eid al-Fitr (celebrating the end of Ramadan with prayer, charity, and family meals) and Eid al-Adha (honoring Prophet Abraham's devotion during Hajj)." },
      fr: { title: "Les Deux Fêtes (Aïd)", body: "L'Islam célèbre deux grandes fêtes joyeuses : l'Aïd al-Fitr (à la fin du Ramadan, avec prière, partage et repas festifs) et l'Aïd al-Adha (en souvenir du dévouement d'Abraham durant le Hajj)." },
      de: { title: "Die Zwei Feste (Eid)", body: "Der Islam kennt zwei freudige Jahresfeste: Eid al-Fitr (zum Abschluss des Ramadan mit Gebet, Spenden und Familienfest) und Eid al-Adha (in Erinnerung an Abrahams Hingabe während des Hadsch)." }
    },
    {
      icon: "🥗",
      en: { title: "Halal & Tayyib (Wholesome Living)", body: "Everything pure and beneficial is Halal (permissible). Muslims simply avoid pork, alcohol, intoxicants, and non-halal meat — while enjoying all fruits, vegetables, grains, seafood, and halal meats." },
      fr: { title: "Halal & Tayyib (Vie Saine)", body: "Tout ce qui est pur et sain est Halal (permis). Les musulmans évitent simplement le porc, l'alcool et les substances enivrantes, tout en profitant des fruits, légumes, poissons et viandes halal." },
      de: { title: "Halal & Tayyib (Gesunder Lebensstil)", body: "Alles Reine und Gute ist Halal (erlaubt). Muslime meiden einfach Schweinefleisch, Alkohol und Rauschmittel — und genießen Obst, Gemüse, Fisch, Getreide und Halal-Fleisch." }
    },
    {
      icon: "🤝",
      en: { title: "Akhlaq (Noble Character)", body: "Prophet Muhammad ﷺ said: 'I was only sent to perfect noble character.' Honesty, kindness to parents, smiling, protecting the environment, and mercy to animals are all acts of worship." },
      fr: { title: "Akhlaq (Le Noble Caractère)", body: "Le Prophète Muhammad ﷺ a dit : « Je n'ai été envoyé que pour parfaire les nobles caractères. » Honnêteté, bonté envers les parents, sourire et miséricorde envers les animaux sont tous des adorations." },
      de: { title: "Achlaq (Edler Charakter)", body: "Prophet Muhammad ﷺ sagte: ‚Ich wurde nur gesandt, um den edlen Charakter zu vollenden.‘ Ehrlichkeit, Güte zu Eltern, ein Lächeln und Barmherzigkeit gegenüber Tieren sind alles Gottesdienst." }
    }
  ],

  phrases: [
    { ar: "السَّلَامُ عَلَيْكُمْ", translit: "As-salāmu ʿalaykum", en: "Peace be upon you (Islamic greeting)", fr: "Que la paix soit sur vous (salutation)", de: "Friede sei mit euch (islamischer Gruß)" },
    { ar: "بِسْمِ اللَّهِ", translit: "Bismillāh", en: "In the Name of Allah (said before starting anything)", fr: "Au Nom d'Allah (avant toute action)", de: "Im Namen Allahs (vor jeder Handlung)" },
    { ar: "الْحَمْدُ لِلَّهِ", translit: "Al-ḥamdu lillāh", en: "All praise & thanks to Allah (gratitude)", fr: "Louange et merci à Allah (gratitude)", de: "Alles Lob gebührt Allah (Dankbarkeit)" },
    { ar: "إِنْ شَاءَ اللَّهُ", translit: "In shāʾ Allāh", en: "If Allah wills (said for future plans)", fr: "Si Allah le veut (pour l'avenir)", de: "So Allah will (für zukünftige Pläne)" },
    { ar: "مَا شَاءَ اللَّهُ", translit: "Mā shāʾ Allāh", en: "What Allah has willed (expressing admiration)", fr: "Ce qu'Allah a voulu (admiration)", de: "Wie Allah es wollte (Bewunderung)" },
    { ar: "جَزَاكَ اللَّهُ خَيْرًا", translit: "JazākAllāhu khayran", en: "May Allah reward you with goodness (thank you)", fr: "Qu'Allah te récompense en bien (merci)", de: "Möge Allah dich mit Gutem belohnen (Danke)" }
  ]
};
