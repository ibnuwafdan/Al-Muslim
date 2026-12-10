export interface BacaanItem {
  id: string;
  title: string;
  repeat?: string;
  arabic: string;
  latin: string;
  translation: string;
}

export const DOA_YASIN: BacaanItem = {
  id: 'doa-yasin',
  title: 'Doa Setelah Membaca Surat Yasin',
  arabic:
    'اَللّٰهُمَّ إِنَّا نَسْتَحْفِظُكَ وَنَسْتَوْدِعُكَ دِيْنَنَا وَأَنْفُسَنَا وَأَهْلَنَا وَأَوْلَادَنَا وَأَمْوَالَنَا وَكُلَّ شَيْءٍ أَعْطَيْتَنَا. اَللّٰهُمَّ اجْعَلْنَا فِى كَنَفِكَ وَأَمَانِكَ وَجِوَارِكَ وَعِيَاذِكَ مِنْ كُلِّ شَيْطَانٍ مَرِيْدٍ وَجَبَّارٍ عَنِيْدٍ وَذِيْ عَيْنٍ وَذِيْ بَغْيٍ وَمِنْ شَرِّ كُلِّ ذِيْ شَرٍّ إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ.',
  latin:
    "Allahumma inna nastahfidzhuka wa nastaudi'uka dinana wa anfusana wa ahlana wa auladana wa amwalana wa kulla syai'in a'thaitana. Allahummaj'alna fi kanafika wa amanika wa jiwarika wa 'iyadzika min kulli syaithanim marid wa jabbarin 'anid wa dzi 'ainin wa dzi baghyin wa min syarri kulli dzi syarrin innaka 'ala kulli syai'in qadir.",
  translation:
    'Ya Allah, sesungguhnya kami memohon perlindungan dan menitipkan kepada-Mu agama kami, diri kami, keluarga kami, anak-anak kami, harta benda kami, dan segala sesuatu yang Engkau anugerahkan kepada kami. Ya Allah, jadikanlah kami berada dalam penjagaan, keamanan, dan lindungan-Mu dari setiap setan yang durhaka, penguasa yang zalim, pandangan jahat, orang yang berbuat aniaya, serta dari kejahatan segala yang jahat. Sesungguhnya Engkau Maha Kuasa atas segala sesuatu.',
};

export const TAHLIL_ITEMS: BacaanItem[] = [
  {
    id: 'tahlil-1',
    title: '1. Hadhoroh Al-Fatihah',
    repeat: '1x',
    arabic:
      'إِلَى حَضْرَةِ النَّبِيِّ الْمُصْطَفَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ وَعَلَى آلِهِ وَأَصْحَابِهِ وَأَزْوَاجِهِ وَذُرِّيَّاتِهِ وَأَهْلِ بَيْتِهِ أَجْمَعِيْنَ، ثُمَّ إِلَى أَرْوَاحِ جَمِيْعِ أَهْلِ الْقُبُوْرِ مِنَ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ وَالْمُؤْمِنِيْنَ وَالْمُؤْمِنَاتِ، لَهُمُ الْفَاتِحَةُ...',
    latin:
      'Ila hadhratin-nabiyyil-musthafa sayyidina Muhammadin shallallahu ‘alaihi wa sallam wa ‘ala alihi wa ash-habihi wa azwajihi wa dzurriyyatihi wa ahli baitihi ajma’in, tsumma ila arwahi jami’i ahlil-quburi minal-muslimina wal-muslimati wal-mu’minina wal-mu’minati, lahumul-fatihah...',
    translation:
      'Kepada yang mulia Nabi Muhammad SAW beserta keluarga, sahabat, istri, keturunan, dan ahli baitnya, serta kepada arwah kaum muslimin dan muslimat, mukminin dan mukminat ahli kubur. Untuk mereka Al-Fatihah...',
  },
  {
    id: 'tahlil-2',
    title: '2. Surat Al-Ikhlas',
    repeat: '3x',
    arabic:
      'قُلْ هُوَ اللّٰهُ أَحَدٌ ۝ اللّٰهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُوْلَدْ ۝ وَلَمْ يَكُنْ لَّهُ كُفُوًا أَحَدٌ',
    latin:
      'Qul huwallahu ahad. Allahush-shamad. Lam yalid wa lam yulad. Wa lam yakul lahu kufuwan ahad.',
    translation:
      'Katakanlah: Dialah Allah Yang Maha Esa. Allah tempat bergantung segala sesuatu. Dia tidak beranak dan tidak pula diperanakkan. Dan tidak ada sesuatu yang setara dengan Dia.',
  },
  {
    id: 'tahlil-3',
    title: '3. Surat Al-Falaq',
    repeat: '1x',
    arabic:
      'قُلْ أَعُوْذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفّٰثٰتِ فِى الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    latin:
      "Qul a'udzu birabbil-falaq. Min syarri ma khalaq. Wa min syarri ghasiqin idza waqab. Wa min syarrin-naffatsati fil-'uqad. Wa min syarri hasidin idza hasad.",
    translation:
      'Katakanlah: Aku berlindung kepada Tuhan yang menguasai subuh, dari kejahatan makhluk-Nya, dari kejahatan malam apabila telah gelap gulita, dari kejahatan penyihir yang meniup pada buhul-buhul, dan dari kejahatan orang yang dengki apabila ia dengki.',
  },
  {
    id: 'tahlil-4',
    title: '4. Surat An-Nas',
    repeat: '1x',
    arabic:
      'قُلْ أَعُوْذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ',
    latin:
      "Qul a'udzu birabbin-nas. Malikin-nas. Ilahin-nas. Min syarril-waswasil-khannas. Alladzi yuwaswisu fi shudurin-nas. Minal-jinnati wan-nas.",
    translation:
      'Katakanlah: Aku berlindung kepada Tuhan manusia, Raja manusia, Sembahan manusia, dari kejahatan bisikan setan yang bersembunyi, yang membisikkan kejahatan ke dalam dada manusia, dari golongan jin dan manusia.',
  },
  {
    id: 'tahlil-5',
    title: '5. Ayat Kursi (QS. Al-Baqarah: 255)',
    repeat: '1x',
    arabic:
      'اَللّٰهُ لَا إِلٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّوْمُ، لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ، لَهُ مَا فِى السَّمٰوٰتِ وَمَا فِى الْأَرْضِ، مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ، يَعْلَمُ مَا بَيْنَ أَيْدِيْهِمْ وَمَا خَلْفَهُمْ، وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ، وَسِعَ كُرْسِيُّهُ السَّمٰوٰتِ وَالْأَرْضَ، وَلَا يَؤُوْدُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيْمُ',
    latin:
      "Allahu la ilaha illa huwal-hayyul-qayyum, la ta'khudzuhu sinatuw wa la naum, lahu ma fis-samawati wa ma fil-ardh, man dzalladzi yasyfa'u 'indahu illa bi-idznih, ya'lamu ma baina aidihim wa ma khalfahum, wa la yuhithuna bisyai'im min 'ilmihi illa bima sya', wasi'a kursiyyuhus-samawati wal-ardh, wa la ya'uduhu hifzhuhuma wa huwal-'aliyyul-'azhim.",
    translation:
      'Allah, tidak ada Tuhan selain Dia Yang Maha Hidup lagi terus-menerus mengurus makhluk-Nya; tidak mengantuk dan tidak tidur. Milik-Nya apa yang di langit dan di bumi. Kursi-Nya meliputi langit dan bumi, dan Dia tidak merasa berat memelihara keduanya.',
  },
  {
    id: 'tahlil-6',
    title: '6. Istighfar',
    repeat: '3x',
    arabic: 'أَسْتَغْفِرُ اللّٰهَ الْعَظِيْمَ',
    latin: "Astaghfirullahal-'azhim.",
    translation: 'Aku memohon ampun kepada Allah Yang Maha Agung.',
  },
  {
    id: 'tahlil-7',
    title: '7. Kalimat Tahlil (Afdhaludz Dzikr)',
    repeat: '33x / 100x',
    arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ',
    latin: 'La ilaha illallah.',
    translation: 'Tiada Tuhan yang berhak disembah selain Allah.',
  },
  {
    id: 'tahlil-8',
    title: '8. Tasbih, Tahmid & Sholawat',
    repeat: '33x',
    arabic: 'سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ سُبْحَانَ اللّٰهِ الْعَظِيْمِ',
    latin: "Subhanallahi wa bihamdihi subhanallahil-'azhim.",
    translation: 'Maha Suci Allah dan segala puji bagi-Nya, Maha Suci Allah Yang Maha Agung.',
  },
];

