export interface DzikirPagiPetangItem {
  id: string;
  title: string;
  targetCount: number;
  timeOfDay: 'pagi' | 'petang' | 'keduanya';
  arabic: string;
  latin: string;
  translation: string;
  source: string;
}

export const DZIKIR_PAGI_PETANG: DzikirPagiPetangItem[] = [
  {
    id: 'dp-1',
    title: 'Ayat Kursi (QS. Al-Baqarah: 255)',
    targetCount: 1,
    timeOfDay: 'keduanya',
    arabic:
      'اَللّٰهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ، لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ، لَهُ مَا فِى السَّمٰوٰتِ وَمَا فِى الْأَرْضِ، مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ، يَعْلَمُ مَا بَيْنَ أَيْدِيْهِمْ وَمَا خَلْفَهُمْ، وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ، وَسِعَ كُرْسِيُّهُ السَّمٰوٰتِ وَالْأَرْضَ، وَلَا يَؤُوْدُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيْمُ',
    latin:
      "Allahu la ilaha illa huwal-hayyul-qayyum, la ta'khudzuhu sinatuw wa la naum...",
    translation:
      'Allah, tidak ada Tuhan selain Dia Yang Maha Hidup lagi terus-menerus mengurus makhluk-Nya...',
    source: 'HR. Al-Hakim — Perlindungan dari gangguan jin hingga petang/pagi.',
  },
  {
    id: 'dp-2',
    title: 'Surat Al-Ikhlas, Al-Falaq & An-Nas',
    targetCount: 3,
    timeOfDay: 'keduanya',
    arabic:
      'قُلْ هُوَ اللّٰهُ أَحَدٌ... ۝ قُلْ أَعُوْذُ بِرَبِّ الْفَلَقِ... ۝ قُلْ أَعُوْذُ بِرَبِّ النَّاسِ...',
    latin:
      "Qul huwallahu ahad... Qul a'udzu birabbil-falaq... Qul a'udzu birabbin-nas...",
    translation:
      'Membaca tiga surat perlindungan (Al-Mu’awwidzat) masing-masing 3 kali.',
    source: 'HR. Abu Daud no. 5082 & Tirmidzi no. 3575 — Mencukupi dari segala sesuatu.',
  },
  {
    id: 'dp-3',
    title: 'Sayyidul Istighfar',
    targetCount: 1,
    timeOfDay: 'keduanya',
    arabic:
      'اَللّٰهُمَّ أَنْتَ رَبِّيْ لَا إِلٰهَ إِلَّا أَنْتَ خَلَقْتَنِيْ وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوْذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوْءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوْءُ بِذَنْبِيْ فَاغْفِرْ لِيْ فَإِنَّهُ لَا يَغْفِرُ الذُّنُوْبَ إِلَّا أَنْتَ',
    latin:
      "Allahumma anta rabbi la ilaha illa anta khalaqtani wa ana 'abduka wa ana 'ala 'ahdika wa wa'dika mastatha'tu, a'udzu bika min syarri ma shana'tu, abu-u laka bini'matika 'alayya wa abu-u bidzanbi faghfir li fa innahu la yaghfirudz-dzunuba illa ant.",
    translation:
      'Ya Allah, Engkau adalah Tuhanku, tiada Tuhan selain Engkau. Engkau menciptakanku dan aku hamba-Mu... Ampunilah aku, karena tiada yang mengampuni dosa selain Engkau.',
    source: 'HR. Bukhari no. 6306.',
  },
  {
    id: 'dp-4',
    title: 'Dzikir Memasuki Waktu Pagi',
    targetCount: 1,
    timeOfDay: 'pagi',
    arabic:
      'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلّٰهِ وَالْحَمْدُ لِلّٰهِ، لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ',
    latin:
      'Ashbahna wa ashbahal-mulku lillahi walhamdulillahi, la ilaha illallahu wahdahu la syarika lah, lahul-mulku wa lahul-hamdu wa huwa ‘ala kulli syai-in qadir.',
    translation:
      'Kami telah memasuki waktu pagi dan kerajaan hanya milik Allah, segala puji bagi Allah. Tiada Tuhan selain Allah Yang Maha Esa, tiada sekutu bagi-Nya...',
    source: 'HR. Muslim no. 2723.',
  },
  {
    id: 'dp-5',
    title: 'Dzikir Memasuki Waktu Petang',
    targetCount: 1,
    timeOfDay: 'petang',
    arabic:
      'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلّٰهِ وَالْحَمْدُ لِلّٰهِ، لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ',
    latin:
      'Amsaina wa amsal-mulku lillahi walhamdulillahi, la ilaha illallahu wahdahu la syarika lah, lahul-mulku wa lahul-hamdu wa huwa ‘ala kulli syai-in qadir.',
    translation:
      'Kami telah memasuki waktu petang dan kerajaan hanya milik Allah, segala puji bagi Allah. Tiada Tuhan selain Allah Yang Maha Esa...',
    source: 'HR. Muslim no. 2723.',
  },
  {
    id: 'dp-6',
    title: 'Ridha kepada Allah, Islam & Nabi Muhammad SAW',
    targetCount: 3,
    timeOfDay: 'keduanya',
    arabic:
      'رَضِيْتُ بِاللّٰهِ رَبًّا، وَبِالْإِسْلَامِ دِيْنًا، وَبِمُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
    latin:
      'Radhitu billahi rabba, wa bil-islami dina, wa bi-Muhammadin shallallahu ‘alaihi wa sallama nabiyya.',
    translation:
      'Aku ridha Allah sebagai Tuhanku, Islam sebagai agamaku, dan Nabi Muhammad SAW sebagai nabiku.',
    source: 'HR. Abu Daud no. 5072 & Ahmad.',
  },
  {
    id: 'dp-7',
    title: 'Perlindungan dari Segala Bahaya',
    targetCount: 3,
    timeOfDay: 'keduanya',
    arabic:
      'بِسْمِ اللّٰهِ الَّذِيْ لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِى الْأَرْضِ وَلَا فِى السَّمَاءِ وَهُوَ السَّمِيْعُ الْعَلِيْمُ',
    latin:
      'Bismillahilladzi la yadhurru ma‘asmihi syai-un fil-ardhi wa la fis-sama-i wa huwas-sami‘ul-‘alim.',
    translation:
      'Dengan nama Allah yang bersama nama-Nya tidak ada sesuatu pun yang dapat membahayakan di bumi maupun di langit, dan Dialah Yang Maha Mendengar lagi Maha Mengetahui.',
    source: 'HR. Abu Daud no. 5088 & Tirmidzi no. 3388.',
  },
  {
    id: 'dp-8',
    title: 'Cukuplah Allah Bagiku (Hasbiyallahu)',
    targetCount: 7,
    timeOfDay: 'keduanya',
    arabic:
      'حَسْبِيَ اللّٰهُ لَا إِلٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيْمِ',
    latin:
      'Hasbiyallahu la ilaha illa huwa ‘alaihi tawakkaltu wa huwa rabbul-‘arsyil-‘azhim.',
    translation:
      'Cukuplah Allah bagiku; tidak ada Tuhan selain Dia. Hanya kepada-Nya aku bertawakal, dan Dia adalah Tuhan pemilik ‘Arsy yang agung.',
    source: 'HR. Abu Daud no. 5081.',
  },
  {
    id: 'dp-9',
    title: 'Tasbih & Tahmid',
    targetCount: 100,
    timeOfDay: 'keduanya',
    arabic: 'سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ',
    latin: 'Subhanallahi wa bihamdih.',
    translation: 'Maha Suci Allah dan segala puji bagi-Nya.',
    source: 'HR. Muslim no. 2692 — Diampuni dosanya meski sebanyak buih di lautan.',
  },
];
