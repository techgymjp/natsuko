window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.kurofune = {
  title: `Kapal Hitam`,
  sub: `Kapal yang Membangunkan Negeri Tertidur`,
  year: `1853 sampai 1854`,
  place: `Kastel Edo, Uraga, dan Yokohama`,
  role: `Anggota Dewan Senior Keshogunan Tokugawa`,
  roleNote: `Di posisi Abe Masahiro`,
  meters: [`Ruang untuk Menghindari Perang`, `Wibawa Keshogunan`, `Pertahanan Pesisir`],
  intro: [
    `1853. Selama lebih dari 200 tahun, Jepang hanya berhubungan dengan segelintir negara asing.`,
    `Keshogunan tahu bahwa Tiongkok Qing kalah dalam Perang Candu melawan Inggris.`,
    `Setahun sebelumnya, pos dagang Belanda di Nagasaki mengabarkan bahwa sebuah armada Amerika sedang menuju Jepang.`,
    `Anda adalah Abe Masahiro, anggota senior dewan shogun. Pada 8 Juli 1853, datang laporan mendesak: kapal-kapal hitam asing muncul di lepas Uraga.`
  ],
  endings: [
    { title: `Terlindungi Tanpa Tembakan`, text: `Tanpa satu pun tembakan, negeri ini berdiri di ambang zaman baru. Anda membeli waktu, dan memakai waktu itu untuk bersiap.` },
    { title: `Wibawa yang Goyah`, text: `Perang terhindar. Namun banyak orang mulai meragukan cara keshogunan mengambil keputusan.` },
    { title: `Teluk yang Terbakar`, text: `Dentuman meriam menggema di Teluk Edo. Konflik yang dimulai tanpa persiapan meninggalkan luka dalam pada negeri ini.` }
  ],
  epilogue: `Dalam sejarah, setelah Perjanjian Kanagawa, Jepang membuat perjanjian serupa dengan Inggris, Rusia, dan Belanda. Abe Masahiro mendorong pembangunan meriam pantai Shinagawa, pengangkatan pejabat yang cakap, dan pendirian Pusat Pelatihan Angkatan Laut Nagasaki. Ia wafat pada 1857, saat masih berusia tiga puluhan. Tahun berikutnya, di bawah Perdana Menteri Ii Naosuke, keshogunan menandatangani Perjanjian Persahabatan dan Perdagangan dengan Amerika Serikat, yang mengizinkan perdagangan.`,
  turns: [
    {
      clock: `8 Juli 1853, malam`,
      title: `Kapal Hitam di Uraga`,
      sit: `Empat kapal perang Amerika membuang sauh di lepas Uraga. Dua di antaranya kapal uap, bergerak dengan asap sendiri. Skuadron dipimpin Komodor Perry, panglima Skuadron Hindia Timur. Ia mengatakan membawa surat dari Presiden, dan menolak permintaan untuk pergi ke Nagasaki. Kantor magistrat Uraga meminta perintah. Sebelas tahun lalu, keshogunan mencabut perintah mengusir kapal asing. Kebijakan saat ini adalah memberi mereka kayu bakar dan air lalu memulangkan mereka dengan damai.`,
      rep: [
        { f: `Kantor Magistrat Uraga`, t: `Salah seorang petugas kami mendekati kapal bendera, tetapi Perry berkata ia hanya mau bertemu pejabat tinggi.` },
        { f: `Domain Penjaga Teluk Edo`, t: `Kami sudah mengirim pasukan menjaga pantai, tetapi meriam kami tidak cukup, dan yang ada pun buruk.` },
        { f: `Pejabat Pertahanan Pantai`, t: `Meriam baterai Teluk Edo kita bisa mengusir mereka dengan mudah. Kapal asing tidak perlu ditakuti.`, why: `Baterai Teluk Edo saat itu jauh lebih lemah daripada meriam kapal Amerika, baik jangkauan maupun dayanya. Dalam baku tembak, baterai dan kota pesisir kemungkinan besar akan menerima kerusakan sepihak.` }
      ],
      inv: `Anda meminta meriam baterai Uraga dibandingkan dengan meriam kapal hitam. Meriam kapal berjangkauan lebih jauh dan jauh lebih banyak. Jawabannya: dalam baku tembak, tidak ada peluang menang.`,
      adv: {
        c: `Jika sampai perang, kota-kota di Teluk Edo yang pertama terbakar. Kita harus menanganinya dengan tenang dan membeli waktu.`,
        a: `Saya dengar baterai kita bisa mengusir mereka dengan mudah. Jika kita tampak lemah sekarang, mereka akan memanfaatkannya.`,
        d: `Menurut preseden, kapal asing patuh saat disuruh pergi ke Nagasaki. Mengikuti aturan adalah langkah paling aman.`
      },
      flawWhy: `Ares mempercayai klaim bahwa baterai bisa “mengusir mereka dengan mudah”. Tak ada yang benar-benar membandingkan baterai itu dengan meriam di kapal hitam.`,
      opt: [
        { l: `Perintahkan usir kapal-kapal itu`, d: `Perintahkan baterai menembaki kapal hitam dan memaksa mereka pergi.`,
          ok: `Terkejut oleh tembakan, skuadron mundur ke laut untuk sementara. Namun Perry mengumumkan akan membalas dan menggerakkan kapalnya lebih dalam ke Teluk Edo.`,
          ng: `Tembakan balasan dari kapal hitam membungkam baterai, dan kebakaran pecah di desa-desa pesisir.`,
          tl: `Keshogunan menembaki kapal hitam. Tembakan balasan Amerika merusak pesisir.` },
        { l: `Tangani dengan tenang, perkuat penjagaan`, d: `Perintahkan kantor magistrat menghindari bentrokan apa pun dan membeli waktu untuk memutuskan soal surat itu. Minta domain memperkuat penjagaan di sepanjang Teluk Edo.`,
          ok: `Kantor magistrat menangani orang Amerika dengan tenang dan membeli waktu. Penjaga berjajar di pantai Teluk Edo.`,
          ng: `Pembicaraan berjalan tenang, tetapi desas-desus bahwa “kapal asing akan menyerang” menyebar di Edo, dan kota gempar.` },
        { l: `Terus desak agar mereka ke Nagasaki`, d: `Jelaskan bahwa Nagasaki satu-satunya pelabuhan untuk berurusan dengan negara asing, dan tuntut sesuai aturan agar mereka ke sana.`,
          ok: `Kantor magistrat mengulang tuntutan agar kapal pergi ke Nagasaki. Perry menolak dan mengirim perahu survei lebih dalam ke Teluk Edo.`,
          ng: `Perry mengeraskan sikap, memberi isyarat bahwa jika surat tidak diterima, ia akan membawanya sendiri ke Edo.`,
          tl: `Keshogunan terus bersikeras pada Nagasaki. Skuadron Amerika mendesak lebih dalam ke Teluk Edo.` }
      ],
      hist: `Seorang petugas dari kantor magistrat Uraga mendekati kapal bendera Susquehanna, tetapi Perry hanya mau bertemu pejabat tinggi dan menolak pergi ke Nagasaki. Keshogunan memilih menghindari bentrokan dan memerintahkan domain menjaga pantai.`,
      lesson: `Jika Anda bersikap keras tanpa memeriksa kekuatan lawan, Anda bisa berakhir di titik tanpa jalan kembali. Ukur dulu selisih kekuatan mereka dan Anda.`,
      histTl: `Menghindari bentrokan dan memperkuat penjagaan Teluk Edo`
    },
    {
      clock: `Sekitar 11 Juli 1853`,
      title: `Terima Surat Itu?`,
      sit: `Perry memberi isyarat bahwa jika surat tidak diterima, ia akan berlayar ke Edo dan menyerahkannya sendiri. Kapal-kapalnya sudah masuk jauh ke Teluk Edo dan mulai menyurvei. Shogun Tokugawa Ieyoshi terbaring sakit. Sebagian di keshogunan berkata bahwa sekadar menerima surat itu berarti setuju membuka negeri.`,
      rep: [
        { f: `Kantor Magistrat Uraga`, t: `Perry berkata jawabannya tidak harus segera. Yang pertama ia inginkan adalah agar kita menerima surat itu.` },
        { f: `Kantor Magistrat Kota Edo`, t: `Edo gempar. Sebagian orang keluar melihat kapal hitam, dan yang lain mengungsi dari kota.` },
        { f: `Pejabat Peneliti Preseden`, t: `Tujuh tahun lalu, kapal Biddle pergi begitu saja saat kita menolak menerima apa pun. Jika kita menolak dengan tegas, yang ini juga akan pergi.`, why: `Berbeda dengan Biddle, Perry siap bertahan sekalipun ditolak. Ia datang dengan kapal uap dan menyurvei jauh ke dalam Teluk Edo. Jika keshogunan terus menolak, bentrokan bisa pecah tepat di depan Edo.` }
      ],
      inv: `Anda meminta kantor magistrat Uraga menjelaskan Perry lebih rinci. Berbeda dengan Biddle, ia tidak menunjukkan tanda akan mundur jika ditolak. Perahu surveinya terus bergerak lebih dalam ke Teluk Edo.`,
      adv: {
        c: `Mari terima surat itu dan katakan kita akan meluangkan waktu untuk menjawab. Menghindari bentrokan yang utama saat ini.`,
        a: `Kalau kita menerimanya, lempar balik tuntutan mereka saat itu juga. Katakan jelas bahwa kita tidak akan mengizinkan perdagangan maupun pelabuhan.`,
        d: `Menurut preseden, kapal Biddle pergi saat ditolak. Jika kita menanggapi dengan cara sama, saya yakin itu memberi peluang tertinggi mereka pergi.`
      },
      flawWhy: `Laplace menerapkan kasus sebelumnya apa adanya. Sifat skuadron dan tekad panglimanya kali ini berbeda.`,
      opt: [
        { l: `Terima di Kurihama, jawab tahun depan`, d: `Siapkan tempat pertemuan di Kurihama dekat Uraga dan terima surat itu. Katakan jawaban menyusul, dan jangan janjikan apa pun di tempat.`,
          ok: `Pada 14 Juli, magistrat Uraga menerima surat itu di Kurihama. Perry berkata akan kembali tahun depan untuk jawabannya, dan skuadron berlayar pergi.`,
          ng: `Surat diterima, tetapi di Edo terdengar suara bahwa “keshogunan tunduk pada orang asing”.` },
        { l: `Tolak surat dan suruh ke Nagasaki`, d: `Pegang aturan negeri dan tolak menerimanya di sini.`,
          ok: `Perry menunjukkan ketidaksenangan tetapi untuk sementara mundur ke laut. Ia belum membatalkan rencananya masuk lebih dalam ke Teluk Edo.`,
          ng: `Skuadron bergerak lebih dalam ke teluk, cukup dekat untuk terlihat dari Edo. Kota jatuh dalam kekacauan.`,
          tl: `Keshogunan menolak surat. Skuadron Amerika mendekati Edo.` },
        { l: `Terima, lalu tolak mentah tuntutannya`, d: `Terima surat itu, tetapi katakan di tempat bahwa Anda tidak mengizinkan perdagangan maupun pelabuhan terbuka.`,
          ok: `Posisi keshogunan jelas. Namun Perry pergi sambil berkata, “Lain kali saya datang dengan armada lebih besar.”`,
          ng: `Perry mengeraskan sikap setelah ditolak dan memperluas surveinya di Teluk Edo.`,
          tl: `Keshogunan menolak tuntutan saat menerima surat. Amerika mengeraskan sikap.` }
      ],
      hist: `Keshogunan memutuskan menerima surat itu. Pada 14 Juli, para magistrat Uraga menerima surat Presiden Fillmore di Kurihama. Jawaban ditunda sampai tahun berikutnya, dan Perry meninggalkan Teluk Edo pada 17 Juli. Tak lama kemudian, pada 27 Juli, Shogun Ieyoshi wafat.`,
      lesson: `Yang berhasil dulu tidak selalu berhasil lagi. Sebelum bersandar pada preseden, periksa apakah lawan dan situasinya sama seperti sebelumnya.`,
      histTl: `Menerima surat di Kurihama dan menunda jawaban sampai tahun berikutnya`
    },
    {
      clock: `Agustus 1853`,
      title: `Minta Pendapat?`,
      sit: `Shogun Ieyoshi telah wafat, dan penggantinya, Iesada, sakit-sakitan. Perry akan kembali tahun depan untuk mendapat jawaban. Haruskah keshogunan memutuskan sendiri, atau meminta pandangan para daimyo dan pejabatnya? Sampai sekarang, dewan shogun yang menangani urusan luar negeri. Bahkan bertanya kepada daimyo tozama, para penguasa di luar lingkaran dalam Tokugawa, belum pernah terjadi.`,
      rep: [
        { f: `Utusan Domain Mito`, t: `Tokugawa Nariaki, mantan penguasa Mito, mendesak sikap tegas terhadap orang asing.` },
        { f: `Kantor Keuangan`, t: `Membangun meriam pantai dan kapal besar akan menelan biaya luar biasa. Tanpa bantuan domain, mustahil.` },
        { f: `Salah Satu Ajudan Anda`, t: `Sebagian besar daimyo ingin kapal-kapal itu diusir tahun depan. Itulah kehendak bangsa.`, why: `Pendapat yang benar-benar diterima beragam. Banyak yang berkata Jepang harus menghindari perang sambil menunda jawaban, dan hanya sebagian yang menuntut mengusir kapal saat itu juga. Berbicara tentang “kehendak bangsa” sebelum pendapat terkumpul adalah terlalu dini.` }
      ],
      inv: `Anda membaca dan membandingkan surat-surat yang sudah masuk dari para daimyo. Pandangan mereka berserakan, dan tak banyak yang jelas menuntut pengusiran kapal.`,
      adv: {
        c: `Ini perkara penting bagi bangsa. Kita harus meminta pandangan daimyo dan pejabat. Jika semua ikut memutuskan, semua akan mengikuti.`,
        a: `Sebagian besar daimyo ingin kapal diusir. Kita harus mengikuti kehendak bangsa dan memutuskan mengusirnya tahun depan.`,
        d: `Jika pertanyaannya kabur, jawabannya cenderung kabur juga. Lebih efisien menyajikan rancangan kebijakan, meminta pandangan atasnya, dan sekaligus menyiapkan pertahanan.`
      },
      flawWhy: `Ares yakin bahwa pendapat yang belum terkumpul adalah “kehendak bangsa”. Kebijakan yang dibangun di atas anggapan itu langsung mengarah pada bentrokan tahun depan.`,
      opt: [
        { l: `Minta pandangan daimyo dan pejabat`, d: `Tunjukkan terjemahan surat itu, dan terima pendapat tertulis bahkan dari daimyo tozama serta pejabat keshogunan.`,
          ok: `Beberapa ratus pendapat tertulis masuk. Diberi suara dalam perkara nasional membuat banyak orang ingin membantu keshogunan.`,
          ng: `Pendapat terpecah, dan tak muncul rencana yang menentukan. Ini juga membuka jalan bagi daimyo tozama untuk bersuara dalam politik keshogunan.` },
        { l: `Ajukan rancangan, lalu minta pendapat`, d: `Pertama sajikan rencana keshogunan: “hindari perang dan tunda jawaban.” Minta pandangan atasnya. Sekaligus mulai membangun meriam pantai dan kapal besar.`,
          ok: `Para daimyo menyusun pandangan di sekitar rencana keshogunan, dan perdebatan lebih mudah menyatu. Pembangunan meriam pantai dimulai.`,
          ng: `Sebagian daimyo menggerutu bahwa “kesimpulannya sudah ditentukan lebih dulu”. Meski begitu, pertahanan maju.`,
          tl: `Keshogunan mengajukan rancangan sebelum meminta pendapat. Perdebatan menyatu, dan pertahanan pesisir maju.` },
        { l: `Umumkan kapal akan diusir tahun depan`, d: `Ikuti kehendak bangsa dan putuskan mengusir Perry saat ia kembali.`,
          ok: `Mereka yang ingin mengusir orang asing menyambut kebijakan keras itu. Namun pejabat pertahanan pantai paling tahu bahwa kekuatan untuk melakukannya tidak ada.`,
          ng: `Kabar kebijakan itu sampai ke Amerika, dan armada yang lebih besar diperkirakan datang pada kunjungan berikutnya.`,
          tl: `Keshogunan mengumumkan akan mengusir kapal tahun depan. Bahaya perang meningkat.` }
      ],
      hist: `Abe Masahiro menunjukkan terjemahan surat itu kepada para daimyo dan meminta pandangan secara luas, bahkan dari daimyo tozama dan pejabat keshogunan. Pendapat konon juga masuk dari warga kota. Sebagian besar pendapat menyatakan Jepang harus menghindari perang sambil menunda jawaban. Pada tahun yang sama, Abe mulai membangun meriam pantai Shinagawa dan mencabut larangan membangun kapal besar. Meminta pendapat seluas itu membuat tanggapan tampak sebagai upaya nasional. Sebagian sejarawan juga memandangnya sebagai titik balik yang melemahkan sistem di mana keshogunan sendiri yang memutuskan urusan negara.`,
      lesson: `Mengumpulkan pandangan secara luas itu penting. Namun pertanyaan tanpa rancangan untuk ditanggapi bisa membuat jawaban berserakan.`,
      histTl: `Meminta pandangan daimyo dan pejabat keshogunan secara luas`
    },
    {
      clock: `Februari 1854`,
      title: `Perry Kembali`,
      sit: `Perry kembali lebih awal daripada yang ia katakan. Skuadronnya bertambah menjadi tujuh kapal, kemudian sembilan. Kali ini ia berlabuh di lepas Koshiba, lebih dekat ke Edo daripada sebelumnya. Keshogunan memberitahunya ingin bertemu di Uraga, tetapi Perry bersikeras di tempat yang lebih dekat ke Edo.`,
      rep: [
        { f: `Komisaris Penerimaan`, t: `Perry menolak Uraga dan ingin berunding di tempat yang lebih dekat ke Edo.` },
        { f: `Pejabat Pembangunan Meriam Shinagawa`, t: `Pembangunan meriam pantai berjalan, tetapi belum selesai.` },
        { f: `Pejabat Magistrat Uraga`, t: `Kalau kita tegas menyuruh Perry kembali ke Uraga, ia akan patuh. Terakhir kali, pada akhirnya ia menyerahkan surat di Kurihama, tempat pilihan kita.`, why: `Kali ini Perry menolak berunding di Uraga dan terus bersikeras di tempat yang lebih dekat ke Edo. Jika keshogunan bertahan pada Uraga, skuadron bisa saja berlayar sampai ke depan Edo.` }
      ],
      inv: `Anda meminta komisaris penerimaan melaporkan secara rinci pembicaraan mereka dengan Perry. Perry sudah berkata terus terang bahwa ia tak berniat kembali ke Uraga.`,
      adv: {
        c: `Terakhir kali, serah terima dilakukan dekat Uraga. Kita harus mengikuti prosedur dan terus bersikeras pada Uraga.`,
        a: `Tak perlu sama sekali memberi mereka tempat berunding. Katakan jawabannya “tidak” dan pulangkan mereka segera.`,
        d: `Yokohama, sebuah desa di antara Uraga dan Edo, memenuhi syarat kedua pihak. Itu kompromi yang optimal.`
      },
      flawWhy: `Minerva berpegang pada prosedur terakhir kali. Ia tidak pernah memeriksa apakah lawan akan menerima prosedur yang sama lagi.`,
      opt: [
        { l: `Bangun balai penerimaan di Yokohama`, d: `Bangun balai penerimaan di desa Yokohama, di antara Uraga dan Edo. Tugaskan Hayashi Fukusai, kepala akademi Konfusianisme keshogunan, memimpin perundingan.`,
          ok: `Balai penerimaan dibangun di Yokohama, dan perundingan dimulai pada Maret. Hayashi menghadapi Perry dengan tenang.`,
          ng: `Perundingan dimulai di Yokohama, tetapi ada kecaman keras karena membiarkan orang asing begitu dekat ke Edo.` },
        { l: `Tetap desak pertemuan di Uraga`, d: `Ikuti prosedur yang sama seperti sebelumnya, dan katakan Anda hanya mau bertemu di Uraga.`,
          ok: `Selagi pesan bolak-balik, skuadron tetap berlabuh. Perundingan tak dimulai, dan waktu berlalu begitu saja.`,
          ng: `Perry kehilangan kesabaran dan menggerakkan skuadron sampai ke depan Edo. Kota jatuh dalam kegemparan.`,
          tl: `Keshogunan bersikeras pada Uraga. Skuadron Amerika mendekati Edo.` },
        { l: `Tolak berunding, serahkan surat penolakan`, d: `Berikan jawaban tertulis bahwa Anda tidak mengizinkan perdagangan maupun pelabuhan terbuka, dan tuntut mereka pergi.`,
          ok: `Anda menyerahkan jawaban, tetapi Perry menolak menerimanya dan menggerakkan skuadron lebih dalam ke Teluk Edo.`,
          ng: `Perry memberi isyarat mungkin akan menutup Teluk Edo. Jika jalur laut terputus, beras dan barang tak lagi sampai ke Edo.`,
          tl: `Keshogunan menolak berunding. Skuadron Amerika mengetatkan tekanan atas Teluk Edo.` }
      ],
      hist: `Perundingan ditetapkan di desa Yokohama, di antara Uraga dan Edo. Keshogunan menunjuk tim komisaris penerimaan yang dipimpin Hayashi Fukusai, dan perundingan dimulai pada Maret.`,
      lesson: `Pisahkan garis yang tidak boleh Anda langgar dari hal yang bisa Anda lepaskan. Jangan pertaruhkan yang benar-benar ingin Anda lindungi hanya demi menjaga muka soal tempat dan prosedur.`,
      histTl: `Membangun balai penerimaan di Yokohama dan setuju berunding`
    },
    {
      clock: `Maret 1854`,
      title: `Isi Perjanjian`,
      sit: `Perundingan di Yokohama berlanjut. Perry meminta tiga hal: perlindungan bagi pelaut Amerika yang karam, pasokan kayu bakar, air, makanan, dan batu bara untuk kapalnya, serta perdagangan. Hayashi, perunding utama, ingin bertahan menolak perdagangan. Anda harus memutuskan seberapa banyak diberikan.`,
      rep: [
        { f: `Komisaris Penerimaan`, t: `Perry sangat teguh soal perlindungan pelaut karam dan pasokan. Soal perdagangan, ia mendengarkan penjelasan kami.` },
        { f: `Kantor Magistrat Nagasaki`, t: `Tiongkok Qing kalah perang melawan Inggris, menyerahkan Hong Kong, dan dipaksa membuka pelabuhan.` },
        { f: `Perwira Pertahanan Teluk Edo`, t: `Kalau kita tidak mengizinkan perdagangan juga, Perry berencana segera memulai perang.`, why: `Saat Hayashi menolak perdagangan dalam perundingan, Perry tidak mendesak keras dan menyetujui perjanjian tanpa perdagangan. Tidak perlu mengizinkan perdagangan sekaligus.` }
      ],
      inv: `Anda membaca ulang catatan komisaris penerimaan. Bahkan setelah perdagangan ditolak, Perry tidak meninggalkan meja. Pasokan dan perlindungan pelaut karam tampaknya yang paling ia pedulikan.`,
      adv: {
        c: `Kita berikan perlindungan bagi yang karam dan pasokan sebagai soal kemanusiaan, dan kita tolak perdagangan. Di garis itu, kita juga bisa melindungi negeri.`,
        a: `Kita tidak perlu memberi apa pun. Beri satu, dan mereka akan menuntut satu demi satu.`,
        d: `Dalam kasus Tiongkok, harga menolak sampai akhir adalah perang dan hilangnya wilayah. Agar peluang konflik menjadi nol, pilihan rasional adalah mengizinkan perdagangan juga.`
      },
      flawWhy: `Laplace memasukkan laporan bahwa “menolak perdagangan berarti perang” langsung ke dalam probabilitasnya. Ia tidak pernah mencari tahu apa yang benar-benar tidak bisa dilepaskan lawan.`,
      opt: [
        { l: `Buka Shimoda, Hakodate; tolak dagang`, d: `Setuju melindungi pelaut karam dan memasok kayu bakar, air, makanan, dan batu bara. Buka pelabuhan Shimoda dan Hakodate untuk keperluan itu. Jangan izinkan perdagangan.`,
          ok: `Pada 31 Maret, Perjanjian Kanagawa ditandatangani. Shimoda dan Hakodate dibuka, dan perdagangan tidak dimasukkan.`,
          ng: `Perjanjian ditandatangani. Namun mereka yang ingin mengusir orang asing menyalahkan keshogunan karena “membuka negeri”.` },
        { l: `Izinkan perdagangan juga`, d: `Agar pasti terhindar dari perang, terima semua tuntutan, termasuk perdagangan.`,
          ok: `Perang terhindar. Namun perdagangan dimulai tanpa persiapan, dan harga barang serta opini publik di dalam negeri terguncang hebat.`,
          ng: `Para daimyo memprotes keputusan mengizinkan perdagangan, dan sebagian domain mulai mengabaikan perintah keshogunan.`,
          tl: `Keshogunan juga mengizinkan perdagangan. Protes keras pecah di dalam negeri.` },
        { l: `Tolak semua tuntutan`, d: `Beri satu, dan mereka akan menuntut yang lain. Jangan berikan apa pun.`,
          ok: `Perry memutus perundingan dan berkata akan meminta instruksi pemerintahnya. Lain kali ia mungkin datang siap berperang.`,
          ng: `Perundingan gagal. Skuadron bergerak lebih dalam ke Teluk Edo dan mengarahkan meriamnya ke Edo.`,
          tl: `Keshogunan menolak semua tuntutan, dan perundingan gagal.` }
      ],
      hist: `Pada 31 Maret 1854, Perjanjian Kanagawa, resminya Perjanjian Perdamaian dan Persahabatan antara Jepang dan Amerika Serikat, ditandatangani di Yokohama. Perjanjian itu membuka Shimoda dan Hakodate untuk memasok kapal dengan kayu bakar, air, makanan, batu bara, dan barang lain, serta menjanjikan pertolongan bagi pelaut karam. Perdagangan tidak dimasukkan. Perjanjian itu juga mengizinkan Amerika Serikat menempatkan konsul di Shimoda, yang membuka jalan bagi perjanjian dagang kemudian.`,
      lesson: `Cari tahu apa yang paling diinginkan lawan dan apa yang paling ingin Anda lindungi. Jangan menyederhanakannya menjadi pilihan antara menolak semuanya dan menerima semuanya.`,
      histTl: `Menandatangani Perjanjian Kanagawa tanpa mengizinkan perdagangan`
    }
  ]
};