export const DOA_TAHLIL: BacaanItem = {
  id: 'doa-tahlil',
  title: 'Doa Tahlil & Doa Arwah',
  arabic:
    'أَعُوْذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ، بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ. اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِيْنَ، حَمْدَ الشَّاكِرِيْنَ حَمْدَ النَّاعِمِيْنَ حَمْدًا يُوَافِيْ نِعَمَهُ وَيُكَافِئُ مَزِيْدَهُ. اَللّٰهُمَّ تَقَبَّلْ وَأَوْصِلْ ثَوَابَ مَا قَرَأْنَاهُ مِنَ الْقُرْآنِ الْعَظِيْمِ وَمَا هَلَّلْنَا وَمَا سَبَّحْنَا وَمَا اسْتَغْفَرْنَا وَمَا صَلَّيْنَا عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ هَدِيَّةً وَاصِلَةً وَرَحْمَةً نَازِلَةً وَبَرَكَةً شَامِلَةً إِلَى حَضَرَاتِ حَبِيْبِنَا وَشَفِيْعِنَا مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ وَإِلَى جَمِيْعِ أَرْوَاحِ أَهْلِ الْقُبُوْرِ مِنَ الْمُسْلِمِيْنَ وَالْمُسْلِمَاتِ. اَللّٰهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ وَعَافِهِمْ وَاعْفُ عَنْهُمْ.',
  latin:
    "A'udzu billahi minasy-syaithanir-rajim, bismillahirrahmanirrahim. Alhamdulillahi rabbil-'alamin, hamdasy-syakirin hamdan-na'imin hamday yuwafi ni'amahu wa yukafi-u mazidah. Allahumma taqabbal wa aushil tsawaba ma qara'nahu minal-qur'anil-'azhim wa ma hallalna wa ma sabbahna wa mastaghfarna wa ma shallaina 'ala sayyidina Muhammadin shallallahu 'alaihi wa sallam hadiyyatan washilatan wa rahmatan nazilatan wa barakatan syamilatan ila hadharati habibina wa syafi'ina Muhammadin shallallahu 'alaihi wa sallam wa ila jami'i arwahi ahlil-quburi minal-muslimina wal-muslimat. Allahummaghfirlahum warhamhum wa 'afihim wa'fu 'anhum.",
  translation:
    'Segala puji bagi Allah Tuhan semesta alam. Ya Allah, terimalah dan sampaikanlah pahala bacaan Al-Qur’an yang kami baca, bacaan tahlil, tasbih, istighfar, dan sholawat atas Nabi Muhammad SAW sebagai hadiah, rahmat, dan keberkahan bagi kekasih kami Nabi Muhammad SAW serta seluruh arwah ahli kubur kaum muslimin dan muslimat. Ya Allah, ampunilah mereka, rahmatilah mereka, sejahterakanlah mereka, dan maafkanlah kesalahan mereka.',
};
