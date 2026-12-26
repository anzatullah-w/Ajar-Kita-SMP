// CP Fase D sesuai teks yang diberikan guru (satu elemen per baris).
const CPG={};
const ag=a=>`Pendidikan Agama ${a} dan Budi Pekerti`;
CPG[ag('Islam')]=`Al-Qur'an Hadis: Memahami ayat dan hadis mengenai keimanan, ketakwaan, toleransi, cinta tanah air, semangat menuntut ilmu, serta kesabaran saat menghadapi ujian dan musibah.
Akidah: Memahami rukun iman serta hal-hal yang memperkuat keimanan.
Akhlak: Memahami sikap ikhlas, syukur, cinta rasul, berbaik sangka (husnuzan), serta kasih sayang terhadap sesama manusia dan lingkungan.
Fikih: Memahami ketentuan ibadah seperti sujud, salat, pengurusan jenazah, haji dan umrah, penyembelihan hewan, kurban, akikah, serta keringanan (rukhsah) dari sudut pandang mazhab fikih.
Sejarah Peradaban Islam: Memahami perkembangan peradaban pada masa Bani Umayyah, Abbasiyah, Fatimiyah, Turki Usmani, Syafawi, dan Mughal.`;
CPG[ag('Kristen')]=`Allah Berkarya: Memahami karya Allah yang mengubah masa depan melalui gereja dan iptek yang dimanfaatkan secara bertanggung jawab; memaknai pemeliharaan Allah atas seluruh ciptaan; meneladani Yesus Kristus; serta memahami bimbingan Roh Kudus saat menghadapi tantangan.
Manusia dan Nilai-nilai Kristiani: Memahami dinamika pergaulan remaja dengan meneladani Yesus Kristus serta menerapkan kerendahan hati, pengendalian diri, kepedulian, dan makna persahabatan.
Gereja dan Masyarakat Majemuk: Memahami peran pelayanan gereja yang membawa pembaruan bagi dunia serta model dialog dan kerja sama antarumat beragama untuk moderasi beragama.
Alam dan Lingkungan Hidup: Memahami keberlanjutan pemeliharaan Allah atas alam serta tanggung jawab manusia dalam mengolah dan melestarikannya.`;
CPG[ag('Katolik')]=`Pribadi Peserta Didik: Memahami manusia sebagai citra Allah yang unik (laki-laki dan perempuan), menyadari kelebihan serta keterbatasan diri, dan memahami peran lingkungan (keluarga, teman, sekolah, gereja) dalam pertumbuhannya.
Yesus Kristus: Memahami pribadi Yesus yang berbelas kasih, pengampun, dan pendoa; pewartaan Kerajaan Allah melalui sabda, perbuatan, dan mukjizat; pemanggilan para murid; kisah sengsara, wafat, kebangkitan, kenaikan ke surga; serta pengutusan Roh Kudus.
Gereja: Memahami gereja sebagai komunitas dan sakramen beserta karya pelayanannya (Kerygma, Liturgia, Martyria, Koinonia, Diakonia), sakramen inisiasi (baptis, ekaristi, krisma), tobat, pengurapan orang sakit, perkawinan, dan imamat.
Masyarakat: Memahami kebebasan anak-anak Allah, sabda bahagia, hak dan kewajiban sebagai anggota gereja dan warga masyarakat, penghormatan martabat manusia, kepedulian terhadap alam sebagai rumah bersama (Laudato Si), serta dialog dengan agama lain (Nostra Aetate).`;
CPG[ag('Hindu')]=`Kitab Suci Weda: Memahami bagian kitab Upaweda, Wedangga, dan Nibhanda.
Sraddha dan Bhakti: Memahami konsep Atman, Asta Aiswarya, dan Catur Marga.
Susila: Memahami ajaran Tri Hita Karana, Catur Purusa Artha, serta Panca Yama Brata dan Panca Niyama Brata.
Acara: Memahami Upakara, Dharma Gita, serta penerapan pola hidup bersih dan sehat berdasarkan ajaran Weda.
Sejarah Agama Hindu: Memahami sejarah perkembangan agama Hindu di kawasan Asia.`;
CPG[ag('Buddha')]=`Sejarah: Memahami sifat-sifat Buddha Sakyamuni, para pendukung, siswa utama, tokoh inspiratif, dan peristiwa penting pasca-Parinibbana untuk diteladani dalam kehidupan sehari-hari.
Ritual: Memahami meditasi berkesadaran, budaya penghormatan (pūja), hari raya, ziarah ke tempat suci, kunjungan ke rumah ibadah agama lain, penghargaan tradisi lokal, dan dialog kerukunan.
Etika: Memahami ajaran moralitas, jalan Bodhisattva (Paññadika, Saddhadika, Viriyadika), hukum karma dan kelahiran kembali, hak serta kewajiban moral terhadap sesama dan lingkungan, serta sikap bijak terhadap isu kesetaraan gender dan pergaulan remaja.`;
CPG[ag('Khonghucu')]=`Sejarah Suci: Memahami alur wahyu dari nabi purba dan raja suci hingga Nabi Kōngzi, keteladanan para murid dan tokoh besar, serta perkembangan kehidupan beragama di Indonesia.
Kitab Suci: Memahami teks dalam kitab Sishū, Wūjīng, dan Xiaojīng sebagai landasan sejarah suci, iman, ibadah, dan perilaku luhur.
Keimanan: Memahami konsep Tiān, kenabian Nabi Kōngzi, dan watak sejati (xìng).
Tata Ibadah: Memahami ritual persembahyangan kepada Tiān, dì, dan rén.
Perilaku Jūnzi: Memahami cara bersikap sesuai peran di keluarga, masyarakat, dan negara berpedoman pada dìziguī, wūcháng, dan delapan kebajikan (bādé).`;
CPG['Pendidikan Pancasila']=`Pancasila: Memahami sejarah lahirnya Pancasila, kedudukannya sebagai dasar negara, pandangan hidup, dan ideologi negara beserta penerapannya, serta keterkaitannya dengan UUD 1945, Bhinneka Tunggal Ika, dan NKRI.
UUD NRI Tahun 1945: Menerapkan norma dan aturan, memahami hierarki peraturan perundang-undangan, menjalankan hak dan kewajiban warga negara, memahami sejarah, fungsi, dan kedudukan UUD 1945, serta mempraktikkan kebebasan berpendapat di era keterbukaan informasi.
Bhinneka Tunggal Ika: Mengenali dan menerima keberagaman suku, agama, ras, dan antargolongan; memahami pentingnya melestarikan tradisi, kearifan lokal, dan budaya daerah sebagai identitas nasional di tengah arus globalisasi.
Negara Kesatuan Republik Indonesia: Memahami makna Proklamasi Kemerdekaan, konsep wilayah NKRI dalam wawasan nusantara, serta berpartisipasi aktif menjaga keutuhan wilayah negara.`;
CPG['Bahasa Indonesia']=`Menyimak: Menganalisis ide, pandangan, arahan, atau pesan dari teks nonsastra lisan/audio, serta menganalisis unsur intrinsik teks sastra berbentuk audio.
Membaca dan Memirsa: Menganalisis informasi (tersurat maupun tersirat) dari beragam teks visual atau audiovisual, menginterpretasi informasi untuk menyatakan kepedulian atau sikap pro/kontra, serta mengevaluasi kualitas dan kredibilitas teks dengan pembanding sumber lain.
Berbicara dan Mempresentasikan: Menyampaikan gagasan, pandangan, arahan, atau usulan solusi secara kritis dan kreatif melalui monolog, dialog logis, atau format lain, serta mengekspresikan kepedulian dari teks multimodal.
Menulis: Menuliskan gagasan, pengalaman, atau imajinasi ke dalam berbagai jenis teks secara logis, kritis, kreatif, dan menarik; menyampaikan sikap kepedulian atau pro/kontra dalam teks multimodal; serta memanfaatkan kosakata baru bermakna denotatif, konotatif, dan kiasan.`;
CPG['Matematika']=`Bilangan: Membaca, menulis, dan membandingkan berbagai jenis bilangan (bulat, rasional, desimal, berpangkat/akar, notasi ilmiah); menerapkan operasi aritmetika bilangan real beserta estimasi untuk pemecahan masalah (termasuk literasi finansial); serta menggunakan rasio (skala, proporsi, laju perubahan).
Aljabar: Memprediksi dan menggeneralisasi pola objek/bilangan; memodelkan situasi ke bentuk aljabar dan sifat operasinya; memahami relasi dan fungsi beserta representasinya; membedakan grafik fungsi linear dan nonlinear; serta menyelesaikan persamaan/pertidaksamaan linear satu variabel dan sistem persamaan linear dua variabel.
Pengukuran: Menghitung keliling, luas, panjang busur, sudut, dan luas juring lingkaran; menjelaskan serta menghitung luas permukaan dan volume bangun ruang (prisma, tabung, bola, limas, kerucut); dan memahami dampak perubahan ukuran secara proporsional pada bangun datar maupun ruang.
Geometri: Membuat jaring-jaring bangun ruang; memanfaatkan hubungan antarsudut pada garis berpotongan/sejajar; menerapkan sifat kekongruenan dan kesebangunan; membuktikan dan memakai teorema Pythagoras (termasuk jarak dua titik pada bidang Kartesius); serta melakukan transformasi geometri tunggal (refleksi, translasi, rotasi, dilatasi).
Analisis Data dan Peluang: Merumuskan pertanyaan, mengumpulkan, menyajikan (diagram batang/lingkaran), dan menganalisis data; memilih sampel representatif; menghitung dan menafsirkan ukuran pemusatan (mean, median, modus) serta jangkauan beserta dampaknya jika data berubah; dan memahami peluang serta frekuensi relatif untuk menentukan frekuensi harapan.`;
CPG['Bahasa Inggris']=`Menyimak – Berbicara: Memahami alur informasi, ide utama, dan detail dari teks lisan bertopik keseharian atau minat pribadi; serta menyampaikan ide dan pengalaman secara lisan memakai kalimat sederhana dan majemuk dalam situasi formal maupun informal.
Membaca – Memirsa: Memahami alur informasi beserta makna tersurat dan tersirat dari beragam teks tertulis atau multimodal mengenai topik sehari-hari atau minat, lalu meresponsnya sesuai konteks.
Menulis – Mempresentasikan: Mengomunikasikan gagasan dan pengalaman lewat teks tertulis atau multimodal menggunakan kalimat sederhana dan majemuk dengan struktur dan unsur kebahasaan yang tepat, serta mengemukakan pendapat dan mempertahankan argumen terkait topik keseharian atau minat.`;
CPG['IPA']=`Pemahaman IPA: Menelaah identifikasi makhluk hidup; menganalisis klasifikasi, sifat, dan perubahan materi; memahami sistem organisasi kehidupan dan gangguan organ; mengkaji interaksi makhluk hidup dengan lingkungan untuk mitigasi perubahan iklim; menganalisis pewarisan sifat dan membuat produk bioteknologi konvensional; menerapkan pengukuran fisis; menganalisis gerak, gaya, tekanan, usaha, energi, kalor, gelombang, kemagnetan, dan kelistrikan (termasuk energi ramah lingkungan); mengkaji tata surya terkait fenomena alam dan iklim; serta mengevaluasi upaya menghindari zat aditif dan adiktif berbahaya.
Keterampilan Proses: Menjalankan siklus inkuiri ilmiah yang mencakup kegiatan mengamati, merumuskan pertanyaan dan prediksi, merencanakan dan melakukan penyelidikan memakai alat ukur secara akurat, mengolah dan menganalisis data (tabel/grafik/model), mengevaluasi sumber ketidakpastian dan refleksi, serta mengomunikasikan hasil secara sistematis.`;
CPG['Informatika']=`Berpikir Komputasional: Menerapkan pemikiran komputasional untuk masalah keseharian maupun komputasi; memahami konsep himpunan data terstruktur sederhana dan lembar kerja pengolah data; serta menuliskan urutan instruksi dalam bentuk pseudocode.
Literasi Digital: Memahami cara kerja mesin pencari, evaluasi kredibilitas sumber, ekosistem pers digital, serta membedakan fakta, opini, dan hoaks; memanfaatkan aplikasi pengolah kata, lembar kerja, dan presentasi; memahami komponen dan cara kerja komputer serta konektivitas jaringan lokal dan internet; mengenal ruang publik virtual dan produksi konten; serta menjaga keamanan dan etika digital (rekam jejak, empati, pencegahan perundungan, kata sandi aman, perlindungan dari malware, privasi data, dan mindfulness digital).`;
CPG['IPS']=`Pemahaman Konsep: Menjelaskan keragaman geografis Indonesia, konektivitas antarruang untuk pelestarian sumber daya alam, serta pengaruh aktivitas manusia terhadap perubahan iklim dan bencana alam beserta mitigasi dan adaptasinya untuk mendukung SDGs; menganalisis kegiatan ekonomi masyarakat (harga, pasar, lembaga keuangan, perdagangan internasional), peran di era digital, dan potensi Indonesia menjadi negara maju; menguraikan interaksi, lembaga, dinamika, dan perubahan sosial budaya dalam masyarakat majemuk; serta menerapkan konsep dasar sejarah (manusia, ruang, waktu, kronologi, perubahan) pada sejarah lokal, toponimi wilayah, asal-usul nenek moyang, dan jalur rempah nusantara.
Keterampilan Proses: Melakukan pengamatan sistematis, merumuskan pertanyaan dengan bimbingan, mengumpulkan informasi secara kolaboratif dari sumber primer, mengolah dan memprioritaskan gagasan, menguji konsep melalui simulasi atau studi kasus, mengevaluasi dan menarik simpulan, menyajikan temuan lewat media yang tepat, serta menyusun rencana tindak lanjut kolaboratif.`;
CPG['Seni Musik']=`Mengalami: Mengenali dan menerapkan nada, irama, serta melodi memakai instrumen berbasis teknologi sesuai kondisi daerah, sekaligus mengidentifikasi ciri khas berbagai genre dan era musik.
Merefleksikan: Memberikan umpan balik atas keterampilan bermusik dan karya sendiri maupun orang lain sesuai genre dengan istilah musik yang tepat.
Berpikir dan Bekerja Artistik: Menerapkan proses latihan untuk meningkatkan keterampilan; serta membawakan musik daerah/Nusantara dan karya modern Indonesia secara ekspresif (individu atau kelompok).
Menciptakan: Menghasilkan lagu sederhana dengan mengembangkan irama dan melodi menggunakan beragam alat musik.
Berdampak: Menunjukkan minat, empati, dan kepedulian terhadap isu lingkungan melalui aktivitas bermusik.`;
CPG['Seni Rupa']=`Mengalami: Menganalisis unsur rupa dan prinsip desain pada benda sekitar atau karya seni rupa.
Merefleksikan: Merefleksikan dan mengapresiasi karya sendiri dan teman sekelas, serta membandingkan unsur rupa, prinsip desain, dan fungsinya memakai kosakata seni rupa yang tepat.
Berpikir dan Bekerja Artistik: Menerapkan berbagai teknik penggunaan alat dan bahan serta mengeksplorasi alternatif material di lingkungan sekitar.
Menciptakan: Menghasilkan karya seni rupa berbasis pengalaman atau pengamatan lingkungan dengan mempertimbangkan aspek fungsi serta gaya/teknik yang dipelajari.
Berdampak: Menciptakan karya seni rupa sebagai respons atas pengalaman sehari-hari serta ekspresi perasaan atau minat.`;
const isiLama=isiPaket;
isiPaket=k=>{const c=CPG[k.mapel];if(c&&k.cp.startsWith('[Ringkasan draf'))k.cp=c;isiLama(k);if(c&&k.cp.startsWith('[Ringkasan draf'))k.cp=c};
// TP dan materi lima mapel Agama, disusun dari CP di atas.
// Urutan: VII smt 1, VII smt 2, VIII smt 1, VIII smt 2, IX smt 1, IX smt 2. TP dipisah "|".
const tambah=(a,materi,...s)=>{const t=s.map(x=>x.split('|').map(y=>'Murid mampu '+y+'.'));ATP[ag(a)]=[[t[0],t[1]],[t[2],t[3]],[t[4],t[5]]];MATERI[ag(a)]=materi};
tambah('Kristen','Karya dan pemeliharaan Allah, teladan Yesus Kristus, Roh Kudus, pergaulan remaja, pelayanan gereja, moderasi beragama, dan pelestarian alam.',
'menjelaskan bentuk pemeliharaan Allah atas seluruh ciptaan|meneladani Yesus Kristus dalam kerendahan hati dan persahabatan','menerapkan pengendalian diri dan kepedulian dalam pergaulan remaja|menjelaskan bimbingan Roh Kudus saat menghadapi tantangan',
'menjelaskan pelayanan gereja yang membawa pembaruan bagi dunia','mempraktikkan dialog dan kerja sama antarumat beragama',
'menilai pemanfaatan iptek secara bertanggung jawab sebagai bagian dari karya Allah','merancang aksi melestarikan alam sebagai tanggung jawab iman');
tambah('Katolik','Manusia sebagai citra Allah, pribadi dan karya Yesus Kristus, Gereja dan sakramen, hak dan kewajiban, martabat manusia, lingkungan, dan dialog antaragama.',
'menjelaskan diri sebagai citra Allah yang unik beserta kelebihan dan keterbatasannya|menganalisis peran keluarga, teman, sekolah, dan gereja bagi pertumbuhan diri','meneladani Yesus yang berbelas kasih, pengampun, dan pendoa|menjelaskan pewartaan Kerajaan Allah melalui sabda, perbuatan, dan mukjizat',
'menjelaskan sengsara, wafat, kebangkitan, kenaikan Yesus, dan pengutusan Roh Kudus','menjelaskan Gereja sebagai komunitas beserta lima karya pelayanannya',
'menjelaskan makna sakramen dalam kehidupan beriman','merancang aksi menghormati martabat manusia, merawat alam, dan berdialog dengan agama lain');
tambah('Hindu','Upaweda, Wedangga, Nibhanda, Atman, Asta Aiswarya, Catur Marga, Tri Hita Karana, Catur Purusa Artha, Upakara, Dharma Gita, dan sejarah Hindu di Asia.',
'mengidentifikasi Upaweda, Wedangga, dan Nibhanda|menjelaskan konsep Atman dalam diri manusia','menerapkan Tri Hita Karana dalam kehidupan sehari-hari|menerapkan pola hidup bersih dan sehat menurut ajaran Weda',
'menjelaskan Asta Aiswarya dan Catur Marga','menerapkan Catur Purusa Artha, Panca Yama Brata, dan Panca Niyama Brata',
'menjelaskan Upakara dan melantunkan Dharma Gita','menganalisis sejarah perkembangan agama Hindu di Asia');
tambah('Buddha','Sifat Buddha Sakyamuni, siswa utama, pasca-Parinibbana, meditasi, puja, hari raya, moralitas, jalan Bodhisattva, hukum karma, dan isu remaja.',
'meneladani sifat Buddha Sakyamuni, para pendukung, dan siswa utama|mempraktikkan meditasi berkesadaran dan puja','menerapkan ajaran moralitas dalam pergaulan remaja|menjelaskan makna hari raya dan ziarah ke tempat suci',
'menganalisis jalan Bodhisattva dan keteladanan tokoh inspiratif','menjelaskan hukum karma dan kelahiran kembali',
'menjelaskan peristiwa penting pasca-Parinibbana','merancang aksi kerukunan serta sikap bijak terhadap kesetaraan gender dan lingkungan');
tambah('Khonghucu','Sejarah suci, kitab Sishu, Wujing, dan Xiaojing, konsep Tian, watak sejati, persembahyangan, serta perilaku Junzi.',
'menjelaskan alur wahyu dari nabi purba dan raja suci hingga Nabi Kongzi|mengidentifikasi kitab Sishu, Wujing, dan Xiaojing','menjelaskan konsep Tian dan watak sejati|menerapkan diziguī dalam keluarga dan sekolah',
'meneladani para murid Nabi Kongzi dan tokoh besar','mempraktikkan persembahyangan kepada Tian, di, dan ren',
'menerapkan wuchang dan delapan kebajikan di masyarakat','menganalisis perkembangan kehidupan beragama Khonghucu di Indonesia');
