export interface SholawatItem {
  id: string;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  benefit: string;
}

export const SHOLAWAT_LIST: SholawatItem[] = [
  {
    id: 'sholawat-ibrahimiyah',
    title: 'Sholawat Ibrahimiyah',
    arabic:
      'اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى سَيِّدِنَا إِبْرَاهِيْمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيْمَ، وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى سَيِّدِنَا إِبْرَاهِيْمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيْمَ فِى الْعَالَمِيْنَ إِنَّكَ حَمِيْدٌ مَجِيْدٌ',
    latin:
      'Allahumma shalli ‘ala sayyidina Muhammadin wa ‘ala ali sayyidina Muhammadin kama shallaita ‘ala sayyidina Ibrahima wa ‘ala ali sayyidina Ibrahim, wa barik ‘ala sayyidina Muhammadin wa ‘ala ali sayyidina Muhammadin kama barakta ‘ala sayyidina Ibrahima wa ‘ala ali sayyidina Ibrahima fil-‘alamina innaka hamidum majid.',
    translation:
      'Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad dan keluarga Nabi Muhammad sebagaimana Engkau melimpahkan rahmat kepada Nabi Ibrahim dan keluarga Nabi Ibrahim...',
    benefit: 'Sholawat paling utama yang dibaca saat tasyahud akhir dalam sholat.',
  },
  {
    id: 'sholawat-nariyah',
    title: 'Sholawat Nariyah (Tafrijiyah)',
    arabic:
      'اَللّٰهُمَّ صَلِّ صَلَاةً كَامِلَةً وَسَلِّمْ سَلَامًا تَامًّا عَلَى سَيِّدِنَا مُحَمَّدِ الَّذِيْ تَنْحَلُّ بِهِ الْعُقَدُ وَتَنْفَرِجُ بِهِ الْكُرَبُ وَتُقْضَى بِهِ الْحَوَائِجُ وَتُنَالُ بِهِ الرَّغَائِبُ وَحُسْنُ الْخَوَاتِمِ وَيُسْتَسْقَى الْغَمَامُ بِوَجْهِهِ الْكَرِيْمِ وَعَلَى آلِهِ وَصَحْبِهِ فِيْ كُلِّ لَمْحَةٍ وَنَفَسٍ بِعَدَدِ كُلِّ مَعْلُوْمٍ لَكَ',
    latin:
      'Allahumma shalli shalatan kamilatan wa sallim salaman tamman ‘ala sayyidina Muhammadinilladzi tanhallu bihil-‘uqadu wa tanfariju bihil-kurabu wa tuqdha bihil-hawa-iju wa tunalu bihir-ragha-ibu wa husnul-khawatimi wa yustasqal-ghamamu biwajhihil-karim wa ‘ala alihi wa shahbihi fi kulli lamhatin wa nafasin bi-‘adadi kulli ma‘lumin lak.',
    translation:
      'Ya Allah, limpahkanlah sholawat yang sempurna dan salam yang sempurna atas junjungan kami Nabi Muhammad yang dengan sebabnya terurai segala ikatan, hilang segala kesedihan, terpenuhi segala kebutuhan...',
    benefit: 'Diamalkan untuk memohon kelapangan rezeki, kemudahan urusan, dan ketenangan hati.',
  },
  {
    id: 'sholawat-tibbil-qulub',
    title: 'Sholawat Tibbil Qulub (Syifa)',
    arabic:
      'اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ طِبِّ الْقُلُوْبِ وَدَوَائِهَا، وَعَافِيَةِ الْأَبْدَانِ وَشِفَائِهَا، وَنُوْرِ الْأَبْصَارِ وَضِيَائِهَا، وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ',
    latin:
      'Allahumma shalli ‘ala sayyidina Muhammadin thibbil-qulubi wa dawa-iha, wa ‘afiyatil-abdani wa syifa-iha, wa nuril-abshari wa dhiya-iha, wa ‘ala alihi wa shahbihi wa sallim.',
    translation:
      'Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad, penyembuh hati dan obatnya, kesehatan badan dan kesembuhannya, cahaya penglihatan dan sinarnya, beserta keluarga dan sahabatnya.',
    benefit: 'Sering diamalkan sebagai ikhtiar doa memohon kesehatan lahir dan batin.',
  },
  {
    id: 'sholawat-badar',
    title: 'Sholawat Badar',
    arabic:
      'صَلَاةُ اللّٰهِ سَلَامُ اللّٰهِ عَلَى طٰهَ رَسُوْلِ اللّٰهِ، صَلَاةُ اللّٰهِ سَلَامُ اللّٰهِ عَلَى يٰسٓ حَبِيْبِ اللّٰهِ، تَوَسَّلْنَا بِبِسْمِ اللّٰهِ وَبِالْهَادِيْ رَسُوْلِ اللّٰهِ، وَكُلِّ مُجَاهِدٍ لِلّٰهِ بِأَهْلِ الْبَدْرِ يَا اللّٰهُ',
    latin:
      'Shalatullahi salamullahi ‘ala Thaha Rasulillah, shalatullahi salamullahi ‘ala Yasin Habibillah, tawassalna bibismillahi wa bil-hadi Rasulillah, wa kulli mujahidin lillahi bi-ahlil-badri ya Allah.',
    translation:
      'Rahmat dan keselamatan Allah semoga tercurah kepada Thaha (Nabi Muhammad) utusan Allah, rahmat dan keselamatan Allah kepada Yasin kekasih Allah. Kami bertawasul dengan menyebut nama Allah dan sang pemberi petunjuk utusan Allah...',
    benefit: 'Sholawat populer Nusantara gubahan KH. Ali Manshur sebagai doa keselamatan dan keberkahan.',
  },
  {
    id: 'sholawat-munjiyat',
    title: 'Sholawat Munjiyat',
    arabic:
      'اَللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُنْجِيْنَا بِهَا مِنْ جَمِيْعِ الْأَهْوَالِ وَالْآفَاتِ، وَتَقْضِيْ لَنَا بِهَا جَمِيْعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيْعِ السَّيِّئَاتِ، وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ مِنْ جَمِيْعِ الْخَيْرَاتِ فِى الْحَيَاةِ وَبَعْدَ الْمَمَاتِ',
    latin:
      'Allahumma shalli ‘ala sayyidina Muhammadin shalatan tunjina biha min jami‘il-ahwali wal-afat, wa taqdhi lana biha jami‘al-hajat, wa tuthahhiruna biha min jami‘is-sayyi-at, wa tarfa‘una biha ‘indaka a‘lad-darajat, wa tuballighuna biha aqshal-ghayat min jami‘il-khairati fil-hayati wa ba‘dal-mamat.',
    translation:
      'Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad, yang dengan sholawat itu Engkau menyelamatkan kami dari segala ketakutan dan malapetaka, memenuhi segala hajat kami, menyucikan kami dari segala keburukan...',
    benefit: 'Sholawat penyelamat yang sering dibaca seusai sholat hajat dan tahlil.',
  },
  {
    id: 'sholawat-jibril',
    title: 'Sholawat Jibril',
    arabic: 'صَلَّى اللّٰهُ عَلَى مُحَمَّدٍ',
    latin: 'Shallallahu ‘ala Muhammad.',
    translation: 'Semoga Allah melimpahkan rahmat kepada Nabi Muhammad.',
    benefit: 'Sholawat ringkas yang mudah dibaca kapan saja untuk memperbanyak dzikir.',
  },
  {
    id: 'sholawat-busyro',
    title: 'Sholawat Busyro',
    arabic:
      'اَللّٰهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ صَاحِبِ الْبُشْرَى صَلَاةً تُبَشِّرُنَا بِهَا وَأَهْلَنَا وَأَوْلَادَنَا وَجَمِيْعَ مَشَايِخِنَا وَمُعَلِّمِيْنَا وَطَلَبَتَنَا وَطَالِبَاتِنَا مِنْ يَوْمِنَا هٰذَا إِلَى يَوْمِ الْآخِرَةِ',
    latin:
      'Allahumma shalli wa sallim ‘ala sayyidina Muhammadin shahibil-busyra shalatan tubasysyiruna biha wa ahlana wa auladana wa jami‘a masyayikhina wa mu‘allimina wa thalabatana wa thalibatina min yaumina hadza ila yaumil-akhirah.',
    translation:
      'Ya Allah, limpahkanlah rahmat dan keselamatan kepada junjungan kami Nabi Muhammad sang pembawa kabar gembira, dengan sholawat yang menggembirakan kami, keluarga kami, anak-anak kami, guru-guru kami dari hari ini hingga hari akhir.',
    benefit: 'Diamalkan untuk memohon kabar gembira dan keberkahan keluarga.',
  },
];
