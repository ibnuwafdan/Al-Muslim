export interface PanduanStep {
  title: string;
  description: string;
  arabic?: string;
  latin?: string;
  translation?: string;
}

export const PANDUAN_WUDHU: PanduanStep[] = [
  {
    title: '1. Membaca Basmalah & Niat Wudhu',
    description: 'Membaca basmalah sambil mencuci kedua telapak tangan hingga pergelangan (3x), lalu berniat di dalam hati.',
    arabic: 'نَوَيْتُ الْوُضُوْءَ لِرَفْعِ الْحَدَثِ الْأَصْغَرِ فَرْضًا لِلّٰهِ تَعَالَى',
    latin: 'Nawaitul-wudhu-a liraf‘il-hadatsil-ashghari fardhan lillahi ta‘ala.',
    translation: 'Saya niat berwudhu untuk menghilangkan hadats kecil fardhu karena Allah Ta’ala.',
  },
  {
    title: '2. Berkumur & Membersihkan Hidung (Istinsyaq)',
    description: 'Berkumur-kumur sebanyak 3x serta menghirup air ke dalam hidung dan mengeluarkannya 3x.',
  },
  {
    title: '3. Membasuh Wajah (Rukun)',
    description: 'Membasuh seluruh bagian wajah secara merata dari batas tumbuh rambut dahi hingga dagu, dan dari telinga kanan ke kiri (3x).',
  },
  {
    title: '4. Membasuh Kedua Tangan Hingga Siku (Rukun)',
    description: 'Membasuh tangan kanan terlebih dahulu hingga melewati siku (3x), kemudian tangan kiri hingga melewati siku (3x).',
  },
  {
    title: '5. Mengusap Sebagian Kepala (Rukun) & Telinga',
    description: 'Mengusap sebagian rambut/kepala dengan air (3x), dilanjutkan mengusap daun telinga bagian luar dan dalam (3x).',
  },
  {
    title: '6. Membasuh Kedua Kaki Hingga Mata Kaki (Rukun)',
    description: 'Membasuh kaki kanan hingga melewati mata kaki beserta sela-sela jari (3x), lalu kaki kiri (3x) dengan tertib.',
  },
  {
    title: '7. Doa Setelah Wudhu',
    description: 'Menghadap kiblat dan membaca doa setelah wudhu:',
    arabic: 'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُوْلُهُ، اَللّٰهُمَّ اجْعَلْنِيْ مِنَ التَّوَّابِيْنَ وَاجْعَلْنِيْ مِنَ الْمُتَطَهِّرِيْنَ',
    latin: 'Asyhadu alla ilaha illallahu wahdahu la syarika lah, wa asyhadu anna Muhammadan ‘abduhu wa rasuluh. Allahummaj‘alni minat-tawwabina waj‘alni minal-mutathahhirin.',
    translation: 'Aku bersaksi tiada Tuhan selain Allah Yang Maha Esa... Ya Allah, jadikanlah aku termasuk golongan orang-orang yang bertaubat dan bersuci.',
  },
];

export const PANDUAN_TAYAMUM: PanduanStep[] = [
  {
    title: '1. Syarat Diperbolehkannya Tayamum',
    description: 'Dilakukan ketika tidak ada air (setelah berusaha mencari), sakit yang tidak boleh terkena air, atau dalam perjalanan jauh yang sulit mendapatkan air.',
  },
  {
    title: '2. Membaca Basmalah & Niat Tayamum',
    description: 'Menempelkan kedua telapak tangan ke debu/tanah yang suci lalu meniupnya perlahan sambil berniat:',
    arabic: 'نَوَيْتُ التَّيَمُّمَ لِاسْتِبَاحَةِ الصَّلَاةِ فَرْضًا لِلّٰهِ تَعَالَى',
    latin: 'Nawaitut-tayammuma listibahatish-shalati fardhan lillahi ta‘ala.',
    translation: 'Saya niat bertayamum untuk diperbolehkan mengerjakan sholat fardhu karena Allah Ta’ala.',
  },
  {
    title: '3. Mengusap Seluruh Wajah',
    description: 'Mengusapkan kedua telapak tangan yang berdebu suci ke seluruh permukaan wajah secara merata (1x usapan).',
  },
  {
    title: '4. Mengusap Kedua Tangan Hingga Siku',
    description: 'Menempelkan kembali kedua telapak tangan pada debu suci yang berbeda, lalu mengusapkan tangan kiri ke punggung dan telapak tangan kanan hingga siku, kemudian sebaliknya.',
  },
];

