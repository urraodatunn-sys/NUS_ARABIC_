/* ============================================================================
 * NUS ARABIC CENTER — DATA EKSTERNAL (data-nus.js)
 * Bagian 1: 18 Kategori, Nahwu & Shorof Lengkap, 4 Maharah, & Pustaka Online
 * ============================================================================ */

window.NUS_EXTRA_DATA = {
  mufrodatCategories: [
    'الأُسْرَةُ (Keluarga)',
    'الْمَدْرَسَةُ (Sekolah)',
    'الْبَيْتُ (Rumah)',
    'الطَّعَامُ وَالشَّرَابُ (Makanan & Minuman)',
    'الْأَلْوَانُ (Warna)',
    'الْمِهَنُ (Profesi)',
    'الْأَمَاكِنُ (Tempat)',
    'الْأَفْعَالُ (Kata Kerja)',
    'الصِّفَاتُ (Kata Sifat)',
    'التَّعَارُفُ (Perkenalan)',
    'الْمَرَافِقُ الْمَدْرَسِيَّةُ (Fasilitas Sekolah)',
    'الْأَدَوَاتُ الْمَدْرَسِيَّةُ (Peralatan Sekolah)',
    'الْأَلْوَانُ وَالْبَيْتُ (Warna & Rumah)',
    'الْوَقْتُ وَالْيَوْمِيَّاتُ (Waktu & Keseharian)',
    'الْهِوَايَةُ وَالرِّيَاضَةُ (Hobi & Olahraga)',
    'الْمِهْنَةُ وَالصِّحَّةُ (Profesi & Kesehatan)',
    'الطَّبِيْعَةُ وَالْبِيْئَةُ (Alam & Lingkungan)',
    'الْحَيَوَانَاتُ (Hewan)'
  ],

  // Array mufrodat akan diisi pada batch berikutnya (Kategori 1–18)
  mufrodat: [
    // =========================================================================
    // KATEGORI 1: الأُسْرَةُ (Keluarga)
    // =========================================================================
    { id: 'MK001', arab: 'أَبٌ', latin: 'Abun', arti: 'Ayah', kategori: 'الأُسْرَةُ (Keluarga)', tema: 'Anggota Keluarga', contohArab: 'أَبِيْ يَعْمَلُ فِي الْمَكْتَبِ', contohIndo: 'Ayahku bekerja di kantor.', gambar: '👨', kelas: 'Kelas VII' },
    { id: 'MK002', arab: 'أُمٌّ', latin: 'Ummun', arti: 'Ibu', kategori: 'الأُسْرَةُ (Keluarga)', tema: 'Anggota Keluarga', contohArab: 'أُمِّيْ تَطْبُخُ الطَّعَامَ فِي الْمَطْبَخِ', contohIndo: 'Ibuku memasak makanan di dapur.', gambar: '👩', kelas: 'Kelas VII' },
    { id: 'MK003', arab: 'أَخٌ كَبِيْرٌ', latin: 'Akhun Kabiirun', arti: 'Kakak Laki-laki', kategori: 'الأُسْرَةُ (Keluarga)', tema: 'Anggota Keluarga', contohArab: 'أَخِي الْكَبِيْرُ طَالِبٌ فِي الْجَامِعَةِ', contohIndo: 'Kakak laki-lakiku mahasiswa di universitas.', gambar: '👦', kelas: 'Kelas VII' },
    { id: 'MK004', arab: 'أُخْتٌ صَغِيْرَةٌ', latin: 'Ukhtun Shaghiiratun', arti: 'Adik Perempuan', kategori: 'الأُسْرَةُ (Keluarga)', tema: 'Anggota Keluarga', contohArab: 'أُخْتِي الصَّغِيْرَةُ تُحِبُّ الرَّسْمَ', contohIndo: 'Adik perempuanku suka menggambar.', gambar: '👧', kelas: 'Kelas VII' },
    { id: 'MK005', arab: 'جَدٌّ', latin: 'Jaddun', arti: 'Kakek', kategori: 'الأُسْرَةُ (Keluarga)', tema: 'Anggota Keluarga', contohArab: 'جَدِّيْ يَسْكُنُ فِي الْقَرْيَةِ', contohIndo: 'Kakekku tinggal di desa.', gambar: '👴', kelas: 'Kelas VII' },
    { id: 'MK006', arab: 'جَدَّةٌ', latin: 'Jaddatun', arti: 'Nenek', kategori: 'الأُسْرَةُ (Keluarga)', tema: 'Anggota Keluarga', contohArab: 'جَدَّتِيْ تُعَلِّمُنِي الْأَدَبَ', contohIndo: 'Nenekku mengajariku adab.', gambar: '👵', kelas: 'Kelas VII' },
    { id: 'MK007', arab: 'عَمٌّ', latin: 'Ammun', arti: 'Paman (dari Ayah)', kategori: 'الأُسْرَةُ (Keluarga)', tema: 'Kerabat', contohArab: 'عَمِّيْ طَبِيْبٌ فِي الْمُسْتَشْفَى', contohIndo: 'Pamanku seorang dokter di rumah sakit.', gambar: '🧔', kelas: 'Kelas VII' },
    { id: 'MK008', arab: 'عَمَّةٌ', latin: 'Ammatun', arti: 'Bibi (dari Ayah)', kategori: 'الأُسْرَةُ (Keluarga)', tema: 'Kerabat', contohArab: 'عَمَّتِيْ مُدَرِّسَةٌ نَشِيْطَةٌ', contohIndo: 'Bibiku seorang guru yang rajin.', gambar: '🧕', kelas: 'Kelas VII' },
    { id: 'MK009', arab: 'اِبْنٌ', latin: 'Ibnun', arti: 'Anak Laki-laki', kategori: 'الأُسْرَةُ (Keluarga)', tema: 'Anggota Keluarga', contohArab: 'هَذَا اِبْنُ عَمِّيْ', contohIndo: 'Ini anak laki-laki pamanku.', gambar: '🧒', kelas: 'Kelas VII' },
    { id: 'MK010', arab: 'بِنْتٌ', latin: 'Bintun', arti: 'Anak Perempuan', kategori: 'الأُسْرَةُ (Keluarga)', tema: 'Anggota Keluarga', contohArab: 'هَذِهِ بِنْتٌ ذَكِيَّةٌ', contohIndo: 'Ini anak perempuan yang cerdas.', gambar: '👧', kelas: 'Kelas VII' },

    // =========================================================================
    // KATEGORI 2: الْمَدْرَسَةُ (Sekolah)
    // =========================================================================
    { id: 'MK011', arab: 'مَدْرَسَةٌ', latin: 'Madrasatun', arti: 'Sekolah / Madrasah', kategori: 'الْمَدْرَسَةُ (Sekolah)', tema: 'Warga & Tempat Sekolah', contohArab: 'مَدْرَسَتُنَا نَظِيْفَةٌ وَكَبِيْرَةٌ', contohIndo: 'Madrasah kami bersih dan besar.', gambar: '🏫', kelas: 'Kelas VII' },
    { id: 'MK012', arab: 'تِلْمِيْذٌ', latin: 'Tilmiidzun', arti: 'Siswa (Laki-laki)', kategori: 'الْمَدْرَسَةُ (Sekolah)', tema: 'Warga Sekolah', contohArab: 'أَنَا تِلْمِيْذٌ فِي الصَّفِّ السَّابِعِ', contohIndo: 'Saya siswa di kelas tujuh.', gambar: '🎓', kelas: 'Kelas VII' },
    { id: 'MK013', arab: 'مُدَرِّسٌ', latin: 'Mudarrisun', arti: 'Guru (Laki-laki)', kategori: 'الْمَدْرَسَةُ (Sekolah)', tema: 'Warga Sekolah', contohArab: 'الْمُدَرِّسُ يَشْرَحُ الدَّرْسَ', contohIndo: 'Guru menjelaskan pelajaran.', gambar: '👨‍🏫', kelas: 'Kelas VII' },
    { id: 'MK014', arab: 'فَصْلٌ', latin: 'Fashlun', arti: 'Ruang Kelas', kategori: 'الْمَدْرَسَةُ (Sekolah)', tema: 'Ruangan', contohArab: 'نَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ فِي الْفَصْلِ', contohIndo: 'Kami belajar bahasa Arab di kelas.', gambar: '🚪', kelas: 'Kelas VII' },
    { id: 'MK015', arab: 'دَرْسٌ', latin: 'Darsun', arti: 'Pelajaran', kategori: 'الْمَدْرَسَةُ (Sekolah)', tema: 'Pembelajaran', contohArab: 'هَذَا الدَّرْسُ سَهْلٌ وَمُفِيْدٌ', contohIndo: 'Pelajaran ini mudah dan bermanfaat.', gambar: '📘', kelas: 'Kelas VII' },
    { id: 'MK016', arab: 'اِمْتِحَانٌ', latin: 'Imtihaanun', arti: 'Ujian', kategori: 'الْمَدْرَسَةُ (Sekolah)', tema: 'Evaluasi', contohArab: 'أَسْتَعِدُّ لِلِامْتِحَانِ النِّهَائِيِّ', contohIndo: 'Saya bersiap untuk ujian akhir.', gambar: '📝', kelas: 'Kelas VII' },
    { id: 'MK017', arab: 'وَاجِبٌ مَنْزِلِيٌّ', latin: 'Waajibun Manziliyyun', arti: 'Pekerjaan Rumah (PR)', kategori: 'الْمَدْرَسَةُ (Sekolah)', tema: 'Pembelajaran', contohArab: 'أَكْتُبُ الْوَاجِبَ الْمَنْزِلِيَّ فِي الْبَيْتِ', contohIndo: 'Saya mengerjakan PR di rumah.', gambar: '📓', kelas: 'Kelas VII' },
    { id: 'MK018', arab: 'جَدْوَلُ الدُّرُوْسِ', latin: 'Jadwalud Duruusi', arti: 'Jadwal Pelajaran', kategori: 'الْمَدْرَسَةُ (Sekolah)', tema: 'Pembelajaran', contohArab: 'أَنْظُرُ إِلَى جَدْوَلِ الدُّرُوْسِ', contohIndo: 'Saya melihat jadwal pelajaran.', gambar: '📅', kelas: 'Kelas VII' },
    { id: 'MK019', arab: 'رَئِيْسُ الْمَدْرَسَةِ', latin: 'Ra-iisul Madrasati', arti: 'Kepala Sekolah', kategori: 'الْمَدْرَسَةُ (Sekolah)', tema: 'Warga Sekolah', contohArab: 'رَئِيْسُ الْمَدْرَسَةِ يُلْقِي الْكَلِمَةَ', contohIndo: 'Kepala sekolah menyampaikan sambutan.', gambar: '👔', kelas: 'Kelas VII' },
    { id: 'MK020', arab: 'زَمِيْلٌ', latin: 'Zamiilun', arti: 'Teman Sekelas', kategori: 'الْمَدْرَسَةُ (Sekolah)', tema: 'Warga Sekolah', contohArab: 'أُحِبُّ زَمِيْلِي فِي الْفَصْلِ', contohIndo: 'Saya menyayangi teman sekelasku.', gambar: '🤝', kelas: 'Kelas VII' },

    // =========================================================================
    // KATEGORI 3: الْبَيْتُ (Rumah)
    // =========================================================================
    { id: 'MK021', arab: 'بَيْتٌ', latin: 'Baytun', arti: 'Rumah', kategori: 'الْبَيْتُ (Rumah)', tema: 'Bangunan Rumah', contohArab: 'بَيْتِيْ قَرِيْبٌ مِنَ الْمَسْجِدِ', contohIndo: 'Rumahku dekat dari masjid.', gambar: '🏡', kelas: 'Kelas VII' },
    { id: 'MK022', arab: 'غُرْفَةُ النَّوْمِ', latin: 'Ghurfatun Nawmi', arti: 'Kamar Tidur', kategori: 'الْبَيْتُ (Rumah)', tema: 'Ruangan Rumah', contohArab: 'أَنَامُ فِي غُرْفَةِ النَّوْمِ لَيْلًا', contohIndo: 'Saya tidur di kamar tidur pada malam hari.', gambar: '🛏️', kelas: 'Kelas VII' },
    { id: 'MK023', arab: 'غُرْفَةُ الْجُلُوْسِ', latin: 'Ghurfatul Juluusi', arti: 'Ruang Tamu', kategori: 'الْبَيْتُ (Rumah)', tema: 'Ruangan Rumah', contohArab: 'نَسْتَقْبِلُ الضُّيُوْفَ فِي غُرْفَةِ الْجُلُوْسِ', contohIndo: 'Kami menyambut tamu di ruang tamu.', gambar: '🛋️', kelas: 'Kelas VII' },
    { id: 'MK024', arab: 'غُرْفَةُ الْأَكْلِ', latin: 'Ghurfatul Akli', arti: 'Ruang Makan', kategori: 'الْبَيْتُ (Rumah)', tema: 'Ruangan Rumah', contohArab: 'نَتَنَاوَلُ الْعَشَاءَ فِي غُرْفَةِ الْأَكْلِ', contohIndo: 'Kami makan malam di ruang makan.', gambar: '🍽️', kelas: 'Kelas VII' },
    { id: 'MK025', arab: 'مَطْبَخٌ', latin: 'Mathbakhun', arti: 'Dapur', kategori: 'الْبَيْتُ (Rumah)', tema: 'Ruangan Rumah', contohArab: 'الْمَطْبَخُ نَظِيْفٌ وَمُنَظَّمٌ', contohIndo: 'Dapur itu bersih dan rapi.', gambar: '🍳', kelas: 'Kelas VII' },
    { id: 'MK026', arab: 'حَمَّامٌ', latin: 'Hammaamun', arti: 'Kamar Mandi', kategori: 'الْبَيْتُ (Rumah)', tema: 'Ruangan Rumah', contohArab: 'أَتَوَضَّأُ فِي الْحَمَّامِ', contohIndo: 'Saya berwudhu di kamar mandi.', gambar: '🚿', kelas: 'Kelas VII' },
    { id: 'MK027', arab: 'بَابٌ', latin: 'Baabun', arti: 'Pintu', kategori: 'الْبَيْتُ (Rumah)', tema: 'Bagian Rumah', contohArab: 'أُغْلِقُ الْبَابَ مَسَاءً', contohIndo: 'Saya menutup pintu pada sore hari.', gambar: '🚪', kelas: 'Kelas VII' },
    { id: 'MK028', arab: 'نَافِذَةٌ', latin: 'Naafidzatun', arti: 'Jendela', kategori: 'الْبَيْتُ (Rumah)', tema: 'Bagian Rumah', contohArab: 'أَفْتَحُ النَّافِذَةَ لِيَدْخُلَ الْهَوَاءُ', contohIndo: 'Saya membuka jendela agar udara masuk.', gambar: '🪟', kelas: 'Kelas VII' },
    { id: 'MK029', arab: 'سَرِيْرٌ', latin: 'Sariirun', arti: 'Tempat Tidur / Ranjang', kategori: 'الْبَيْتُ (Rumah)', tema: 'Perabot Rumah', contohArab: 'أُرَتِّبُ السَّرِيْرَ صَبَاحًا', contohIndo: 'Saya merapikan tempat tidur di pagi hari.', gambar: '🛏️', kelas: 'Kelas VII' },
    { id: 'MK030', arab: 'حَدِيْقَةٌ', latin: 'Hadiiqatun', arti: 'Taman / Halaman', kategori: 'الْبَيْتُ (Rumah)', tema: 'Bagian Rumah', contohArab: 'فِي الْحَدِيْقَةِ أَزْهَارٌ جَمِيْلَةٌ', contohIndo: 'Di taman ada bunga-bunga indah.', gambar: '🌺', kelas: 'Kelas VII' },

    // =========================================================================
    // KATEGORI 4: الطَّعَامُ وَالشَّرَابُ (Makanan & Minuman)
    // =========================================================================
    { id: 'MK031', arab: 'خُبْزٌ', latin: 'Khubzun', arti: 'Roti', kategori: 'الطَّعَامُ وَالشَّرَابُ (Makanan & Minuman)', tema: 'Makanan', contohArab: 'آكُلُ الْخُبْزَ فِي الْفُطُوْرِ', contohIndo: 'Saya makan roti saat sarapan.', gambar: '🍞', kelas: 'Kelas VIII' },
    { id: 'MK032', arab: 'أَرُزٌّ', latin: 'Aruzzun', arti: 'Nasi / Beras', kategori: 'الطَّعَامُ وَالشَّرَابُ (Makanan & Minuman)', tema: 'Makanan Pokok', contohArab: 'الْأَرُزُّ طَعَامٌ مَشْهُوْرٌ', contohIndo: 'Nasi adalah makanan yang terkenal.', gambar: '🍚', kelas: 'Kelas VIII' },
    { id: 'MK033', arab: 'لَحْمٌ', latin: 'Lahmun', arti: 'Daging', kategori: 'الطَّعَامُ وَالشَّرَابُ (Makanan & Minuman)', tema: 'Lauk Pauk', contohArab: 'أُحِبُّ اللَّحْمَ الْمَشْوِيَّ', contohIndo: 'Saya suka daging panggang.', gambar: '🥩', kelas: 'Kelas VIII' },
    { id: 'MK034', arab: 'سَمَكٌ', latin: 'Samakun', arti: 'Ikan', kategori: 'الطَّعَامُ وَالشَّرَابُ (Makanan & Minuman)', tema: 'Lauk Pauk', contohArab: 'السَّمَكُ مَصْدَرٌ جَيِّدٌ لِلْبُرُوْتِيْنِ', contohIndo: 'Ikan adalah sumber protein yang baik.', gambar: '🐟', kelas: 'Kelas VIII' },
    { id: 'MK035', arab: 'بَيْضَةٌ', latin: 'Baydhatun', arti: 'Telur', kategori: 'الطَّعَامُ وَالشَّرَابُ (Makanan & Minuman)', tema: 'Lauk Pauk', contohArab: 'أَتَنَاوَلُ بَيْضَةً مَسْلُوْقَةً', contohIndo: 'Saya makan sebutir telur rebus.', gambar: '🥚', kelas: 'Kelas VIII' },
    { id: 'MK036', arab: 'فَاكِهَةٌ', latin: 'Faakihatun', arti: 'Buah-buahan', kategori: 'الطَّعَامُ وَالشَّرَابُ (Makanan & Minuman)', tema: 'Makanan Sehat', contohArab: 'الْفَاكِهَةُ الطَّازَجَةُ لَذِيْذَةٌ', contohIndo: 'Buah segar itu lezat.', gambar: '🍎', kelas: 'Kelas VIII' },
    { id: 'MK037', arab: 'مَاءٌ', latin: 'Maa-un', arti: 'Air', kategori: 'الطَّعَامُ وَالشَّرَابُ (Makanan & Minuman)', tema: 'Minuman', contohArab: 'أَشْرَبُ الْمَاءَ النَّقِيَّ', contohIndo: 'Saya minum air yang bersih.', gambar: '💧', kelas: 'Kelas VIII' },
    { id: 'MK038', arab: 'حَلِيْبٌ', latin: 'Haliibun', arti: 'Susu', kategori: 'الطَّعَامُ وَالشَّرَابُ (Makanan & Minuman)', tema: 'Minuman', contohArab: 'الْحَلِيْبُ مُفِيْدٌ لِلْعِظَامِ', contohIndo: 'Susu bermanfaat untuk tulang.', gambar: '🥛', kelas: 'Kelas VIII' },
    { id: 'MK039', arab: 'شَايٌ', latin: 'Syaayun', arti: 'Teh', kategori: 'الطَّعَامُ وَالشَّرَابُ (Makanan & Minuman)', tema: 'Minuman', contohArab: 'يَشْرَبُ أَبِي الشَّايَ الدَّافِئَ', contohIndo: 'Ayahku minum teh hangat.', gambar: '🍵', kelas: 'Kelas VIII' },
    { id: 'MK040', arab: 'عَصِيْرٌ', latin: 'Ashiirun', arti: 'Jus Buah', kategori: 'الطَّعَامُ وَالشَّرَابُ (Makanan & Minuman)', tema: 'Minuman', contohArab: 'أُحِبُّ عَصِيْرَ الْبُرْتُقَالِ', contohIndo: 'Saya suka jus jeruk.', gambar: '🧃', kelas: 'Kelas VIII' },

    // =========================================================================
    // KATEGORI 5: الْأَلْوَانُ (Warna)
    // =========================================================================
    { id: 'MK041', arab: 'أَبْيَضُ / بَيْضَاءُ', latin: 'Abyadhu / Baydhaa-u', arti: 'Putih', kategori: 'الْأَلْوَانُ (Warna)', tema: 'Warna Dasar', contohArab: 'لَوْنُ الْقَمِيْصِ أَبْيَضُ', contohIndo: 'Warna kemeja itu putih.', gambar: '🤍', kelas: 'Kelas VII' },
    { id: 'MK042', arab: 'أَسْوَدُ / سَوْدَاءُ', latin: 'Aswadu / Sawdaa-u', arti: 'Hitam', kategori: 'الْأَلْوَانُ (Warna)', tema: 'Warna Dasar', contohArab: 'الْحِذَاءُ لَوْنُهُ أَسْوَدُ', contohIndo: 'Sepatu itu warnanya hitam.', gambar: '🖤', kelas: 'Kelas VII' },
    { id: 'MK043', arab: 'أَحْمَرُ / حَمْرَاءُ', latin: 'Ahmaru / Hamraa-u', arti: 'Merah', kategori: 'الْأَلْوَانُ (Warna)', tema: 'Warna Dasar', contohArab: 'الْوَرْدَةُ لَوْنُهَا أَحْمَرُ', contohIndo: 'Bunga mawar itu warnanya merah.', gambar: '❤️', kelas: 'Kelas VII' },
    { id: 'MK044', arab: 'أَخْضَرُ / خَضْرَاءُ', latin: 'Akhdharu / Khadhraa-u', arti: 'Hijau', kategori: 'الْأَلْوَانُ (Warna)', tema: 'Warna Alam', contohArab: 'لَوْنُ الْأَوْرَاقِ أَخْضَرُ', contohIndo: 'Warna dedaunan itu hijau.', gambar: '💚', kelas: 'Kelas VII' },
    { id: 'MK045', arab: 'أَزْرَقُ / زَرْقَاءُ', latin: 'Azraqu / Zarqaa-u', arti: 'Biru', kategori: 'الْأَلْوَانُ (Warna)', tema: 'Warna Alam', contohArab: 'السَّمَاءُ الصَّافِيَةُ زَرْقَاءُ', contohIndo: 'Langit yang cerah berwarna biru.', gambar: '💙', kelas: 'Kelas VII' },
    { id: 'MK046', arab: 'أَصْفَرُ / صَفْرَاءُ', latin: 'Ashfaru / Shafraa-u', arti: 'Kuning', kategori: 'الْأَلْوَانُ (Warna)', tema: 'Warna Dasar', contohArab: 'الْمَوْزُ لَوْنُهُ أَصْفَرُ', contohIndo: 'Pisang itu warnanya kuning.', gambar: '💛', kelas: 'Kelas VII' },
    { id: 'MK047', arab: 'بُرْتُقَالِيٌّ', latin: 'Burtuqaaliyyun', arti: 'Oranye / Jingga', kategori: 'الْأَلْوَانُ (Warna)', tema: 'Warna Sekunder', contohArab: 'هَذِهِ الْحَقِيْبَةُ بُرْتُقَالِيَّةٌ', contohIndo: 'Tas ini berwarna oranye.', gambar: '🧡', kelas: 'Kelas VII' },
    { id: 'MK048', arab: 'بَنَفْسَجِيٌّ', latin: 'Banafsajiyyun', arti: 'Ungu', kategori: 'الْأَلْوَانُ (Warna)', tema: 'Warna Sekunder', contohArab: 'لَوْنُ الزَّهْرَةِ بَنَفْسَجِيٌّ', contohIndo: 'Warna bunga itu ungu.', gambar: '💜', kelas: 'Kelas VII' },
    { id: 'MK049', arab: 'بُنِّيٌّ', latin: 'Bunniyyun', arti: 'Cokelat', kategori: 'الْأَلْوَانُ (Warna)', tema: 'Warna Sekunder', contohArab: 'الطَّاوِلَةُ لَوْنُهَا بُنِّيٌّ', contohIndo: 'Meja itu warnanya cokelat.', gambar: '🤎', kelas: 'Kelas VII' },
    { id: 'MK050', arab: 'رَمَادِيٌّ', latin: 'Ramaadiyyun', arti: 'Abu-abu', kategori: 'الْأَلْوَانُ (Warna)', tema: 'Warna Netral', contohArab: 'السَّحَابُ لَوْنُهُ رَمَادِيٌّ', contohIndo: 'Awan itu warnanya abu-abu.', gambar: '🩶', kelas: 'Kelas VII' },

    // =========================================================================
    // KATEGORI 6: الْمِهَنُ (Profesi)
    // =========================================================================
    { id: 'MK051', arab: 'طَبِيْبٌ', latin: 'Thabiibun', arti: 'Dokter', kategori: 'الْمِهَنُ (Profesi)', tema: 'Kesehatan', contohArab: 'الطَّبِيْبُ يُعَالِجُ الْمَرْضَى', contohIndo: 'Dokter mengobati para pasien.', gambar: '🩺', kelas: 'Kelas VIII' },
    { id: 'MK052', arab: 'مُهَنْدِسٌ', latin: 'Muhandisun', arti: 'Insinyur / Arsitek', kategori: 'الْمِهَنُ (Profesi)', tema: 'Teknik', contohArab: 'الْمُهَنْدِسُ يَبْنِي الْمَبَانِيَ', contohIndo: 'Insinyur membangun gedung-gedung.', gambar: '👷', kelas: 'Kelas VIII' },
    { id: 'MK053', arab: 'فَلَّاحٌ', latin: 'Fallaahun', arti: 'Petani', kategori: 'الْمِهَنُ (Profesi)', tema: 'Pertanian', contohArab: 'الْفَلَّاحُ يَزْرَعُ الْأَرُزَّ فِي الْحَقْلِ', contohIndo: 'Petani menanam padi di sawah.', gambar: '🌾', kelas: 'Kelas VIII' },
    { id: 'MK054', arab: 'تَاجِرٌ', latin: 'Taajirun', arti: 'Pedagang', kategori: 'الْمِهَنُ (Profesi)', tema: 'Ekonomi', contohArab: 'التَّاجِرُ يَبِيْعُ الْبَضَائِعَ فِي السُّوْقِ', contohIndo: 'Pedagang menjual barang dagangan di pasar.', gambar: '🏪', kelas: 'Kelas VIII' },
    { id: 'MK055', arab: 'شُرْطِيٌّ', latin: 'Syurthiyyun', arti: 'Polisi', kategori: 'الْمِهَنُ (Profesi)', tema: 'Keamanan', contohArab: 'الشُّرْطِيُّ يُنَظِّمُ الْمُرُوْرَ', contohIndo: 'Polisi mengatur lalu lintas.', gambar: '👮', kelas: 'Kelas VIII' },
    { id: 'MK056', arab: 'طَيَّارٌ', latin: 'Thayyaarun', arti: 'Pilot', kategori: 'الْمِهَنُ (Profesi)', tema: 'Transportasi', contohArab: 'الطَّيَّارُ يَقُوْدُ الطَّائِرَةَ', contohIndo: 'Pilot menerbangkan pesawat.', gambar: '👨‍✈️', kelas: 'Kelas VIII' },
    { id: 'MK057', arab: 'صَحَفِيٌّ', latin: 'Shahafiyyun', arti: 'Wartawan / Jurnalis', kategori: 'الْمِهَنُ (Profesi)', tema: 'Media', contohArab: 'الصَّحَفِيُّ يَكْتُبُ الْأَخْبَارَ', contohIndo: 'Wartawan menulis berita.', gambar: '📰', kelas: 'Kelas VIII' },
    { id: 'MK058', arab: 'سَائِقٌ', latin: 'Saa-iqun', arti: 'Sopir', kategori: 'الْمِهَنُ (Profesi)', tema: 'Transportasi', contohArab: 'السَّائِقُ يَقُوْدُ الْحَافِلَةَ بِحَذَرٍ', contohIndo: 'Sopir mengendarai bus dengan hati-hati.', gambar: '🚗', kelas: 'Kelas VIII' },
    { id: 'MK059', arab: 'طَبَّاخٌ', latin: 'Thabbaakhun', arti: 'Koki / Juru Masak', kategori: 'الْمِهَنُ (Profesi)', tema: 'Kuliner', contohArab: 'الطَّبَّاخُ يُعِدُّ الطَّعَامَ اللَّذِيْذَ', contohIndo: 'Koki menyiapkan makanan yang lezat.', gambar: '👨‍🍳', kelas: 'Kelas VIII' },
    { id: 'MK060', arab: 'مُبَرْمِجٌ', latin: 'Mubarmijun', arti: 'Programmer', kategori: 'الْمِهَنُ (Profesi)', tema: 'Teknologi', contohArab: 'الْمُبَرْمِجُ يَصْنَعُ التَّطْبِيْقَاتِ', contohIndo: 'Programmer membuat aplikasi.', gambar: '💻', kelas: 'Kelas VIII' },
 // =========================================================================
    // KATEGORI 7: الْأَمَاكِنُ (Tempat)
    // =========================================================================
    { id: 'MK061', arab: 'مَسْجِدٌ', latin: 'Masjidun', arti: 'Masjid', kategori: 'الْأَمَاكِنُ (Tempat)', tema: 'Tempat Ibadah', contohArab: 'نُصَلِّي الْجَمَاعَةَ فِي الْمَسْجِدِ', contohIndo: 'Kami shalat berjamaah di masjid.', gambar: '🕌', kelas: 'Kelas VII' },
    { id: 'MK062', arab: 'سُوْقٌ', latin: 'Suuqun', arti: 'Pasar', kategori: 'الْأَمَاكِنُ (Tempat)', tema: 'Tempat Umum', contohArab: 'أُمِّيْ تَشْتَرِي الْخُضْرَوَاتِ فِي السُّوْقِ', contohIndo: 'Ibuku membeli sayuran di pasar.', gambar: '🛒', kelas: 'Kelas VII' },
    { id: 'MK063', arab: 'مُسْتَشْفَى', latin: 'Mustasyfaa', arti: 'Rumah Sakit', kategori: 'الْأَمَاكِنُ (Tempat)', tema: 'Kesehatan', contohArab: 'الطَّبِيْبُ يَعْمَلُ فِي الْمُسْتَشْفَى', contohIndo: 'Dokter bekerja di rumah sakit.', gambar: '🏥', kelas: 'Kelas VII' },
    { id: 'MK064', arab: 'مَطَارٌ', latin: 'Mathaarun', arti: 'Bandara', kategori: 'الْأَمَاكِنُ (Tempat)', tema: 'Transportasi', contohArab: 'نَذْهَبُ إِلَى الْمَطَارِ بِالسَّيَّارَةِ', contohIndo: 'Kami pergi ke bandara naik mobil.', gambar: '✈️', kelas: 'Kelas VIII' },
    { id: 'MK065', arab: 'مَحَطَّةٌ', latin: 'Mahaththatun', arti: 'Stasiun / Terminal', kategori: 'الْأَمَاكِنُ (Tempat)', tema: 'Transportasi', contohArab: 'يَتَوَقَّفُ الْقِطَارُ فِي الْمَحَطَّةِ', contohIndo: 'Kereta berhenti di stasiun.', gambar: '🚉', kelas: 'Kelas VIII' },
    { id: 'MK066', arab: 'مَطْعَمٌ', latin: 'Math-amun', arti: 'Restoran / Rumah Makan', kategori: 'الْأَمَاكِنُ (Tempat)', tema: 'Tempat Umum', contohArab: 'نَأْكُلُ الْغَدَاءَ فِي الْمَطْعَمِ', contohIndo: 'Kami makan siang di restoran.', gambar: '🍽️', kelas: 'Kelas VIII' },
    { id: 'MK067', arab: 'شَاطِئٌ', latin: 'Syaathi-un', arti: 'Pantai', kategori: 'الْأَمَاكِنُ (Tempat)', tema: 'Wisata Alam', contohArab: 'نُشَاهِدُ الْبَحْرَ عَلَى الشَّاطِئِ', contohIndo: 'Kami melihat laut di pantai.', gambar: '🏖️', kelas: 'Kelas IX' },
    { id: 'MK068', arab: 'جَبَلٌ', latin: 'Jabalun', arti: 'Gunung', kategori: 'الْأَمَاكِنُ (Tempat)', tema: 'Wisata Alam', contohArab: 'الْجَبَلُ مُرْتَفِعٌ وَأَخْضَرُ', contohIndo: 'Gunung itu tinggi dan hijau.', gambar: '⛰️', kelas: 'Kelas IX' },
    { id: 'MK069', arab: 'نَهْرٌ', latin: 'Nahrun', arti: 'Sungai', kategori: 'الْأَمَاكِنُ (Tempat)', tema: 'Wisata Alam', contohArab: 'مَاءُ النَّهْرِ صَافٍ وَعَذْبٌ', contohIndo: 'Air sungai itu jernih dan tawar.', gambar: '🏞️', kelas: 'Kelas IX' },
    { id: 'MK070', arab: 'قَرْيَةٌ', latin: 'Qaryatun', arti: 'Desa / Kampung', kategori: 'الْأَمَاكِنُ (Tempat)', tema: 'Lingkungan', contohArab: 'الْهَوَاءُ فِي الْقَرْيَةِ نَقِيٌّ', contohIndo: 'Udara di desa itu bersih.', gambar: '🏡', kelas: 'Kelas VII' },

    // =========================================================================
    // KATEGORI 8: الْأَفْعَالُ (Kata Kerja)
    // =========================================================================
    { id: 'MK071', arab: 'قَرَأَ / يَقْرَأُ', latin: 'Qara-a / Yaqra-u', arti: 'Membaca', kategori: 'الْأَفْعَالُ (Kata Kerja)', tema: 'Belajar', contohArab: 'يَقْرَأُ التِّلْمِيْذُ الْقُرْآنَ', contohIndo: 'Siswa itu membaca Al-Qur\'an.', gambar: '📖', kelas: 'Kelas VIII' },
    { id: 'MK072', arab: 'كَتَبَ / يَكْتُبُ', latin: 'Kataba / Yaktubu', arti: 'Menulis', kategori: 'الْأَفْعَالُ (Kata Kerja)', tema: 'Belajar', contohArab: 'أَكْتُبُ الدَّرْسَ فِي الدَّفْتَرِ', contohIndo: 'Saya menulis pelajaran di buku tulis.', gambar: '✍️', kelas: 'Kelas VIII' },
    { id: 'MK073', arab: 'ذَهَبَ / يَذْهَبُ', latin: 'Dzahaba / Yadzhabu', arti: 'Pergi', kategori: 'الْأَفْعَالُ (Kata Kerja)', tema: 'Aktivitas Harian', contohArab: 'أَذْهَبُ إِلَى الْمَدْرَسَةِ صَبَاحًا', contohIndo: 'Saya pergi ke madrasah pagi hari.', gambar: '🚶', kelas: 'Kelas VIII' },
    { id: 'MK074', arab: 'رَجَعَ / يَرْجِعُ', latin: 'Raja-a / Yarji-u', arti: 'Pulang / Kembali', kategori: 'الْأَفْعَالُ (Kata Kerja)', tema: 'Aktivitas Harian', contohArab: 'أَرْجِعُ مِنَ الْمَدْرَسَةِ نَهَارًا', contohIndo: 'Saya pulang dari madrasah siang hari.', gambar: '🏠', kelas: 'Kelas VIII' },
    { id: 'MK075', arab: 'جَلَسَ / يَجْلِسُ', latin: 'Jalasa / Yajlisu', arti: 'Duduk', kategori: 'الْأَفْعَالُ (Kata Kerja)', tema: 'Aktivitas Kelas', contohArab: 'يَجْلِسُ الطَّالِبُ عَلَى الْكُرْسِيِّ', contohIndo: 'Pelajar itu duduk di atas kursi.', gambar: '🪑', kelas: 'Kelas VIII' },
    { id: 'MK076', arab: 'أَكَلَ / يَأْكُلُ', latin: 'Akala / Ya-kulu', arti: 'Makan', kategori: 'الْأَفْعَالُ (Kata Kerja)', tema: 'Aktivitas Harian', contohArab: 'نَأْكُلُ الطَّعَامَ الْحَلَالَ', contohIndo: 'Kami makan makanan yang halal.', gambar: '🍽️', kelas: 'Kelas VIII' },
    { id: 'MK077', arab: 'شَرِبَ / يَشْرَبُ', latin: 'Syariba / Yasyrabu', arti: 'Minum', kategori: 'الْأَفْعَالُ (Kata Kerja)', tema: 'Aktivitas Harian', contohArab: 'يَشْرَبُ أَخِي الْمَاءَ', contohIndo: 'Saudaraku minum air.', gambar: '🥤', kelas: 'Kelas VIII' },
    { id: 'MK078', arab: 'سَمِعَ / يَسْمَعُ', latin: 'Sami-a / Yasma-u', arti: 'Mendengar', kategori: 'الْأَفْعَالُ (Kata Kerja)', tema: 'Belajar', contohArab: 'نَسْمَعُ شَرْحَ الْمُدَرِّسِ', contohIndo: 'Kami mendengar penjelasan guru.', gambar: '👂', kelas: 'Kelas VIII' },
    { id: 'MK079', arab: 'نَظَرَ / يَنْظُرُ', latin: 'Nazhara / Yanzhuru', arti: 'Melihat / Memandang', kategori: 'الْأَفْعَالُ (Kata Kerja)', tema: 'Belajar', contohArab: 'أَنْظُرُ إِلَى السَّبُّوْرَةِ', contohIndo: 'Saya melihat ke papan tulis.', gambar: '👀', kelas: 'Kelas VIII' },
    { id: 'MK080', arab: 'فَتَحَ / يَفْتَحُ', latin: 'Fataha / Yaftahu', arti: 'Membuka', kategori: 'الْأَفْعَالُ (Kata Kerja)', tema: 'Aktivitas Kelas', contohArab: 'اِفْتَحِ الْكِتَابَ يَا صَدِيْقِيْ', contohIndo: 'Bukalah buku itu wahai temanku.', gambar: '📂', kelas: 'Kelas VIII' },

    // =========================================================================
    // KATEGORI 9: الصِّفَاتُ (Kata Sifat)
    // =========================================================================
    { id: 'MK081', arab: 'كَبِيْرٌ / كَبِيْرَةٌ', latin: 'Kabiirun / Kabiiratun', arti: 'Besar', kategori: 'الصِّفَاتُ (Kata Sifat)', tema: 'Ukuran', contohArab: 'الْمَسْجِدُ كَبِيْرٌ جِدًّا', contohIndo: 'Masjid itu sangat besar.', gambar: '🏛️', kelas: 'Kelas VII' },
    { id: 'MK082', arab: 'صَغِيْرٌ / صَغِيْرَةٌ', latin: 'Shaghiirun / Shaghiiratun', arti: 'Kecil', kategori: 'الصِّفَاتُ (Kata Sifat)', tema: 'Ukuran', contohArab: 'لِيْ قِطَّةٌ صَغِيْرَةٌ', contohIndo: 'Saya punya kucing kecil.', gambar: '🐈', kelas: 'Kelas VII' },
    { id: 'MK083', arab: 'نَظِيْفٌ / نَظِيْفَةٌ', latin: 'Nazhiifun / Nazhiifatun', arti: 'Bersih', kategori: 'الصِّفَاتُ (Kata Sifat)', tema: 'Kebersihan', contohArab: 'النَّظَافَةُ مِنَ الْإِيْمَانِ', contohIndo: 'Kebersihan adalah sebagian dari iman.', gambar: '✨', kelas: 'Kelas VII' },
    { id: 'MK084', arab: 'جَمِيْلٌ / جَمِيْلَةٌ', latin: 'Jamiilun / Jamiilatun', arti: 'Indah / Bagus', kategori: 'الصِّفَاتُ (Kata Sifat)', tema: 'Keindahan', contohArab: 'الْحَدِيْقَةُ جَمِيْلَةٌ', contohIndo: 'Taman itu indah.', gambar: '🌟', kelas: 'Kelas VII' },
    { id: 'MK085', arab: 'جَدِيْدٌ / جَدِيْدَةٌ', latin: 'Jadiidun / Jadiidatun', arti: 'Baru', kategori: 'الصِّفَاتُ (Kata Sifat)', tema: 'Kondisi', contohArab: 'هَذَا كِتَابٌ جَدِيْدٌ', contohIndo: 'Ini adalah buku baru.', gambar: '🆕', kelas: 'Kelas VII' },
    { id: 'MK086', arab: 'قَدِيْمٌ / قَدِيْمَةٌ', latin: 'Qadiimun / Qadiimatun', arti: 'Lama / Tua', kategori: 'الصِّفَاتُ (Kata Sifat)', tema: 'Kondisi', contohArab: 'الْمَبْنَى قَدِيْمٌ وَلَكِنَّهُ قَوِيٌّ', contohIndo: 'Gedung itu tua tetapi kuat.', gambar: '🏺', kelas: 'Kelas VIII' },
    { id: 'MK087', arab: 'سَهْلٌ / سَهْلَةٌ', latin: 'Sahlun / Sahlatun', arti: 'Mudah', kategori: 'الصِّفَاتُ (Kata Sifat)', tema: 'Belajar', contohArab: 'اللُّغَةُ الْعَرَبِيَّةُ سَهْلَةٌ', contohIndo: 'Bahasa Arab itu mudah.', gambar: '😊', kelas: 'Kelas VIII' },
    { id: 'MK088', arab: 'صَعْبٌ / صَعْبَةٌ', latin: 'Sha-bun / Sha-batun', arti: 'Sulit / Susah', kategori: 'الصِّفَاتُ (Kata Sifat)', tema: 'Belajar', contohArab: 'السُّؤَالُ لَيْسَ صَعْبًا', contohIndo: 'Soalnya tidak sulit.', gambar: '🤔', kelas: 'Kelas VIII' },
    { id: 'MK089', arab: 'مُجْتَهِدٌ / مُجْتَهِدَةٌ', latin: 'Mujtahidun / Mujtahidatun', arti: 'Rajin / Tekun', kategori: 'الصِّفَاتُ (Kata Sifat)', tema: 'Karakter', contohArab: 'التِّلْمِيْذُ الْمُجْتَهِدُ يَنْجَحُ', contohIndo: 'Siswa yang rajin akan berhasil.', gambar: '🏆', kelas: 'Kelas IX' },
    { id: 'MK090', arab: 'مَسْرُوْرٌ / مَسْرُوْرَةٌ', latin: 'Masruurun / Masruuratun', arti: 'Senang / Gembira', kategori: 'الصِّفَاتُ (Kata Sifat)', tema: 'Perasaan', contohArab: 'أَنَا مَسْرُوْرٌ بِلِقَائِكَ', contohIndo: 'Saya senang bertemu denganmu.', gambar: '😄', kelas: 'Kelas VII' },

    // =========================================================================
    // KATEGORI 10: التَّعَارُفُ (Perkenalan)
    // =========================================================================
    { id: 'MK091', arab: 'أَهْلًا وَسَهْلًا', latin: 'Ahlan wa Sahlan', arti: 'Selamat Datang', kategori: 'التَّعَارُفُ (Perkenalan)', tema: 'Sapaan', contohArab: 'أَهْلًا وَسَهْلًا فِي مَدْرَسَتِنَا', contohIndo: 'Selamat datang di madrasah kami.', gambar: '👋', kelas: 'Kelas VII' },
    { id: 'MK092', arab: 'صَبَاحُ الْخَيْرِ', latin: 'Shabaahul Khairi', arti: 'Selamat Pagi', kategori: 'التَّعَارُفُ (Perkenalan)', tema: 'Sapaan', contohArab: 'صَبَاحُ الْخَيْرِ يَا أُسْتَاذُ', contohIndo: 'Selamat pagi wahai guru.', gambar: '🌅', kelas: 'Kelas VII' },
    { id: 'MK093', arab: 'مَسَاءُ الْخَيْرِ', latin: 'Masaa-ul Khairi', arti: 'Selamat Sore', kategori: 'التَّعَارُفُ (Perkenalan)', tema: 'Sapaan', contohArab: 'مَسَاءُ الْخَيْرِ يَا صَدِيْقِيْ', contohIndo: 'Selamat sore wahai temanku.', gambar: '🌇', kelas: 'Kelas VII' },
    { id: 'MK094', arab: 'كَيْفَ حَالُكَ؟', latin: 'Kayfa Haaluka?', arti: 'Bagaimana Kabarmu?', kategori: 'التَّعَارُفُ (Perkenalan)', tema: 'Percakapan', contohArab: 'كَيْفَ حَالُكَ؟ بِخَيْرٍ وَالْحَمْدُ لِلَّهِ', contohIndo: 'Bagaimana kabarmu? Baik, alhamdulillah.', gambar: '💬', kelas: 'Kelas VII' },
    { id: 'MK095', arab: 'مَا اسْمُكَ؟', latin: 'Masmuka?', arti: 'Siapa Namamu? (Lk)', kategori: 'التَّعَارُفُ (Perkenalan)', tema: 'Percakapan', contohArab: 'مَا اسْمُكَ؟ اِسْمِيْ أَحْمَدُ', contohIndo: 'Siapa namamu? Namaku Ahmad.', gambar: '🪪', kelas: 'Kelas VII' },
    { id: 'MK096', arab: 'مِنْ أَيْنَ أَنْتَ؟', latin: 'Min Ayna Anta?', arti: 'Dari Mana Asalmu? (Lk)', kategori: 'التَّعَارُفُ (Perkenalan)', tema: 'Percakapan', contohArab: 'أَنَا مِنْ إِنْدُوْنِيْسِيَا', contohIndo: 'Saya berasal dari Indonesia.', gambar: '🗺️', kelas: 'Kelas VII' },
    { id: 'MK097', arab: 'تَشَرَّفْتُ', latin: 'Tasyarraftu', arti: 'Senang Berkenalan', kategori: 'التَّعَارُفُ (Perkenalan)', tema: 'Etika', contohArab: 'تَشَرَّفْتُ بِمَعْرِفَتِكَ يَا أَخِيْ', contohIndo: 'Senang berkenalan denganmu wahai saudaraku.', gambar: '🤝', kelas: 'Kelas VII' },
    { id: 'MK098', arab: 'شُكْرًا جَزِيْلًا', latin: 'Syukran Jaziilan', arti: 'Terima Kasih Banyak', kategori: 'التَّعَارُفُ (Perkenalan)', tema: 'Etika', contohArab: 'شُكْرًا جَزِيْلًا عَلَى مُسَاعَدَتِكَ', contohIndo: 'Terima kasih banyak atas bantuanmu.', gambar: '🙏', kelas: 'Kelas VII' },
    { id: 'MK099', arab: 'عَفْوًا', latin: 'Afwan', arti: 'Sama-sama / Maaf', kategori: 'التَّعَارُفُ (Perkenalan)', tema: 'Etika', contohArab: 'عَفْوًا يَا أُسْتَاذُ، تَأَخَّرْتُ', contohIndo: 'Maaf pak guru, saya terlambat.', gambar: '✨', kelas: 'Kelas VII' },
    { id: 'MK100', arab: 'إِلَى اللِّقَاءِ', latin: 'Ilal Liqaa-i', arti: 'Sampai Jumpa', kategori: 'التَّعَارُفُ (Perkenalan)', tema: 'Perpisahan', contohArab: 'إِلَى اللِّقَاءِ غَدًا فِي الْفَصْلِ', contohIndo: 'Sampai jumpa besok di kelas.', gambar: '👋', kelas: 'Kelas VII' },

    // =========================================================================
    // KATEGORI 11: الْمَرَافِقُ الْمَدْرَسِيَّةُ (Fasilitas Sekolah)
    // =========================================================================
    { id: 'MK101', arab: 'مَكْتَبَةٌ', latin: 'Maktabatun', arti: 'Perpustakaan', kategori: 'الْمَرَافِقُ الْمَدْرَسِيَّةُ (Fasilitas Sekolah)', tema: 'Fasilitas Belajar', contohArab: 'أَقْرَأُ الْكُتُبَ فِي الْمَكْتَبَةِ', contohIndo: 'Saya membaca buku di perpustakaan.', gambar: '📚', kelas: 'Kelas VII' },
    { id: 'MK102', arab: 'مَعْمَلُ اللُّغَةِ', latin: 'Ma-malul Lughati', arti: 'Laboratorium Bahasa', kategori: 'الْمَرَافِقُ الْمَدْرَسِيَّةُ (Fasilitas Sekolah)', tema: 'Fasilitas Belajar', contohArab: 'نَتَدَرَّبُ عَلَى الِاسْتِمَاعِ فِي مَعْمَلِ اللُّغَةِ', contohIndo: 'Kami berlatih mendengar di lab bahasa.', gambar: '🎧', kelas: 'Kelas VII' },
    { id: 'MK103', arab: 'مَقْصَفٌ', latin: 'Maqshafun', arti: 'Kantin Sekolah', kategori: 'الْمَرَافِقُ الْمَدْرَسِيَّةُ (Fasilitas Sekolah)', tema: 'Fasilitas Umum', contohArab: 'أَشْتَرِي الطَّعَامَ فِي الْمَقْصَفِ', contohIndo: 'Saya membeli makanan di kantin.', gambar: '🥪', kelas: 'Kelas VII' },
    { id: 'MK104', arab: 'مَلْعَبٌ', latin: 'Mal-abun', arti: 'Lapangan Olahraga', kategori: 'الْمَرَافِقُ الْمَدْرَسِيَّةُ (Fasilitas Sekolah)', tema: 'Fasilitas Olahraga', contohArab: 'نَلْعَبُ كُرَةَ الْقَدَمِ فِي الْمَلْعَبِ', contohIndo: 'Kami bermain sepak bola di lapangan.', gambar: '⚽', kelas: 'Kelas VII' },
    { id: 'MK105', arab: 'سَاحَةُ الْمَدْرَسَةِ', latin: 'Saahatul Madrasati', arti: 'Halaman Sekolah', kategori: 'الْمَرَافِقُ الْمَدْرَسِيَّةُ (Fasilitas Sekolah)', tema: 'Fasilitas Umum', contohArab: 'السَّاحَةُ وَاسِعَةٌ وَنَظِيْفَةٌ', contohIndo: 'Halaman sekolah itu luas dan bersih.', gambar: '🏫', kelas: 'Kelas VII' },
    { id: 'MK106', arab: 'دِيْوَانُ الْإِدَارَةِ', latin: 'Diiwaanul Idaarati', arti: 'Ruang Tata Usaha / Kantor', kategori: 'الْمَرَافِقُ الْمَدْرَسِيَّةُ (Fasilitas Sekolah)', tema: 'Ruangan', contohArab: 'الْمُوَظَّفُ يَعْمَلُ فِي دِيْوَانِ الْإِدَارَةِ', contohIndo: 'Pegawai itu bekerja di ruang TU.', gambar: '🏢', kelas: 'Kelas VII' },
    { id: 'MK107', arab: 'غُرْفَةُ الْمُدَرِّسِيْنَ', latin: 'Ghurfatul Mudarrisiina', arti: 'Ruang Guru', kategori: 'الْمَرَافِقُ الْمَدْرَسِيَّةُ (Fasilitas Sekolah)', tema: 'Ruangan', contohArab: 'يَجْتَمِعُ الْأَسَاتِذَةُ فِي غُرْفَةِ الْمُدَرِّسِيْنَ', contohIndo: 'Para guru berkumpul di ruang guru.', gambar: '👩‍🏫', kelas: 'Kelas VII' },
    { id: 'MK108', arab: 'مُصَلًّى', latin: 'Mushallaa', arti: 'Mushalla', kategori: 'الْمَرَافِقُ الْمَدْرَسِيَّةُ (Fasilitas Sekolah)', tema: 'Ibadah', contohArab: 'نُصَلِّي الضُّحَى فِي الْمُصَلَّى', contohIndo: 'Kami shalat Dhuha di mushalla.', gambar: '🕌', kelas: 'Kelas VII' },
    { id: 'MK109', arab: 'مِرْحَاضٌ', latin: 'Mirhaadhun', arti: 'Toilet / Kamar Kecil', kategori: 'الْمَرَافِقُ الْمَدْرَسِيَّةُ (Fasilitas Sekolah)', tema: 'Fasilitas Umum', contohArab: 'الْمِرْحَاضُ بِجَانِبِ الْفَصْلِ', contohIndo: 'Toilet berada di samping kelas.', gambar: '🚻', kelas: 'Kelas VII' },
    { id: 'MK110', arab: 'مَوْقِفُ السَّيَّارَاتِ', latin: 'Mawqifus Sayyaaraati', arti: 'Tempat Parkir', kategori: 'الْمَرَافِقُ الْمَدْرَسِيَّةُ (Fasilitas Sekolah)', tema: 'Fasilitas Umum', contohArab: 'نَضَعُ الدَّرَّاجَاتِ فِي الْمَوْقِفِ', contohIndo: 'Kami memarkir sepeda di tempat parkir.', gambar: '🅿️', kelas: 'Kelas VII' },

    // =========================================================================
    // KATEGORI 12: الْأَدَوَاتُ الْم // =========================================================================
    // KATEGORI 13: الْأَلْوَانُ وَالْبَيْتُ (Warna & Rumah)
    // =========================================================================
    { id: 'MK121', arab: 'جِدَارٌ أَبْيَضُ', latin: 'Jidaarun Abyadhu', arti: 'Dinding Putih', kategori: 'الْأَلْوَانُ وَالْبَيْتُ (Warna & Rumah)', tema: 'Warna & Bagian Rumah', contohArab: 'جِدَارُ غُرْفَتِيْ أَبْيَضُ وَنَظِيْفٌ', contohIndo: 'Dinding kamarku putih dan bersih.', gambar: '🧱', kelas: 'Kelas VII' },
    { id: 'MK122', arab: 'سَقْفٌ بُنِّيٌّ', latin: 'Saqfun Bunniyyun', arti: 'Atap Cokelat', kategori: 'الْأَلْوَانُ وَالْبَيْتُ (Warna & Rumah)', tema: 'Warna & Bagian Rumah', contohArab: 'سَقْفُ الْبَيْتِ لَوْنُهُ بُنِّيٌّ', contohIndo: 'Atap rumah itu berwarna cokelat.', gambar: '🏠', kelas: 'Kelas VII' },
    { id: 'MK123', arab: 'سِتَارَةٌ زَرْقَاءُ', latin: 'Sitaaratun Zarqaa-u', arti: 'Gorden Biru', kategori: 'الْأَلْوَانُ وَالْبَيْتُ (Warna & Rumah)', tema: 'Perabot Rumah', contohArab: 'السِّتَارَةُ الزَّرْقَاءُ عَلَى النَّافِذَةِ', contohIndo: 'Gorden biru itu terpasang di jendela.', gambar: '🪟', kelas: 'Kelas VII' },
    { id: 'MK124', arab: 'سَجَّادَةٌ خَضْرَاءُ', latin: 'Sajjaadatun Khadhraa-u', arti: 'Karpet / Sajadah Hijau', kategori: 'الْأَلْوَانُ وَالْبَيْتُ (Warna & Rumah)', tema: 'Perabot Rumah', contohArab: 'أُصَلِّيْ عَلَى السَّجَّادَةِ الْخَضْرَاءِ', contohIndo: 'Saya shalat di atas sajadah hijau.', gambar: '🟩', kelas: 'Kelas VII' },
    { id: 'MK125', arab: 'أَرِيْكَةٌ', latin: 'Ariikatun', arti: 'Sofa', kategori: 'الْأَلْوَانُ وَالْبَيْتُ (Warna & Rumah)', tema: 'Perabot Rumah', contohArab: 'اَلْأَرِيْكَةُ فِي غُرْفَةِ الْجُلُوْسِ', contohIndo: 'Sofa itu berada di ruang tamu.', gambar: '🛋️', kelas: 'Kelas VII' },
    { id: 'MK126', arab: 'خِزَانَةٌ', latin: 'Khizaanatun', arti: 'Lemari', kategori: 'الْأَلْوَانُ وَالْبَيْتُ (Warna & Rumah)', tema: 'Perabot Rumah', contohArab: 'أَضَعُ الْمَلَابِسَ فِي الْخِزَانَةِ', contohIndo: 'Saya menaruh pakaian di dalam lemari.', gambar: '🗄️', kelas: 'Kelas VII' },
    { id: 'MK127', arab: 'مِرْآةٌ', latin: 'Mir-aatun', arti: 'Cermin', kategori: 'الْأَلْوَانُ وَالْبَيْتُ (Warna & Rumah)', tema: 'Perabot Rumah', contohArab: 'اَلْمِرْآةُ عَلَى الْجِدَارِ', contohIndo: 'Cermin itu tergantung di dinding.', gambar: '🪞', kelas: 'Kelas VII' },
    { id: 'MK128', arab: 'مِصْبَاحٌ', latin: 'Mishbaahun', arti: 'Lampu', kategori: 'الْأَلْوَانُ وَالْبَيْتُ (Warna & Rumah)', tema: 'Perabot Rumah', contohArab: 'الْمِصْبَاحُ يُنِيْرُ الْغُرْفَةَ لَيْلًا', contohIndo: 'Lampu menerangi ruangan pada malam hari.', gambar: '💡', kelas: 'Kelas VII' },
    { id: 'MK129', arab: 'وِسَادَةٌ', latin: 'Wisaadatun', arti: 'Bantal', kategori: 'الْأَلْوَانُ وَالْبَيْتُ (Warna & Rumah)', tema: 'Perabot Rumah', contohArab: 'الْوِسَادَةُ عَلَى السَّرِيْرِ', contohIndo: 'Bantal itu ada di atas tempat tidur.', gambar: '🛌', kelas: 'Kelas VII' },
    { id: 'MK130', arab: 'سُوْرٌ', latin: 'Suurun', arti: 'Pagar Rumah', kategori: 'الْأَلْوَانُ وَالْبَيْتُ (Warna & Rumah)', tema: 'Bagian Rumah', contohArab: 'سُوْرُ الْبَيْتِ لَوْنُهُ أَسْوَدُ', contohIndo: 'Pagar rumah itu berwarna hitam.', gambar: '🏡', kelas: 'Kelas VII' },

    // =========================================================================
    // KATEGORI 14: الْوَقْتُ وَالْيَوْمِيَّاتُ (Waktu & Keseharian)
    // =========================================================================
    { id: 'MK131', arab: 'سَاعَةٌ', latin: 'Saa-atun', arti: 'Jam / Waktu', kategori: 'الْوَقْتُ وَالْيَوْمِيَّاتُ (Waktu & Keseharian)', tema: 'Waktu', contohArab: 'كَمِ السَّاعَةُ الْآنَ؟', contohIndo: 'Jam berapa sekarang?', gambar: '⏰', kelas: 'Kelas VIII' },
    { id: 'MK132', arab: 'صَبَاحٌ', latin: 'Shabaahun', arti: 'Pagi Hari', kategori: 'الْوَقْتُ وَالْيَوْمِيَّاتُ (Waktu & Keseharian)', tema: 'Waktu', contohArab: 'أَتَعَلَّمُ فِي الْمَدْرَسَةِ صَبَاحًا', contohIndo: 'Saya belajar di sekolah pada pagi hari.', gambar: '🌅', kelas: 'Kelas VIII' },
    { id: 'MK133', arab: 'نَهَارٌ', latin: 'Nahaarun', arti: 'Siang Hari', kategori: 'الْوَقْتُ وَالْيَوْمِيَّاتُ (Waktu & Keseharian)', tema: 'Waktu', contohArab: 'الشَّمْسُ سَاطِعَةٌ فِي النَّهَارِ', contohIndo: 'Matahari bersinar terang di siang hari.', gambar: '☀️', kelas: 'Kelas VIII' },
    { id: 'MK134', arab: 'مَسَاءٌ', latin: 'Masaa-un', arti: 'Sore Hari', kategori: 'الْوَقْتُ وَالْيَوْمِيَّاتُ (Waktu & Keseharian)', tema: 'Waktu', contohArab: 'أَلْعَبُ مَعَ أَصْدِقَائِيْ مَسَاءً', contohIndo: 'Saya bermain bersama teman-temanku sore hari.', gambar: '🌇', kelas: 'Kelas VIII' },
    { id: 'MK135', arab: 'لَيْلٌ', latin: 'Laylun', arti: 'Malam Hari', kategori: 'الْوَقْتُ وَالْيَوْمِيَّاتُ (Waktu & Keseharian)', tema: 'Waktu', contohArab: 'أَذْكُرُ اللهَ وَأَنَامُ لَيْلًا', contohIndo: 'Saya berdzikir kepada Allah dan tidur malam hari.', gambar: '🌙', kelas: 'Kelas VIII' },
    { id: 'MK136', arab: 'أَسْتَيْقِظُ', latin: 'Astayqizhu', arti: 'Saya Bangun Tidur', kategori: 'الْوَقْتُ وَالْيَوْمِيَّاتُ (Waktu & Keseharian)', tema: 'Keseharian', contohArab: 'أَسْتَيْقِظُ فِي السَّاعَةِ الرَّابِعَةِ صَبَاحًا', contohIndo: 'Saya bangun pada pukul empat pagi.', gambar: '🥱', kelas: 'Kelas VIII' },
    { id: 'MK137', arab: 'أَتَوَضَّأُ', latin: 'Atawadhdha-u', arti: 'Saya Berwudhu', kategori: 'الْوَقْتُ وَالْيَوْمِيَّاتُ (Waktu & Keseharian)', tema: 'Ibadah Harian', contohArab: 'أَتَوَضَّأُ قَبْلَ الصَّلَاةِ', contohIndo: 'Saya berwudhu sebelum shalat.', gambar: '💧', kelas: 'Kelas VIII' },
    { id: 'MK138', arab: 'أَتَنَاوَلُ الْفُطُوْرَ', latin: 'Atanaawalul Futhuura', arti: 'Saya Sarapan Pagi', kategori: 'الْوَقْتُ وَالْيَوْمِيَّاتُ (Waktu & Keseharian)', tema: 'Keseharian', contohArab: 'أَتَنَاوَلُ الْفُطُوْرَ مَعَ أُسْرَتِيْ', contohIndo: 'Saya sarapan bersama keluargaku.', gambar: '🍳', kelas: 'Kelas VIII' },
    { id: 'MK139', arab: 'أُسَاعِدُ أُمِّيْ', latin: 'Usaa-idu Ummii', arti: 'Saya Membantu Ibuku', kategori: 'الْوَقْتُ وَالْيَوْمِيَّاتُ (Waktu & Keseharian)', tema: 'Keseharian', contohArab: 'أُسَاعِدُ أُمِّيْ فِي تَنْظِيْفِ الْبَيْتِ', contohIndo: 'Saya membantu ibuku membersihkan rumah.', gambar: '🧹', kelas: 'Kelas VIII' },
    { id: 'MK140', arab: 'أَسْتَرِيْحُ', latin: 'Astariihu', arti: 'Saya Beristirahat', kategori: 'الْوَقْتُ وَالْيَوْمِيَّاتُ (Waktu & Keseharian)', tema: 'Keseharian', contohArab: 'أَسْتَرِيْحُ بَعْدَ الرُّجُوْعِ مِنَ الْمَدْرَسَةِ', contohIndo: 'Saya beristirahat setelah pulang dari sekolah.', gambar: '😌', kelas: 'Kelas VIII' },

    // =========================================================================
    // KATEGORI 15: الْهِوَايَةُ وَالرِّيَاضَةُ (Hobi & Olahraga)
    // =========================================================================
    { id: 'MK141', arab: 'هِوَايَةٌ', latin: 'Hiwaayatun', arti: 'Hobi / Kegemaran', kategori: 'الْهِوَايَةُ وَالرِّيَاضَةُ (Hobi & Olahraga)', tema: 'Hobi', contohArab: 'هِوَايَتِي الْمُفَضَّلَةُ الْقِرَاءَةُ', contohIndo: 'Hobi favoritku adalah membaca.', gambar: '🌟', kelas: 'Kelas VIII' },
    { id: 'MK142', arab: 'اَلْقِرَاءَةُ', latin: 'Al-Qiraa-atu', arti: 'Membaca', kategori: 'الْهِوَايَةُ وَالرِّيَاضَةُ (Hobi & Olahraga)', tema: 'Hobi', contohArab: 'اَلْقِرَاءَةُ تُزِيْدُ الْعِلْمَ', contohIndo: 'Membaca menambah ilmu pengetahuan.', gambar: '📚', kelas: 'Kelas VIII' },
    { id: 'MK143', arab: 'اَلرَّسْمُ', latin: 'Ar-Rasmu', arti: 'Menggambar / Melukis', kategori: 'الْهِوَايَةُ وَالرِّيَاضَةُ (Hobi & Olahraga)', tema: 'Hobi Seni', contohArab: 'أُحِبُّ الرَّسْمَ وَالتَّلْوِيْنَ', contohIndo: 'Saya suka menggambar dan mewarnai.', gambar: '🎨', kelas: 'Kelas VIII' },
    { id: 'MK144', arab: 'اَلْخَطُّ الْعَرَبِيُّ', latin: 'Al-Khaththul Arabiyyu', arti: 'Kaligrafi Arab', kategori: 'الْهِوَايَةُ وَالرِّيَاضَةُ (Hobi & Olahraga)', tema: 'Hobi Seni', contohArab: 'أَتَعَلَّمُ الْخَطَّ الْعَرَبِيَّ فِي الْمَدْرَسَةِ', contohIndo: 'Saya belajar kaligrafi Arab di madrasah.', gambar: '✒️', kelas: 'Kelas VIII' },
    { id: 'MK145', arab: 'كُرَةُ الْقَدَمِ', latin: 'Kuratul Qadami', arti: 'Sepak Bola', kategori: 'الْهِوَايَةُ وَالرِّيَاضَةُ (Hobi & Olahraga)', tema: 'Olahraga', contohArab: 'نَلْعَبُ كُرَةَ الْقَدَمِ فِي الْمَلْعَبِ', contohIndo: 'Kami bermain sepak bola di lapangan.', gambar: '⚽', kelas: 'Kelas VIII' },
    { id: 'MK146', arab: 'كُرَةُ الرِّيْشَةِ', latin: 'Kuratur Riisyati', arti: 'Bulu Tangkis', kategori: 'الْهِوَايَةُ وَالرِّيَاضَةُ (Hobi & Olahraga)', tema: 'Olahraga', contohArab: 'كُرَةُ الرِّيْشَةِ رِيَاضَةٌ سَرِيْعَةٌ', contohIndo: 'Bulu tangkis adalah olahraga yang cepat.', gambar: '🏸', kelas: 'Kelas VIII' },
    { id: 'MK147', arab: 'كُرَةُ السَّلَّةِ', latin: 'Kuratus Sallati', arti: 'Bola Basket', kategori: 'الْهِوَايَةُ وَالرِّيَاضَةُ (Hobi & Olahraga)', tema: 'Olahraga', contohArab: 'يَلْعَبُ الطُّلَّابُ كُرَةَ السَّلَّةِ', contohIndo: 'Para siswa bermain bola basket.', gambar: '🏀', kelas: 'Kelas VIII' },
    { id: 'MK148', arab: 'اَلسِّبَاحَةُ', latin: 'As-Sibaahatu', arti: 'Berenang', kategori: 'الْهِوَايَةُ وَالرِّيَاضَةُ (Hobi & Olahraga)', tema: 'Olahraga', contohArab: 'اَلسِّبَاحَةُ مُفِيْدَةٌ لِلصِّحَّةِ', contohIndo: 'Berenang bermanfaat untuk kesehatan.', gambar: '🏊', kelas: 'Kelas VIII' },
    { id: 'MK149', arab: 'اَلْجَرْيُ', latin: 'Al-Jaryu', arti: 'Berlari / Jogging', kategori: 'الْهِوَايَةُ وَالرِّيَاضَةُ (Hobi & Olahraga)', tema: 'Olahraga', contohArab: 'أُمَارِسُ الْجَرْيَ كُلَّ صَبَاحٍ', contohIndo: 'Saya berolahraga lari setiap pagi.', gambar: '🏃', kelas: 'Kelas VIII' },
    { id: 'MK150', arab: 'اَلتَّصْوِيْرُ', latin: 'At-Tashwiiru', arti: 'Fotografi', kategori: 'الْهِوَايَةُ وَالرِّيَاضَةُ (Hobi & Olahraga)', tema: 'Hobi', contohArab: 'هِوَايَتُهُ التَّصْوِيْرُ بِالْكَامِيْرَا', contohIndo: 'Hobinya fotografi dengan kamera.', gambar: '📷', kelas: 'Kelas VIII' },

    // =========================================================================
    // KATEGORI 16: الْمِهْنَةُ وَالصِّحَّةُ (Profesi & Kesehatan)
    // =========================================================================
    { id: 'MK151', arab: 'مُمَرِّضَةٌ', latin: 'Mumarridhatun', arti: 'Perawat (Pr)', kategori: 'الْمِهْنَةُ وَالصِّحَّةُ (Profesi & Kesehatan)', tema: 'Tenaga Medis', contohArab: 'الْمُمَرِّضَةُ تُسَاعِدُ الطَّبِيْبَ', contohIndo: 'Perawat membantu dokter.', gambar: '👩‍⚕️', kelas: 'Kelas VIII' },
    { id: 'MK152', arab: 'صَيْدَلِيٌّ', latin: 'Shaydaliyyun', arti: 'Apoteker', kategori: 'الْمِهْنَةُ وَالصِّحَّةُ (Profesi & Kesehatan)', tema: 'Tenaga Medis', contohArab: 'الصَّيْدَلِيُّ يَعْمَلُ فِي الصَّيْدَلِيَّةِ', contohIndo: 'Apoteker bekerja di apotek.', gambar: '💊', kelas: 'Kelas VIII' },
    { id: 'MK153', arab: 'مَرِيْضٌ', latin: 'Mariidhun', arti: 'Orang Sakit / Pasien', kategori: 'الْمِهْنَةُ وَالصِّحَّةُ (Profesi & Kesehatan)', tema: 'Kesehatan', contohArab: 'نَعُوْدُ الْمَرِيْضَ فِي الْمُسْتَشْفَى', contohIndo: 'Kami menjenguk orang sakit di rumah sakit.', gambar: '🤒', kelas: 'Kelas VIII' },
    { id: 'MK154', arab: 'دَوَاءٌ', latin: 'Dawaa-un', arti: 'Obat', kategori: 'الْمِهْنَةُ وَالصِّحَّةُ (Profesi & Kesehatan)', tema: 'Kesehatan', contohArab: 'يَتَنَاوَلُ الْمَرِيْضُ الدَّوَاءَ', contohIndo: 'Pasien itu meminum obat.', gambar: '💊', kelas: 'Kelas VIII' },
    { id: 'MK155', arab: 'صِحَّةٌ', latin: 'Shihhatun', arti: 'Kesehatan', kategori: 'الْمِهْنَةُ وَالصِّحَّةُ (Profesi & Kesehatan)', tema: 'Kesehatan', contohArab: 'الصِّحَّةُ نِعْمَةٌ عَظِيْمَةٌ', contohIndo: 'Kesehatan adalah nikmat yang besar.', gambar: '❤️‍🩹', kelas: 'Kelas VIII' },
    { id: 'MK156', arab: 'صُدَاعٌ', latin: 'Shudaa-un', arti: 'Sakit Kepala / Pusing', kategori: 'الْمِهْنَةُ وَالصِّحَّةُ (Profesi & Kesehatan)', tema: 'Penyakit', contohArab: 'أَشْعُرُ بِصُدَاعٍ خَفِيْفٍ', contohIndo: 'Saya merasa pusing ringan.', gambar: '🤕', kelas: 'Kelas VIII' },
    { id: 'MK157', arab: 'حُمَّى', latin: 'Hummaa', arti: 'Demam', kategori: 'الْمِهْنَةُ وَالصِّحَّةُ (Profesi & Kesehatan)', tema: 'Penyakit', contohArab: 'عِنْدَ الطِّفْلِ حُمَّى شَدِيْدَةٌ', contohIndo: 'Anak itu mengalami demam tinggi.', gambar: '🌡️', kelas: 'Kelas VIII' },
    { id: 'MK158', arab: 'زُكَامٌ', latin: 'Zukaamun', arti: 'Flu / Pilek', kategori: 'الْمِهْنَةُ وَالصِّحَّةُ (Profesi & Kesehatan)', tema: 'Penyakit', contohArab: 'أُصِيْبَ أَخِيْ بِالزُّكَامِ', contohIndo: 'Saudaraku terkena flu.', gambar: '🤧', kelas: 'Kelas VIII' },
    { id: 'MK159', arab: 'عِيَادَةٌ', latin: 'Iyaadatun', arti: 'Klinik / Ruang Periksa', kategori: 'الْمِهْنَةُ وَالصِّحَّةُ (Profesi & Kesehatan)', tema: 'Kesehatan', contohArab: 'أَذْهَبُ إِلَى عِيَادَةِ الْمَدْرَسَةِ', contohIndo: 'Saya pergi ke UKS / klinik sekolah.', gambar: '🏥', kelas: 'Kelas VIII' },
    { id: 'MK160', arab: 'شِفَاءٌ', latin: 'Syifaa-un', arti: 'Kesembuhan', kategori: 'الْمِهْنَةُ وَالصِّحَّةُ (Profesi & Kesehatan)', tema: 'Doa', contohArab: 'أَسْأَلُ اللهَ لَكَ الشِّفَاءَ الْعَاجِلَ', contohIndo: 'Saya memohon kesembuhan segera untukmu.', gambar: '🤲', kelas: 'Kelas VIII' },

    // =========================================================================
    // KATEGORI 17: الطَّبِيْعَةُ وَالْبِيْئَةُ (Alam & Lingkungan)
    // =========================================================================
    { id: 'MK161', arab: 'طَبِيْعَةٌ', latin: 'Thabii-atun', arti: 'Alam Semesta', kategori: 'الطَّبِيْعَةُ وَالْبِيْئَةُ (Alam & Lingkungan)', tema: 'Alam', contohArab: 'الطَّبِيْعَةُ فِي بِلَادِنَا خَلَّابَةٌ', contohIndo: 'Alam di negeri kita memukau.', gambar: '🌄', kelas: 'Kelas IX' },
    { id: 'MK162', arab: 'بِيْئَةٌ', latin: 'Bii-atun', arti: 'Lingkungan Hidup', kategori: 'الطَّبِيْعَةُ وَالْبِيْئَةُ (Alam & Lingkungan)', tema: 'Lingkungan', contohArab: 'نُحَافِظُ عَلَى نَظَافَةِ الْبِيْئَةِ', contohIndo: 'Kami menjaga kebersihan lingkungan.', gambar: '🌍', kelas: 'Kelas IX' },
    { id: 'MK163', arab: 'شَجَرَةٌ', latin: 'Syajaratun', arti: 'Pohon', kategori: 'الطَّبِيْعَةُ وَالْبِيْئَةُ (Alam & Lingkungan)', tema: 'Tumbuhan', contohArab: 'نَزْرَعُ الْأَشْجَارَ حَوْلَ الْمَدْرَسَةِ', contohIndo: 'Kami menanam pepohonan di sekitar sekolah.', gambar: '🌳', kelas: 'Kelas IX' },
    { id: 'MK164', arab: 'زَهْرَةٌ', latin: 'Zahratun', arti: 'Bunga', kategori: 'الطَّبِيْعَةُ وَالْبِيْئَةُ (Alam & Lingkungan)', tema: 'Tumbuhan', contohArab: 'الزَّهْرَةُ جَمِيْلَةٌ وَعَطِرَةٌ', contohIndo: 'Bunga itu indah dan harum.', gambar: '🌸', kelas: 'Kelas IX' },
    { id: 'MK165', arab: 'غَابَةٌ', latin: 'Ghaabatun', arti: 'Hutan', kategori: 'الطَّبِيْعَةُ وَالْبِيْئَةُ (Alam & Lingkungan)', tema: 'Alam', contohArab: 'الْغَابَةُ تَحْمِي الْأَرْضَ', contohIndo: 'Hutan melindungi bumi.', gambar: '🌲', kelas: 'Kelas IX' },
    { id: 'MK166', arab: 'بَحْرٌ', latin: 'Bahrun', arti: 'Laut', kategori: 'الطَّبِيْعَةُ وَالْبِيْئَةُ (Alam & Lingkungan)', tema: 'Alam', contohArab: 'الْبَحْرُ وَاسِعٌ وَعَمِيْقٌ', contohIndo: 'Laut itu luas dan dalam.', gambar: '🌊', kelas: 'Kelas IX' },
    { id: 'MK167', arab: 'سَمَاءٌ', latin: 'Samaa-un', arti: 'Langit', kategori: 'الطَّبِيْعَةُ وَالْبِيْئَةُ (Alam & Lingkungan)', tema: 'Alam', contohArab: 'السَّمَاءُ صَافِيَةٌ الْيَوْمَ', contohIndo: 'Langit cerah hari ini.', gambar: '🌤️', kelas: 'Kelas IX' },
    { id: 'MK168', arab: 'مَطَرٌ', latin: 'Matharun', arti: 'Hujan', kategori: 'الطَّبِيْعَةُ وَالْبِيْئَةُ (Alam & Lingkungan)', tema: 'Cuaca', contohArab: 'يَنْزِلُ الْمَطَرُ مِنَ السَّمَاءِ', contohIndo: 'Hujan turun dari langit.', gambar: '🌧️', kelas: 'Kelas IX' },
    { id: 'MK169', arab: 'هَوَاءٌ نَقِيٌّ', latin: 'Hawaa-un Naqiyyun', arti: 'Udara Bersih', kategori: 'الطَّبِيْعَةُ وَالْبِيْئَةُ (Alam & Lingkungan)', tema: 'Lingkungan', contohArab: 'نَسْتَنْشِقُ الْهَوَاءَ النَّقِيَّ صَبَاحًا', contohIndo: 'Kami menghirup udara bersih di pagi hari.', gambar: '🍃', kelas: 'Kelas IX' },
    { id: 'MK170', arab: 'تَشْجِيْرٌ', latin: 'Tasyjiirun', arti: 'Penghijauan / Reboisasi', kategori: 'الطَّبِيْعَةُ وَالْبِيْئَةُ (Alam & Lingkungan)', tema: 'Pelestarian', contohArab: 'التَّشْجِيْرُ يَمْنَعُ التَّلَوُّثَ', contohIndo: 'Penghijauan mencegah polusi.', gambar: '🌱', kelas: 'Kelas IX' },

    // =========================================================================
    // KATEGORI 18: الْحَيَوَانَاتُ (Hewan)
    // =========================================================================
    { id: 'MK171', arab: 'أَسَدٌ', latin: 'Asadun', arti: 'Singa', kategori: 'الْحَيَوَانَاتُ (Hewan)', tema: 'Hewan Liar', contohArab: 'الْأَسَدُ مَلِكُ الْغَابَةِ', contohIndo: 'Singa adalah raja hutan.', gambar: '🦁', kelas: 'Kelas VIII' },
    { id: 'MK172', arab: 'فِيْلٌ', latin: 'Fiilun', arti: 'Gajah', kategori: 'الْحَيَوَانَاتُ (Hewan)', tema: 'Hewan Liar', contohArab: 'الْفِيْلُ حَيَوَانٌ ضَخْمٌ', contohIndo: 'Gajah adalah hewan yang besar.', gambar: '🐘', kelas: 'Kelas VIII' },
    { id: 'MK173', arab: 'قِطَّةٌ', latin: 'Qiththatun', arti: 'Kucing', kategori: 'الْحَيَوَانَاتُ (Hewan)', tema: 'Hewan Peliharaan', contohArab: 'الْقِطَّةُ لَطِيْفَةٌ وَنَظِيْفَةٌ', contohIndo: 'Kucing itu lucu dan bersih.', gambar: '🐱', kelas: 'Kelas VIII' },
    { id: 'MK174', arab: 'طَائِرٌ', latin: 'Thaa-irun', arti: 'Burung', kategori: 'الْحَيَوَانَاتُ (Hewan)', tema: 'Hewan Udara', contohArab: 'يَطِيْرُ الطَّائِرُ فِي السَّمَاءِ', contohIndo: 'Burung terbang di langit.', gambar: '🐦', kelas: 'Kelas VIII' },
    { id: 'MK175', arab: 'بَقَرَةٌ', latin: 'Baqaratun', arti: 'Sapi', kategori: 'الْحَيَوَانَاتُ (Hewan)', tema: 'Hewan Ternak', contohArab: 'الْبَقَرَةُ تُعْطِيْنَا الْحَلِيْبَ', contohIndo: 'Sapi memberi kita susu.', gambar: '🐄', kelas: 'Kelas VIII' },
    { id: 'MK176', arab: 'غَنَمٌ', latin: 'Ghanamun', arti: 'Kambing / Domba', kategori: 'الْحَيَوَانَاتُ (Hewan)', tema: 'Hewan Ternak', contohArab: 'يَرْعَى الْفَلَّاحُ الْغَنَمَ', contohIndo: 'Petani menggembalakan kambing.', gambar: '🐐', kelas: 'Kelas VIII' },
    { id: 'MK177', arab: 'جَمَلٌ', latin: 'Jamalun', arti: 'Unta', kategori: 'الْحَيَوَانَاتُ (Hewan)', tema: 'Hewan Gurun', contohArab: 'الْجَمَلُ سَفِيْنَةُ الصَّحْرَاءِ', contohIndo: 'Unta adalah kapal padang pasir.', gambar: '🐪', kelas: 'Kelas VIII' },
    { id: 'MK178', arab: 'أَرْنَبٌ', latin: 'Arnabun', arti: 'Kelinci', kategori: 'الْحَيَوَانَاتُ (Hewan)', tema: 'Hewan Peliharaan', contohArab: 'الْأَرْنَبُ يَأْكُلُ الْجَزَرَ', contohIndo: 'Kelinci memakan wortel.', gambar: '🐰', kelas: 'Kelas VIII' },
    { id: 'MK179', arab: 'نَحْلَةٌ', latin: 'Nahlatun', arti: 'Lebah', kategori: 'الْحَيَوَانَاتُ (Hewan)', tema: 'Serangga', contohArab: 'النَّحْلَةُ تَصْنَعُ الْعَسَلَ', contohIndo: 'Lebah menghasilkan madu.', gambar: '🐝', kelas: 'Kelas VIII' },
    { id: 'MK180', arab: 'فَرَاشَةٌ', latin: 'Faraasyatun', arti: 'Kupu-kupu', kategori: 'الْحَيَوَانَاتُ (Hewan)', tema: 'Serangga', contohArab: 'الْفَرَاشَةُ أَلْوَانُهَا جَمِيْلَةٌ', contohIndo: 'Kupu-kupu itu warnanya indah.', gambar: '🦋', kelas: 'Kelas VIII' }],

  // 10 MATERI LENGKAP NAHWU & SHOROF
  nahwuShorof: [
    {
      id: 'NS-01', jenis: 'Nahwu', kelas: 'Kelas VII',
      judul: '1. Pembagian Kalimat (أَقْسَامُ الْكَلِمَةِ : اِسْمٌ - فِعْلٌ - حَرْفٌ)',
      ringkasan: 'Mengenal tiga jenis kata dasar dalam bahasa Arab beserta ciri-cirinya.',
      arab: 'اَلْكَلِمَةُ ثَلَاثَةُ أَقْسَامٍ:\n١. اِسْمٌ (Kata Benda/Sifat): كِتَابٌ، مَدْرَسَةٌ، جَبَلٌ، أَحْمَدُ\n٢. فِعْلٌ (Kata Kerja): كَتَبَ، يَكْتُبُ، اُكْتُبْ\n٣. حَرْفٌ (Kata Bantu/Depan): فِيْ، إِلَى، عَلَى، مِنْ',
      indo: 'Dalam ilmu Nahwu, setiap kata disebut Al-Kalimah dan terbagi menjadi 3:\n1. ISIM (اِسْمٌ): Kata benda, nama orang, tempat, atau sifat yang tidak terikat waktu. Cirinya bisa bertanwin atau diawali الـ.\n2. FI\'IL (فِعْلٌ): Kata kerja yang terikat waktu (Madhi = lampau, Mudhari\' = sekarang/akan datang, Amr = perintah).\n3. HARF (حَرْفٌ): Kata tugas yang maknanya baru jelas setelah bersambung dengan kata lain.'
    },
    {
      id: 'NS-02', jenis: 'Nahwu', kelas: 'Kelas VII',
      judul: '2. Mubtada\' dan Khabar (الْمُبْتَدَأُ وَالْخَبَرُ)',
      ringkasan: 'Kaidah menyusun kalimat nominal (Jumlah Ismiyyah) yang berkesesuaian jenisnya.',
      arab: 'الْجُمْلَةُ الِاسْمِيَّةُ = مُبْتَدَأٌ (مَرْفُوْعٌ) + خَبَرٌ (مَرْفُوْعٌ)\n• الْفَصْلُ نَظِيْفٌ (Kelas itu bersih - Mudzakkar)\n• السَّبُّوْرَةُ نَظِيْفَةٌ (Papan tulis itu bersih - Mu\'annats)\n• الْجَبَلُ مُرْتَفِعٌ (Gunung itu tinggi)',
      indo: 'Mubtada\' adalah subjek di awal kalimat (umumnya diawali الـ dan berharakat Dhammah). Khabar adalah predikat yang menerangkan Mubtada\' dan juga berharakat Dhammah.\nJika Mubtada\' berbentuk Mu\'annats (berakhiran ة seperti السَّبُّوْرَةُ), maka Khabar wajib diberi Ta\' Marbuthah (نَظِيْفَةٌ).'
    },
    {
      id: 'NS-03', jenis: 'Nahwu', kelas: 'Kelas VII',
      judul: '3. Na\'at dan Man\'ut (النَّعْتُ وَالْمَنْعُوْتُ / Sifat & Yang Disifati)',
      ringkasan: 'Cara menggabungkan kata benda dengan kata sifat dalam bahasa Arab.',
      arab: 'النَّعْتُ يَتْبَعُ الْمَنْعُوْتَ:\n• هَذَا كِتَابٌ جَدِيْدٌ (Ini buku baru - Nakirah & Mudzakkar)\n• اَلْمَدْرَسَةُ الْكَبِيْرَةُ (Sekolah yang besar itu - Ma\'rifah & Mu\'annats)\n• أَسْكُنُ فِيْ بَيْتٍ جَمِيْلٍ (Saya tinggal di rumah yang indah - Majrur)',
      indo: 'Na\'at adalah kata sifat yang mengikuti Man\'ut (kata yang disifati) dalam 4 hal:\n1. I\'rab (Dhammah/Fathah/Kasrah)\n2. Jenis (Mudzakkar/Mu\'annats)\n3. Jumlah (Mufrad/Mutsanna/Jamak)\n4. Kejelasan (Ma\'rifah pakai الـ atau Nakirah tanpa الـ).'
    },
    {
      id: 'NS-04', jenis: 'Nahwu', kelas: 'Kelas VII',
      judul: '4. Harf Jar & Dzarf Makan (حُرُوْفُ الْجَرِّ وَظَرْفُ الْمَكَانِ)',
      ringkasan: 'Kata depan dan keterangan tempat yang mengkasrahkan kata setelahnya.',
      arab: 'حُرُوْفُ الْجَرِّ: مِنْ، إِلَى، عَنْ، عَلَى، فِيْ، رُبَّ، بِـ، كَـ، لِـ\n• أَذْهَبُ إِلَى الْمَدْرَسَةِ (Saya pergi ke madrasah)\n• الْكِتَابُ عَلَى الْمَكْتَبِ (Buku itu di atas meja)\nظَرْفُ الْمَكَانِ: أَمَامَ، وَرَاءَ، فَوْقَ، تَحْتَ، بِجَانِبِ\n• السَّبُّوْرَةُ أَمَامَ الْفَصْلِ (Papan tulis di depan kelas)',
      indo: 'Setiap Isim yang terletak setelah Harf Jar wajib berharakat akhir Kasrah (Majrur). Begitu pula kata benda yang terletak tepat setelah Dzarf Makan (keterangan tempat).'
    },
    {
      id: 'NS-05', jenis: 'Nahwu', kelas: 'Kelas VIII',
      judul: '5. Jumlah Fi\'liyyah (Fi\'il + Fa\'il + Maf\'ul Bih)',
      ringkasan: 'Susunan kalimat verbal yang diawali kata kerja (Predikat + Subjek + Objek).',
      arab: 'الْجُمْلَةُ الْفِعْلِيَّةُ = فِعْلٌ + فَاعِلٌ (مَرْفُوْعٌ) + مَفْعُوْلٌ بِهِ (مَنْصُوْبٌ)\n• يَقْرَأُ التِّلْمِيْذُ الْقُرْآنَ (Siswa membaca Al-Qur\'an)\n• كَتَبَتْ عَائِشَةُ الدَّرْسَ (Aisyah telah menulis pelajaran)',
      indo: 'Jumlah Fi\'liyyah adalah kalimat yang diawali Fi\'il (kata kerja).\n• Fa\'il (Subjek/Pelaku): selalu Marfu\' (berharakat Dhammah).\n• Maf\'ul Bih (Objek): selalu Manshub (berharakat Fathah).'
    },
    {
      id: 'NS-06', jenis: 'Nahwu', kelas: 'Kelas VIII',
      judul: '6. Idhofah / Mudhaf & Mudhaf Ilaih (الْإِضَافَةُ)',
      ringkasan: 'Gabungan dua kata benda yang membentuk makna kepemilikan atau hubungan.',
      arab: 'الْإِضَافَةُ = مُضَافٌ (tanpa الـ & tanwin) + مُضَافٌ إِلَيْهِ (مَجْرُوْرٌ)\n• بَابُ الْفَصْلِ (Pintu kelas)\n• كِتَابُ التِّلْمِيْذِ (Buku siswa)\n• مَكْتَبَةُ الْمَدْرَسَةِ (Perpustakaan sekolah)',
      indo: 'Idhofah adalah menyandarkan kata pertama (Mudhaf) ke kata kedua (Mudhaf Ilaih).\nSyarat Mudhaf: tidak boleh diberi الـ dan tidak boleh bertanwin.\nSyarat Mudhaf Ilaih: selalu berharakat akhir Kasrah (Majrur).'
    },
    {
      id: 'NS-07', jenis: 'Nahwu', kelas: 'Kelas IX',
      judul: '7. Kana & Saudara-saudaranya (كَانَ وَأَخَوَاتُهَا)',
      ringkasan: 'Kata kerja bantu yang masuk ke Jumlah Ismiyyah dan mengubah harakat Khabar.',
      arab: 'تَرْفَعُ الِاسْمَ وَتَنْصِبُ الْخَبَرَ:\n• كَانَ التِّلْمِيْذُ مُجْتَهِدًا (Siswa itu dulu rajin)\n• أَصْبَحَ الْجَوُّ جَمِيْلًا (Cuaca menjadi indah)\n• لَيْسَ الْكَسَلُ مُفِيْدًا (Kemalasan itu tidak bermanfaat)',
      indo: 'Kana dan saudaranya (أَصْبَحَ، أَمْسَى، ظَلَّ، بَاتَ، صَارَ، لَيْسَ) bertugas:\n1. Merafa\'kan Mubtada\' (disebut Isim Kana, tetap Dhammah).\n2. Menashabkan Khabar (disebut Khabar Kana, berubah menjadi Fathah).'
    },
    {
      id: 'NS-08', jenis: 'Nahwu', kelas: 'Kelas IX',
      judul: '8. Inna & Saudara-saudaranya (إِنَّ وَأَخَوَاتُهَا)',
      ringkasan: 'Huruf penegas yang berkebalikan tugasnya dengan Kana.',
      arab: 'تَنْصِبُ الِاسْمَ وَتَرْفَعُ الْخَبَرَ:\n• إِنَّ اللهَ غَفُوْرٌ رَحِيْمٌ (Sesungguhnya Allah Maha Pengampun lagi Maha Penyayang)\n• إِنَّ النَّظَافَةَ مِنَ الْإِيْمَانِ (Sesungguhnya kebersihan sebagian dari iman)\n• لَعَلَّ الِامْتِحَانَ سَهْلٌ (Semoga ujiannya mudah)',
      indo: 'Inna dan saudaranya (أَنَّ، كَأَنَّ، لَكِنَّ، لَيْتَ، لَعَلَّ) bertugas:\n1. Menashabkan Mubtada\' (menjadi Fathah).\n2. Merafa\'kan Khabar (tetap Dhammah).'
    },
    {
      id: 'NS-09', jenis: 'Shorof', kelas: 'Kelas VIII',
      judul: '9. Tashrif Istilahi Lengkap (التَّصْرِيْفُ الِاصْطِلَاحِيُّ)',
      ringkasan: 'Perubahan satu akar kata menjadi berbagai bentuk makna dalam ilmu Shorof.',
      arab: 'فَعَلَ - يَفْعُلُ - فَعْلًا - فَاعِلٌ - مَفْعُوْلٌ - اُفْعُلْ - لَا تَفْعُلْ - مَفْعَلٌ\nContoh (ك - ت - ب):\nكَتَبَ - يَكْتُبُ - كِتَابَةً - كَاتِبٌ - مَكْتُوْبٌ - اُكْتُبْ - لَا تَكْتُبْ - مَكْتَبٌ',
      indo: 'Arti perubahan bentuk dari akar kata كَتَبَ (menulis):\n• كَتَبَ: telah menulis (Fi\'il Madhi)\n• يَكْتُبُ: sedang/akan menulis (Fi\'il Mudhari\')\n• كِتَابَةً: tulisan (Mashdar)\n• كَاتِبٌ: penulis (Isim Fa\'il)\n• مَكْتُوْبٌ: yang ditulis (Isim Maf\'ul)\n• اُكْتُبْ: tulislah! (Fi\'il Amr)\n• لَا تَكْتُبْ: jangan menulis! (Fi\'il Nahyi)\n• مَكْتَبٌ: meja/tempat menulis (Isim Makan)'
    },
    {
      id: 'NS-10', jenis: 'Shorof', kelas: 'Kelas IX',
      judul: '10. Tashrif Lughawi Fi\'il Madhi (التَّصْرِيْفُ اللُّغَوِيُّ لِلْفِعْلِ الْمَاضِيْ)',
      ringkasan: 'Perubahan kata kerja lampau sesuai 14 kata ganti (Dhamir).',
      arab: 'هُوَ كَتَبَ | هُمَا كَتَبَا | هُمْ كَتَبُوْا\nهِيَ كَتَبَتْ | هُمَا كَتَبَتَا | هُنَّ كَتَبْنَ\nأَنْتَ كَتَبْتَ | أَنْتُمَا كَتَبْتُمَا | أَنْتُمْ كَتَبْتُمْ\nأَنْتِ كَتَبْتِ | أَنْتُمَا كَتَبْتُمَا | أَنْتُنَّ كَتَبْتُنَّ\nأَنَا كَتَبْتُ | نَحْنُ كَتَبْنَا',
      indo: 'Perubahan akhiran Fi\'il Madhi menyesuaikan pelaku (Dhamir):\n• Orang ke-3 Lk: كَتَبَ (dia 1), كَتَبَا (mereka 2), كَتَبُوْا (mereka jamak)\n• Orang ke-3 Pr: كَتَبَتْ (dia 1), كَتَبَتَا (mereka 2), كَتَبْنَ (mereka jamak)\n• Orang ke-2 Lk: كَتَبْتَ، كَتَبْتُمَا، كَتَبْتُمْ\n• Orang ke-2 Pr: كَتَبْتِ، كَتَبْتُمَا، كَتَبْتُنَّ\n• Orang ke-1: كَتَبْتُ (saya), كَتَبْنَا (kami/kita)'
    }
  ],

  // 12 MATERI 4 MAHARAH (Istima', Kalam, Qira'ah, Kitabah)
  maharah: [
    // ISTIMA'
    {
      id: 'MAH-01', skill: 'Istima',
      judul: 'Istima\' 1: Perkenalan Siswa Baru (التَّعَارُفُ)',
      instruksi: 'Tekan tombol Play Audio, simak harakat akhir setiap kata dan perhatikan informasi nama serta asal siswa.',
      arab: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ.\nاِسْمِيْ مُحَمَّدُ رِزْقِيْ، أَنَا تِلْمِيْذٌ فِي الصَّفِّ السَّابِعِ مِنَ الْمَدْرَسَةِ الْمُتَوَسِّطَةِ الْإِسْلَامِيَّةِ.\nأَسْكُنُ فِي قَرْيَةٍ جَمِيْلَةٍ قَرِيْبَةٍ مِنَ الْجَبَلِ وَالنَّهْرِ.',
      indo: 'Assalamu\'alaikum warahmatullahi wabarakatuh. Namaku Muhammad Rizki, saya siswa kelas tujuh di Madrasah Tsanawiyah. Saya tinggal di desa yang indah dekat gunung dan sungai.',
      gambar: ''
    },
    {
      id: 'MAH-02', skill: 'Istima',
      judul: 'Istima\' 2: Kegiatan Pagi Sebelum ke Sekolah (يَوْمِيَّاتِيْ صَبَاحًا)',
      instruksi: 'Dengarkan urutan kegiatan pagi berikut dan catat kata kerja (Fi\'il Mudhari\') yang kamu dengar.',
      arab: 'أَسْتَيْقِظُ مِنَ النَّوْمِ فِي السَّاعَةِ الرَّابِعَةِ صَبَاحًا، ثُمَّ أَتَوَضَّأُ وَأُصَلِّي الصُّبْحَ جَمَاعَةً فِي الْمَسْجِدِ.\nبَعْدَ ذَلِكَ أَقْرَأُ الْقُرْآنَ الْكَرِيْمَ، ثُمَّ أَتَنَاوَلُ الْفُطُوْرَ مَعَ أُسْرَتِيْ.',
      indo: 'Saya bangun tidur pada pukul empat pagi, kemudian berwudhu dan shalat Subuh berjamaah di masjid. Setelah itu saya membaca Al-Qur\'an Al-Karim, lalu sarapan pagi bersama keluargaku.',
      gambar: ''
    },
    {
      id: 'MAH-03', skill: 'Istima',
      judul: 'Istima\' 3: Menjaga Kebersihan Lingkungan Madrasah',
      instruksi: 'Simak pengumuman singkat berikut dengan saksama menggunakan kecepatan audio 0.85x.',
      arab: 'يَا أَيُّهَا التَّلَامِيْذُ، حَافِظُوْا عَلَى نَظَافَةِ مَدْرَسَتِنَا.\nضَعُوْا الْقُمَامَةَ فِي صُنْدُوْقِ الْقُمَامَةِ، وَاغْسِلُوْا أَيْدِيَكُمْ قَبْلَ الطَّعَامِ وَبَعْدَهُ، لِأَنَّ النَّظَافَةَ مِنَ الْإِيْمَانِ.',
      indo: 'Wahai para siswa, jagalah kebersihan madrasah kita. Buanglah sampah di tempat sampah, dan cucilah tangan kalian sebelum dan sesudah makan, karena kebersihan adalah sebagian dari iman.',
      gambar: ''
    },
    // KALAM
    {
      id: 'MAH-04', skill: 'Kalam',
      judul: 'Kalam 1: Percakapan Bertanya Kabar & Asal (الْحِوَارُ)',
      instruksi: 'Putar dialog multi-suara, lalu praktikkan secara berpasangan bersama teman sebangku.',
      arab: 'أَحْمَدُ : السَّلَامُ عَلَيْكُمْ يَا أَخِيْ! مَا اسْمُكَ؟\nعُمَرُ : وَعَلَيْكُمُ السَّلَامُ، اِسْمِيْ عُمَرُ. وَأَنْتَ؟\nأَحْمَدُ : اِسْمِيْ أَحْمَدُ، مِنْ أَيْنَ أَنْتَ يَا عُمَرُ؟\nعُمَرُ : أَنَا مِنْ إِنْدُوْنِيْسِيَا، تَشَرَّفْتُ بِمَعْرِفَتِكَ.',
      indo: 'Ahmad: Assalamu\'alaikum saudaraku! Siapa namamu?\nUmar: Wa\'alaikumussalam, namaku Umar. Dan kamu?\nAhmad: Namaku Ahmad, dari mana asalmu wahai Umar?\nUmar: Saya dari Indonesia, senang berkenalan denganmu.',
      gambar: ''
    },
    {
      id: 'MAH-05', skill: 'Kalam',
      judul: 'Kalam 2: Dialog tentang Hobi dan Olahraga (الْهِوَايَةُ)',
      instruksi: 'Tirukan intonasi bertanya dan menjawab tentang hobi kesukaanmu.',
      arab: 'فَاطِمَةُ : مَا هِوَايَتُكِ يَا عَائِشَةُ؟\nعَائِشَةُ : هِوَايَتِيَ الْقِرَاءَةُ وَالرَّسْمُ. وَأَنْتِ؟\nفَاطِمَةُ : هِوَايَتِيْ كُرَةُ الرِّيْشَةِ وَالسِّبَاحَةُ.\nعَائِشَةُ : مَا شَاءَ اللهُ، الرِّيَاضَةُ مُفِيْدَةٌ لِلْجِسْمِ!',
      indo: 'Fatimah: Apa hobimu wahai Aisyah?\nAisyah: Hobiku membaca dan menggambar. Dan kamu?\nFatimah: Hobiku bulu tangkis dan berenang.\nAisyah: Masya Allah, olahraga itu bermanfaat untuk tubuh!',
      gambar: ''
    },
    {
      id: 'MAH-06', skill: 'Kalam',
      judul: 'Kalam 3: Dialog di Perpustakaan Sekolah (فِي الْمَكْتَبَةِ)',
      instruksi: 'Latih pelafalan percakapan sopan saat meminjam buku di perpustakaan.',
      arab: 'التِّلْمِيْذُ : السَّلَامُ عَلَيْكُمْ يَا أُسْتَاذُ، أُرِيْدُ أَنْ أَسْتَعِيْرَ هَذَا الْقَامُوْسَ.\nأَمِيْنُ الْمَكْتَبَةِ : وَعَلَيْكُمُ السَّلَامُ، تَفَضَّلْ. اُكْتُبِ اسْمَكَ فِي سِجِلِّ الِاسْتِعَارَةِ.\nالتِّلْمِيْذُ : شُكْرًا جَزِيْلًا يَا أُسْتَاذُ.\nأَمِيْنُ الْمَكْتَبَةِ : عَفْوًا، بِالتَّوْفِيْقِ.',
      indo: 'Siswa: Assalamu\'alaikum pak guru, saya ingin meminjam kamus ini.\nPustakawan: Wa\'alaikumussalam, silakan. Tulis namamu di buku peminjaman.\nSiswa: Terima kasih banyak pak guru.\nPustakawan: Sama-sama, semoga sukses.',
      gambar: ''
    },
    // QIRA'AH
    {
      id: 'MAH-07', skill: 'Qiraah',
      judul: 'Qira\'ah 1: Keindahan Alam & Kelestarian Lingkungan (جَمَالُ الطَّبِيْعَةِ)',
      instruksi: 'Bacalah teks Arab berharakat berikut sambil mendengarkan audio per paragraf.',
      arab: 'خَلَقَ اللهُ الطَّبِيْعَةَ جَمِيْلَةً. فِي بِلَادِنَا جِبَالٌ خَضْرَاءُ وَأَنْهَارٌ صَافِيَةٌ.\nيَجِبُ عَلَيْنَا أَنْ نُحَافِظَ عَلَى نَظَافَةِ الْبِيْئَةِ وَنَزْرَعَ الْأَشْجَارَ حَوْلَ الْمَدْرَسَةِ.',
      indo: 'Allah menciptakan alam semesta ini indah. Di negeri kita terdapat gunung-gunung hijau dan sungai-sungai jernih. Kita wajib menjaga kebersihan lingkungan dan menanam pepohonan di sekitar madrasah.',
      gambar: ''
    },
    {
      id: 'MAH-08', skill: 'Qiraah',
      judul: 'Qira\'ah 2: Fasilitas Madrasahku (الْمَرَافِقُ الْمَدْرَسِيَّةُ)',
      instruksi: 'Baca dengan lancar dan perhatikan arti setiap nama ruangan di sekolah.',
      arab: 'مَدْرَسَتِيْ كَبِيْرَةٌ وَنَظِيْفَةٌ. فِيْهَا فُصُوْلٌ وَاسِعَةٌ، وَمَكْتَبَةٌ مَلِيْئَةٌ بِالْكُتُبِ، وَمَسْجِدٌ جَمِيْلٌ نُصَلِّيْ فِيْهِ الظُّهْرَ جَمَاعَةً.\nوَأَمَامَ الْمَدْرَسَةِ مَلْعَبٌ كَبِيْرٌ لِلرِّيَاضَةِ.',
      indo: 'Madrasahku besar dan bersih. Di dalamnya terdapat kelas-kelas yang luas, perpustakaan yang penuh buku, dan masjid indah tempat kami shalat Zuhur berjamaah. Di depan madrasah terdapat lapangan besar untuk berolahraga.',
      gambar: ''
    },
    {
      id: 'MAH-09', skill: 'Qiraah',
      judul: 'Qira\'ah 3: Cita-cita dan Profesi Mulia (الْمِهَنُ)',
      instruksi: 'Temukan nama-nama profesi (Al-Mihan) yang ada dalam teks bacaan di bawah ini.',
      arab: 'يُحِبُّ أَحْمَدُ أَنْ يَكُوْنَ طَبِيْبًا لِيُعَالِجَ الْمَرْضَى فِي الْمُسْتَشْفَى.\nوَأَمَّا أُخْتُهُ عَائِشَةُ فَتُحِبُّ أَنْ تَكُوْنَ مُدَرِّسَةً تُعَلِّمُ التَّلَامِيْذَ اللُّغَةَ الْعَرَبِيَّةَ.',
      indo: 'Ahmad bercita-cita menjadi dokter untuk mengobati orang sakit di rumah sakit. Adapun saudarinya, Aisyah, bercita-cita menjadi guru yang mengajarkan bahasa Arab kepada para siswa.',
      gambar: ''
    },
    // KITABAH
    {
      id: 'MAH-10', skill: 'Kitabah',
      judul: 'Kitabah 1: Menyusun Kalimat Kegiatan Harian (يَوْمِيَّاتِيْ)',
      instruksi: 'Pelajari pola kalimat contoh berikut, lalu tulis ulang versimu di papan latihan Kitabah.',
      arab: 'أَسْتَيْقِظُ مِنَ النَّوْمِ صَبَاحًا، ثُمَّ أَتَوَضَّأُ وَأُصَلِّي الصُّبْحَ، ثُمَّ أَذْهَبُ إِلَى الْمَدْرَسَةِ بِسُرُوْرٍ.',
      indo: 'Saya bangun tidur pada pagi hari, kemudian berwudhu dan shalat Subuh, lalu pergi ke madrasah dengan gembira.',
      gambar: ''
    },
    {
      id: 'MAH-11', skill: 'Kitabah',
      judul: 'Kitabah 2: Mendeskripsikan Anggota Keluarga (أُسْرَتِيْ)',
      instruksi: 'Buatlah 3 kalimat sederhana tentang ayah, ibu, dan saudaramu menggunakan pola Mubtada\' + Khabar.',
      arab: 'أَبِيْ مُهَنْدِسٌ مُجْتَهِدٌ.\nأُمِّيْ طَبِيْبَةٌ رَحِيْمَةٌ.\nأَخِيْ تِلْمِيْذٌ ذَكِيٌّ فِي الْمَدْرَسَةِ.',
      indo: 'Ayahku seorang insinyur yang rajin. Ibuku seorang dokter yang penyayang. Saudaraku seorang siswa yang cerdas di madrasah.',
      gambar: ''
    },
    {
      id: 'MAH-12', skill: 'Kitabah',
      judul: 'Kitabah 3: Menulis Alamat Rumah & Peralatan Sekolah',
      instruksi: 'Tulis alamat rumahmu dan sebutkan 3 benda yang ada di dalam tas sekolahmu.',
      arab: 'بَيْتِيْ فِي شَارِعِ الْوَحْدَةِ رَقْمُ عَشَرَةٍ.\nفِيْ حَقِيْبَتِيْ كِتَابٌ وَقَلَمٌ وَقَامُوْسٌ عَرَبِيٌّ.',
      indo: 'Rumahku di Jalan Persatuan nomor sepuluh. Di dalam tasku ada buku, pena, dan kamus bahasa Arab.',
      gambar: ''
    }
  ],

  // 15 LINK BUKU ONLINE BAHASA ARAB GRATIS UNTUK STORY CORNER & PUSTAKA
  books: [
    {
      id: 'BK-01', judul: 'Hindawi Foundation — Koleksi Buku Anak & Sastra Arab Gratis', penulis: 'Mu\'assasah Hindawi', kategori: 'Buku Online', kelas: 'Semua Kelas', emoji: '📚', warna: 'from-emerald-700 to-teal-900',
      deskripsi: 'Ribuan buku bahasa Arab legal dan gratis format PDF/EPUB termasuk cerita anak dan sastra klasik.',
      arab: 'مَكْتَبَةُ هِنْدَاوِيْ لِلْكُتُبِ الْمَجَّانِيَّةِ',
      indo: 'Perpustakaan Hindawi menyediakan akses gratis untuk membaca buku-buku bahasa Arab modern dan klasik.',
      link: 'https://www.hindawi.org/books/categories/children.stories/'
    },
    {
      id: 'BK-02', judul: 'StoryWeaver — Cerita Bergambar Bahasa Arab Anak', penulis: 'StoryWeaver Arabic', kategori: 'Story Book', kelas: 'Kelas VII', emoji: '🌳', warna: 'from-teal-700 to-cyan-900',
      deskripsi: 'Ratusan cerita pendek bergambar bahasa Arab dengan tingkat kesulitan bertahap (Level 1–4).',
      arab: 'قِصَصٌ مُصَوَّرَةٌ لِلْأَطْفَالِ بِاللُّغَةِ الْعَرَبِيَّةِ',
      indo: 'Cerita bergambar interaktif sangat cocok untuk melatih Qira\'ah dasar siswa MTs.',
      link: 'https://storyweaver.org.in/en/stories?language=Arabic'
    },
    {
      id: 'BK-03', judul: 'Al-Arabiyyah Baina Yadaik (Referensi Belajar)', penulis: 'Dr. Abdurrahman Al-Fauzan dkk', kategori: 'Buku Online', kelas: 'Semua Kelas', emoji: '🕌', warna: 'from-amber-600 to-orange-800',
      deskripsi: 'Kitab rujukan percakapan dan keterampilan bahasa Arab paling populer di seluruh dunia.',
      arab: 'الْعَرَبِيَّةُ بَيْنَ يَدَيْكَ',
      indo: 'Referensi utama untuk melatih 4 Maharah (Istima\', Kalam, Qira\'ah, dan Kitabah).',
      link: 'https://archive.org/search?query=alarabiyyah+baina+yadaik'
    },
    {
      id: 'BK-04', judul: 'Durusul Lughah Al-Arabiyyah (Jilid 1–3)', penulis: 'Dr. V. Abdur Rahim', kategori: 'Buku Online', kelas: 'Semua Kelas', emoji: '📖', warna: 'from-emerald-800 to-green-950',
      deskripsi: 'Seri pelajaran bahasa Arab Universitas Islam Madinah yang terkenal mudah dipahami untuk pemula.',
      arab: 'دُرُوْسُ اللُّغَةِ الْعَرَبِيَّةِ لِغَيْرِ النَّاطِقِيْنَ بِهَا',
      indo: 'Cocok untuk memperdalam Nahwu dan struktur kalimat dari nol hingga mahir.',
      link: 'https://archive.org/search?query=durusul+lughah+al+arabiyyah'
    },
    {
      id: 'BK-05', judul: 'Noor Book — Perpustakaan Buku Bahasa Arab Terbesar', penulis: 'Noor Book Library', kategori: 'Buku Online', kelas: 'Semua Kelas', emoji: '🏛️', warna: 'from-indigo-700 to-blue-900',
      deskripsi: 'Ribuan ebook bahasa Arab kategori pembelajaran, kamus, nahwu, shorof, dan kisah nabi.',
      arab: 'مَكْتَبَةُ نُوْر لِلْكُتُبِ الْعَرَبِيَّةِ',
      indo: 'Gunakan kolom pencarian di Noor Book untuk mencari kitab Nahwu atau cerita berharakat.',
      link: 'https://www.noor-book.com/en/tag/arabic-language'
    },
    {
      id: 'BK-06', judul: 'Qishas Al-Anbiya\' lil Athfal (Kisah Para Nabi)', penulis: 'Abul Hasan Ali An-Nadwi', kategori: 'Qishah Islamiyah', kelas: 'Kelas VIII & IX', emoji: '📜', warna: 'from-amber-700 to-yellow-900',
      deskripsi: 'Kisah para nabi dengan gaya bahasa Arab sederhana dan penuh harakat.',
      arab: 'قِصَصُ النَّبِيِّيْنَ لِلْأَطْفَالِ',
      indo: 'Sangat baik untuk melatih pemahaman bacaan (Qira\'ah) sekaligus menambah kosakata Islami.',
      link: 'https://archive.org/search?query=qisas+an+nabiyyin+lil+atfal'
    },
    {
      id: 'BK-07', judul: 'Al-Maktabah Asy-Syamilah Online', penulis: 'Shamela.ws', kategori: 'Buku Online', kelas: 'Kelas IX', emoji: '⚖️', warna: 'from-slate-700 to-emerald-950',
      deskripsi: 'Arsip digital ribuan kitab klasik Nahwu, Shorof, Balaghah, dan kamus bahasa Arab.',
      arab: 'الْمَكْتَبَةُ الشَّامِلَةُ',
      indo: 'Sumber rujukan utama bagi pelajar tingkat lanjut dan guru bahasa Arab.',
      link: 'https://shamela.ws/'
    },
    {
      id: 'BK-08', judul: 'Kalilah wa Dimnah (Fabel Klasik Arab)', penulis: 'Ibn Al-Muqaffa\'', kategori: 'Story Book', kelas: 'Kelas IX', emoji: '🦁', warna: 'from-teal-800 to-emerald-900',
      deskripsi: 'Kumpulan cerita fabel hewan yang sarat hikmah dan keindahan sastra Arab.',
      arab: 'كَلِيْلَةُ وَدِمْنَةُ',
      indo: 'Bacaan sastra klasik yang memperkaya mufrodat dan gaya bahasa bercerita.',
      link: 'https://www.hindawi.org/books/26176421/'
    },
    {
      id: 'BK-09', judul: 'Al-Qira\'ah Ar-Rasyidah (Jilid 1–4)', penulis: 'Abul Hasan An-Nadwi', kategori: 'Qishah Islamiyah', kelas: 'Kelas VIII & IX', emoji: '✨', warna: 'from-cyan-700 to-teal-900',
      deskripsi: 'Antologi bacaan bahasa Arab yang disusun bertahap untuk mengasah kemampuan membaca dan menulis.',
      arab: 'الْقِرَاءَةُ الرَّاشِدَةُ',
      indo: 'Menyajikan kisah teladan singkat dengan tata bahasa Arab yang fasih.',
      link: 'https://archive.org/search?query=al+qiraah+ar+rashidah'
    },
    {
      id: 'BK-10', judul: 'Kamus Almaany Arab–Indonesia Online', penulis: 'Almaany.com', kategori: 'Buku Online', kelas: 'Semua Kelas', emoji: '🔍', warna: 'from-emerald-600 to-teal-800',
      deskripsi: 'Kamus digital cepat untuk mencari arti kata, jamak taksir, sinonim, dan contoh kalimat.',
      arab: 'قَامُوْسُ الْمَعَانِيْ عَرَبِيّ - إِنْدُوْنِيْسِيّ',
      indo: 'Alat bantu wajib saat menerjemahkan teks Qira\'ah atau membuat kalimat Kitabah.',
      link: 'https://www.almaany.com/id/dict/ar-id/'
    },
    {
      id: 'BK-11', judul: 'Matan Al-Ajurrumiyyah (Dasar Ilmu Nahwu)', penulis: 'Ibnu Ajurrum', kategori: 'Buku Online', kelas: 'Kelas VIII & IX', emoji: '📘', warna: 'from-blue-800 to-indigo-950',
      deskripsi: 'Kitab ringkas fondasi ilmu Nahwu yang paling banyak dipelajari di madrasah dan pesantren.',
      arab: 'مَتْنُ الْآجُرُّوْمِيَّةِ فِيْ عِلْمِ النَّحْوِ',
      indo: 'Ringkasan padat kaidah Marfu\'at, Manshubat, dan Majrurat dalam bahasa Arab.',
      link: 'https://archive.org/search?query=al+ajurrumiyyah'
    },
    {
      id: 'BK-12', judul: 'Matan Al-Bina wal Asas (Dasar Ilmu Shorof)', penulis: 'Imam Ad-Danquri', kategori: 'Buku Online', kelas: 'Kelas VIII & IX', emoji: '📙', warna: 'from-orange-700 to-amber-900',
      deskripsi: 'Panduan dasar mengenal wazan-wazan Fi\'il Tsulatsi Mujarrad dan Mazid.',
      arab: 'مَتْنُ الْبِنَاءِ وَالْأَسَاسِ فِيْ عِلْمِ الصَّرْفِ',
      indo: 'Membantu siswa mengenali pola perubahan kata kerja bahasa Arab.',
      link: 'https://archive.org/search?query=matn+al+bina+wal+asas'
    },
    {
      id: 'BK-13', judul: 'Al-Arabiyyah Lin-Nasyi\'in (Bahasa Arab Remaja)', penulis: 'Kementerian Pendidikan Arab Saudi', kategori: 'Buku Online', kelas: 'Kelas VII & VIII', emoji: '🎓', warna: 'from-emerald-700 to-cyan-900',
      deskripsi: 'Buku teks lengkap untuk remaja/pelajar setingkat MTs yang mencakup 4 keterampilan berbahasa.',
      arab: 'الْعَرَبِيَّةُ لِلنَّاشِئِيْنَ',
      indo: 'Materi disajikan sangat komunikatif dengan tema sekolah, keluarga, dan keseharian.',
      link: 'https://archive.org/search?query=al+arabiyyah+lin+nashieen'
    },
    {
      id: 'BK-14', judul: 'Al-Jazeera Learning Arabic (Artikel & Berita)', penulis: 'Al Jazeera Media Institute', kategori: 'Buku Online', kelas: 'Kelas IX', emoji: '📰', warna: 'from-sky-700 to-blue-950',
      deskripsi: 'Portal belajar bahasa Arab modern melalui berita, teks bacaan, dan latihan interaktif.',
      arab: 'تَعَلَّمِ الْعَرَبِيَّةَ - الْجَزِيْرَةُ',
      indo: 'Bagus untuk melatih pemahaman bacaan bahasa Arab kontemporer.',
      link: 'https://learning.aljazeera.net/ar'
    },
    {
      id: 'BK-15', judul: 'Global Storybooks Arabic (Cerita Audio & Teks)', penulis: 'Global Storybooks', kategori: 'Story Book', kelas: 'Semua Kelas', emoji: '🎧', warna: 'from-purple-700 to-indigo-900',
      deskripsi: 'Puluhan cerita pendek bahasa Arab gratis lengkap dengan tombol audio bacaan.',
      arab: 'قِصَصٌ عَالَمِيَّةٌ بِاللُّغَةِ الْعَرَبِيَّةِ',
      indo: 'Sangat ideal untuk menggabungkan latihan membaca (Qira\'ah) dan menyimak (Istima\').',
      link: 'https://globalstorybooks.net/'
    }
  ]
};