export const PANDUAN_SHOLAT: PanduanStep[] = [
  {
    title: '1. Niat Sholat & Takbiratul Ihram',
    description: 'Berdiri menghadap kiblat, menghadirkan niat sholat (Subuh/Dzuhur/Ashar/Maghrib/Isya) di dalam hati, lalu mengangkat kedua tangan sejajar bahu/telinga sambil mengucapkan:',
    arabic: 'اَللّٰهُ أَكْبَرُ',
    latin: 'Allahu Akbar.',
    translation: 'Allah Maha Besar.',
  },
  {
    title: '2. Membaca Doa Iftitah',
    description: 'Dibaca setelah Takbiratul Ihram pada rakaat pertama sebelum Al-Fatihah:',
    arabic: 'اَللّٰهُ أَكْبَرُ كَبِيْرًا وَالْحَمْدُ لِلّٰهِ كَثِيْرًا وَسُبْحَانَ اللّٰهِ بُكْرَةً وَأَصِيْلًا',
    latin: 'Allahu akbaru kabira walhamdulillahi katsira wa subhanallahi bukrataw wa ashila...',
    translation: 'Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak, dan Maha Suci Allah pada waktu pagi dan petang.',
  },
  {
    title: '3. Membaca Surat Al-Fatihah & Surat Pendek',
    description: 'Membaca Surat Al-Fatihah pada setiap rakaat (rukun sholat), dilanjutkan membaca surat pendek pada rakaat ke-1 dan ke-2.',
  },
  {
    title: '4. Ruku’ dengan Tuma’ninah',
    description: 'Membungkukkan badan hingga punggung lurus rata, kedua tangan memegang lutut, lalu membaca (3x):',
    arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيْمِ وَبِحَمْدِهِ',
    latin: 'Subhana rabbiyal-‘azhimi wa bihamdih.',
    translation: 'Maha Suci Tuhanku Yang Maha Agung dan segala puji bagi-Nya.',
  },
  {
    title: '5. I’tidal (Bangkit dari Ruku’)',
    description: 'Berdiri tegak sambil mengangkat kedua tangan seraya membaca:',
    arabic: 'سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ، رَبَّنَا لَكَ الْحَمْدُ',
    latin: 'Sami‘allahu liman hamidah, rabbana lakal-hamd.',
    translation: 'Allah mendengar orang yang memuji-Nya. Wahai Tuhan kami, bagi-Mu segala puji.',
  },
  {
    title: '6. Sujud dengan Tuma’ninah',
    description: 'Meletakkan dahi, hidung, kedua telapak tangan, kedua lutut, dan ujung jari kaki ke lantai sambil membaca (3x):',
    arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
    latin: 'Subhana rabbiyal-a‘la wa bihamdih.',
    translation: 'Maha Suci Tuhanku Yang Maha Tinggi dan segala puji bagi-Nya.',
  },
  {
    title: '7. Duduk di Antara Dua Sujud',
    description: 'Duduk iftirasy di antara sujud pertama dan kedua sambil membaca:',
    arabic: 'رَبِّ اغْفِرْ لِيْ وَارْحَمْنِيْ وَاجْبُرْنِيْ وَارْفَعْنِيْ وَارْزُقْنِيْ وَاهْدِنِيْ وَعَافِنِيْ وَاعْفُ عَنِّيْ',
    latin: 'Rabbighfir li warhamni wajburni warfa‘ni warzuqni wahdini wa ‘afini wa‘fu ‘anni.',
    translation: 'Ya Tuhanku, ampunilah aku, rahmatilah aku, cukupkanlah kekuranganku, angkatlah derajatku, berilah aku rezeki, berilah aku petunjuk, sehatkanlah aku, dan maafkanlah aku.',
  },
  {
    title: '8. Tasyahud Akhir & Sholawat',
    description: 'Duduk tawarruk pada rakaat terakhir, membaca bacaan Tahiyat beserta Sholawat Ibrahimiyah:',
    arabic: 'اَلتَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلّٰهِ، اَلسَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ، اَلسَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللّٰهِ الصَّالِحِيْنَ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُوْلُ اللّٰهِ',
    latin: 'At-tahiyyatul-mubarakatush-shalawatuth-thayyibatu lillah... Asyhadu alla ilaha illallah wa asyhadu anna Muhammadar-rasulullah.',
    translation: 'Segala kehormatan, keberkahan, rahmat, dan kebaikan hanya milik Allah...',
  },
  {
    title: '9. Salam',
    description: 'Menolehkan kepala ke kanan lalu ke kiri sebagai penutup sholat sambil mengucapkan:',
    arabic: 'اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ',
    latin: 'Assalamu‘alaikum warahmatullah.',
    translation: 'Semoga keselamatan dan rahmat Allah tercurah atas kalian.',
  },
];
