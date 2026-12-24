window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.thaicave = {
  title: `Penyelamatan Gua Tham Luang`,
  sub: `13 Orang Terjebak di Gua yang Banjir`,
  year: `Juni sampai Juli 2018`,
  place: `Gua Tham Luang, Provinsi Chiang Rai, Thailand`,
  role: `Komandan operasi penyelamatan`,
  roleNote: `Di posisi Gubernur Chiang Rai Narongsak Osottanakorn`,
  meters: [`Nyawa ke-13 Orang`, `Waktu Sebelum Hujan dan Udara Habis`, `Keselamatan Penyelamat`],
  intro: [
    `23 Juni 2018. Provinsi Chiang Rai di Thailand utara. Gua Tham Luang berada di pegunungan dekat perbatasan Myanmar.`,
    `Sehabis latihan, 12 anak dari tim sepak bola remaja Wild Boars dan pelatih mereka yang berusia 25 tahun masuk ke gua.`,
    `Selagi mereka di dalam, hujan lebat turun, dan lorong-lorong terisi air. Ke-13 orang itu tak bisa keluar lagi.`,
    `Anda adalah gubernur Chiang Rai. Sepeda dan tas yang ditinggalkan di mulut gua adalah satu-satunya tanda bahwa mereka masih di dalam.`
  ],
  endings: [
    { title: `Ke-13 Orang Pulang`, text: `Saat anak-anak terakhir dan pelatih mereka keluar, sorak membahana di depan gua. Orang-orang yang berkumpul dari seluruh dunia mengembalikan ke-13 orang itu kepada keluarganya.` },
    { title: `Harga yang Mahal`, text: `Anak-anak terselamatkan. Namun penundaan dan langkah gegabah menumpuk, dan para penyelamat membayar harga mahal.` },
    { title: `Di Luar Jangkauan`, text: `Anda tak bisa mengimbangi air dan waktu. Penyelamatan tidak menjangkau semua orang.` }
  ],
  epilogue: `Dalam sejarah, seluruh 12 anak dan pelatih mereka diselamatkan selama tiga hari, dari 8 hingga 10 Juli. Itu hari ke-18 sejak mereka masuk gua. Dilaporkan lebih dari 10.000 orang ikut serta, termasuk Navy SEAL Thailand, penyelam dari banyak negara, dokter, dan relawan. Saman Kunan, yang meninggal saat mengantar tabung udara, dihormati sebagai pahlawan. Pada 2019, dilaporkan bahwa seorang Navy SEAL Thailand juga meninggal akibat infeksi yang ia dapat selama penyelamatan.`,
  turns: [
    {
      clock: `24 Juni 2018`,
      title: `Mulut Gua yang Banjir`,
      sit: `Pencarian dimulai tadi malam. Panjang gua sekitar 10 km. Makin dalam, makin sempit, dengan bagian yang terendam satu demi satu. Tim penyelamat setempat dan penyelam Navy SEAL Thailand sudah masuk, tetapi airnya keruh berlumpur, dan penyelam tak bisa melihat tangannya sendiri. Hujan terus turun, dan air naik.`,
      rep: [
        { f: `Tim Penyelamat Setempat`, t: `Air sudah mencapai sebuah ruang besar tak jauh di dalam mulut gua. Kami tak bisa masuk lebih jauh.` },
        { f: `Penjelajah yang Mengenal Gua`, t: `Jauh di dalam ada tempat tinggi bernama “Pattaya Beach.” Jika mereka sampai di sana, mereka mungkin masih hidup.` },
        { f: `Warga Lama Setempat`, t: `Hujan pada musim ini tidak pernah lama. Tunggu beberapa hari, dan air akan surut sendiri.`, why: `Musim hujan di Thailand utara baru saja dimulai, dan hujan terus datang silih berganti. Jika para penyelamat menunggu air surut sendiri, pencarian tak akan pernah maju.` }
      ],
      inv: `Anda memeriksa prakiraan dinas cuaca. Musim hujan baru saja mulai, dan hujan lebat diperkirakan berlanjut.`,
      adv: {
        c: `Kita harus menyatukan semuanya di bawah satu komando dan mendatangkan pakar selam gua dari seluruh dunia. Jika terlalu memaksa, penyelamat akan mati.`,
        a: `Setiap menit berharga. Kirim penyelam jauh ke dalam dengan semua yang kita punya.`,
        d: `Dalam kasus-kasus lampau, air gua surut dalam beberapa hari setelah hujan berhenti. Pilihan yang efisien adalah menghemat sumber daya dan menunggu permukaan air turun.`
      },
      flawWhy: `Laplace menerapkan rata-rata masa lalu: “saat hujan berhenti, air surut.” Ia melewatkan kondisi saat ini, bahwa musim hujan baru saja dimulai.`,
      opt: [
        { l: `Tunggu air surut`, d: `Mengirim orang ke air keruh berbahaya. Majukan pencarian setelah permukaan air turun.`,
          ok: `Para penyelamat terhindar dari bahaya. Namun air tidak surut, dan waktu berlalu.`,
          ng: `Hujan berlanjut, dan air naik lebih tinggi lagi. Pencarian kembali ke titik nol.`,
          tl: `Para penyelamat menunggu air surut, dan pencarian jauh tertinggal.` },
        { l: `Satukan komando, datangkan pakar dalam dan luar`, d: `Dirikan pos komando di depan gua dan satukan angkatan laut, angkatan darat, provinsi, serta relawan di bawah satu rencana. Datangkan pakar selam gua dari Thailand dan luar negeri.`,
          ok: `Selain Navy SEAL, orang dan peralatan mulai berdatangan dari dalam dan luar Thailand. Pos komando besar berdiri di depan gua.`,
          ng: `Orang-orang datang, tetapi pada hari-hari pertama terjadi kebingungan soal siapa mengerjakan apa.` },
        { l: `Suruh penyelam AL terus menembus air keruh`, d: `Sekalipun tanpa jarak pandang, pakai penyelam yang ada untuk maju sedikit lebih jauh.`,
          ok: `Para penyelam merayap makin dalam. Namun di air yang deras, banyak kejadian nyaris celaka.`,
          ng: `Arus kuat mendorong penyelam mundur, dan salah satunya nyaris hilang.`,
          tl: `Penyelam dipaksa menembus air banjir dan nyaris terjadi bencana.` }
      ],
      hist: `Gubernur Narongsak mendirikan pos komando di depan gua dan memimpin penyelamatan. Navy SEAL Thailand menyelam ke arah gua bagian dalam, dan pemerintah Thailand meminta bantuan negara lain. Pada akhir Juni, penyelam gua Britania, tim penyelamat militer AS, dan yang lain tiba di lokasi.`,
      lesson: `Sebelum memutuskan menunggu, pastikan alasan menunggu itu benar. Di awal krisis, mengumpulkan orang dan informasi di satu tempat itulah yang menciptakan kecepatan.`,
      histTl: `Mendirikan pos komando di gua dan meminta bantuan dalam serta luar negeri`
    },
    {
      clock: `Akhir Juni 2018`,
      title: `Perang Melawan Air`,
      sit: `Pakar selam gua telah tiba dari Britania. Namun hujan terus turun, dan jarak yang bisa ditempuh penyelam hanya bertambah sedikit demi sedikit. Satu-satunya cara menurunkan air adalah memompanya keluar dari gua dan mengurangi air hujan yang mengalir masuk dari gunung. Di gunung di atasnya, tim juga mencari lubang vertikal yang mungkin menuju ke dalam gua.`,
      rep: [
        { f: `Tim Pengeringan`, t: `Jika kita mendatangkan banyak pompa besar, air akan surut perlahan. Namun air yang dipompa keluar akan mengalir ke sawah di hilir.` },
        { f: `Tim Pencari Gunung`, t: `Kami menemukan beberapa lubang di gunung. Namun kami tidak tahu apakah ada yang tersambung ke gua bagian dalam.` },
        { f: `Kontraktor Pengeboran`, t: `Jika kita mengebor dari puncak gunung, kita bisa mencapai anak-anak dalam beberapa hari.`, why: `Belum ada yang tahu di mana anak-anak itu. Lapisan batu tebal berada di atas gua, dan mengebor tanpa tahu posisi atau kedalaman persis tak berpeluang mencapai mereka dalam beberapa hari.` }
      ],
      inv: `Anda membandingkan peta survei gua dengan bentuk gunung. Selama tak ada yang tahu di mana anak-anak itu, tak ada cara menentukan tempat mengebor.`,
      adv: {
        c: `Jalankan pemompaan, penyelaman, dan pencarian sekaligus. Dan jelaskan baik-baik kepada warga hilir yang akan kebanjiran.`,
        a: `Menyelam terlalu lambat. Datangkan alat berat dan bor lurus dari atas.`,
        d: `Metode yang paling terbukti adalah penyelam terampil. Pilihan terbaik adalah mencurahkan sumber daya ke penyelaman.`
      },
      flawWhy: `Ares menganggap optimisme kontraktor pengeboran sebagai fakta. Selama tak ada yang tahu di mana anak-anak itu, menentukan tempat mengebor saja tidak mungkin.`,
      opt: [
        { l: `Pompa, alihkan air, selam, cari lubang sekaligus`, d: `Pompa air keluar dari gua, dan ubah aliran air di gunung agar lebih sedikit yang masuk gua. Penyelam memasang tali pemandu sedikit lebih jauh tiap kali. Jelaskan keadaan kepada petani di hilir.`,
          ok: `Air perlahan surut, dan penyelam bisa memasang tali serta masuk lebih dalam. Para petani yang sawahnya terendam menerima rencana itu.`,
          ng: `Pompa terus bekerja, tetapi setiap hujan lebat membuat air naik lagi. Meski begitu, penyelam terus maju sedikit demi sedikit.` },
        { l: `Kerahkan semua ke penyelam dan tembus ke dalam`, d: `Pindahkan orang dan peralatan dari pemompaan dan pencarian ke penyelaman.`,
          ok: `Penyelam berhasil lebih dalam. Namun permukaan air tidak turun, dan setiap penyelaman tetap berbahaya.`,
          ng: `Air naik, dan di ujung tali pemandu jauh di dalam, seorang penyelam nyaris tak bisa kembali.`,
          tl: `Semua sumber daya ke penyelaman, air tetap tinggi, dan penyelaman berbahaya berlanjut.` },
        { l: `Bor dari gunung untuk menjangkau langsung`, d: `Angkut alat berat ke gunung dan bor menuju gua bagian dalam.`,
          ok: `Pengeboran dimulai. Namun masih tak ada yang tahu di mana anak-anak itu.`,
          ng: `Lubang bor tak pernah mencapai gua. Memindahkan alat berat juga memperlambat pekerjaan lain.`,
          tl: `Pengeboran dimulai sebelum ada yang tahu di mana anak-anak itu, dan waktu terbuang.` }
      ],
      hist: `Tim penyelamat memompa air keluar dari gua dengan pompa besar dan bekerja di gunung untuk mengubah aliran air. Penyelam gua Britania Rick Stanton dan John Volanthen masuk lebih dalam, memasang tali pemandu menembus air keruh. Air yang dipompa merendam sawah di hilir, dan dilaporkan para petani menerimanya.`,
      lesson: `Saat tak bisa bertaruh pada satu langkah, jalankan langkah yang membeli waktu bersamaan dengan langkah yang mendorong maju. Menjelaskan kepada orang yang menanggung biaya juga bagian dari operasi.`,
      histTl: `Memompa air dan mengalihkan aliran selagi penyelam memasang tali lebih dalam`
    },
    {
      clock: `2 Juli 2018`,
      title: `Ditemukan`,
      sit: `Malam hari, dua penyelam Britania menemukan ke-13 orang di sebuah tepian batu sekitar 4 km dari mulut gua. Itu sekitar sepuluh hari sejak mereka masuk gua. Semuanya hidup. Namun jalan ke sana melewati bagian terendam satu demi satu, dan penyelam terampil pun butuh berjam-jam sekali jalan. Anak-anak itu tak punya pengalaman menyelam, dan sebagian bukan perenang yang kuat.`,
      rep: [
        { f: `Laporan dari Lokasi`, t: `Ke-13 orang dipastikan hidup. Mereka kurus, tetapi tampaknya tak ada yang dalam bahaya.` },
        { f: `Tim Medis`, t: `Pertama, mereka butuh makanan, air, dan sesuatu untuk menghangatkan. Seorang dokter perlu mendampingi mereka.` },
        { f: `Penilaian Udara Gua`, t: `Ruangnya besar. Udaranya akan cukup berbulan-bulan.`, why: `Kemudian, seiring penyelamat datang dan pergi, oksigen di ruang itu turun. Dilaporkan pada awal Juli kadarnya turun menjadi sekitar 15%.` }
      ],
      inv: `Anda menyuruh orang membawa alat untuk mengukur udara di ruang itu. Oksigen cukup untuk saat ini, tetapi turun seiring makin banyak orang masuk. Tak ada yang bisa mengatakan udaranya akan cukup berbulan-bulan.`,
      adv: {
        c: `Terburu-buru mengeluarkan mereka terlalu berbahaya. Teruskan mengirim makanan dan tunggu musim kemarau, saat air surut.`,
        a: `Kita sudah tahu di mana mereka. Keluarkan mereka sekarang juga, sebelum hujan berikutnya.`,
        d: `Informasi kita belum cukup. Pilihan dengan nilai harapan tertinggi adalah menyiapkan menunggu dan menyelam sekaligus, sambil mengukur kondisi.`
      },
      flawWhy: `Minerva memilih menunggu dari naluri yang benar: menyelam itu berbahaya. Namun ia melewatkan bahaya menunggu itu sendiri. Oksigen akan turun, dan hujan akan menaikkan air.`,
      opt: [
        { l: `Tinggalkan dokter, siapkan semua opsi sekaligus`, d: `Tinggalkan dokter angkatan laut dan anggota tim bersama ke-13 orang. Kirim makanan dan obat, terus memompa dan mencari lubang, serta susun cara mengeluarkan mereka.`,
          ok: `Dokter angkatan laut dan anggota tim tinggal bersama ke-13 orang itu. Surat mulai bertukar antara anak-anak dan keluarga mereka, dan anak-anak mulai tersenyum lagi.`,
          ng: `Pasokan sampai. Namun setiap perjalanan pulang-pergi ke ruang itu menguras tenaga penyelam.` },
        { l: `Tunggu berbulan-bulan sampai musim hujan usai`, d: `Teruskan membawa pasokan dan tunggu musim kemarau, saat air surut sendiri.`,
          ok: `Anak-anak sudah mendapat pasokan dan tenang. Namun oksigen di ruang itu perlahan turun.`,
          ng: `Hujan menaikkan air, bahkan penyelaman pasokan jadi berbahaya. Oksigen terus turun.`,
          tl: `Para penyelamat memutuskan menunggu berbulan-bulan dan berpacu melawan oksigen yang menipis.` },
        { l: `Suruh penyelam segera mengeluarkan mereka`, d: `Bergerak sebelum hujan berikutnya, tanpa menunggu persiapan.`,
          ok: `Anak pertama berhasil dibawa keluar. Namun alat dan prosedurnya kurang, dan penyelam dipaksa sampai batasnya.`,
          ng: `Seorang anak yang masuk air tanpa persiapan membeku ketakutan di tengah jalan. Seorang penyelam berjuang membawanya kembali.`,
          tl: `Penyelamat mencoba membawa anak-anak keluar tanpa persiapan dan terancam bahaya di bawah air.` }
      ],
      hist: `Pada 2 Juli, penyelam Britania John Volanthen dan Rick Stanton menemukan ke-13 orang itu. Video percakapan “Kalian berapa orang?” “Tiga belas.” ditonton di seluruh dunia. Setelah itu, seorang dokter angkatan laut Thailand dan anggota tim tinggal bersama anak-anak serta mengantar makanan dan obat. Opsi menunggu, menyelam, dan mengebor dikaji berdampingan.`,
      lesson: `Menemukan mereka bukanlah garis akhir. Tepat saat Anda merasa lega, teruslah mengukur kondisi yang memburuk seiring waktu, seperti oksigen dan cuaca.`,
      histTl: `Penyelam Britania menemukan ke-13 orang. Seorang dokter dan tim mendampingi mereka.`
    },
    {
      clock: `6 Juli 2018`,
      title: `Sebuah Kematian`,
      sit: `Dini hari tadi, Saman Kunan, mantan Navy SEAL Thailand, meninggal. Dilaporkan ia kehilangan kesadaran di bawah air dalam perjalanan pulang setelah mengangkut tabung udara jauh ke dalam gua. Kini jelas bahwa penyelam terampil pun bisa kehilangan nyawa di rute ini. Oksigen di ruang itu terus turun. Prakiraan cuaca mengatakan hujan lebat akan datang lagi dalam beberapa hari.`,
      rep: [
        { f: `Dinas Cuaca`, t: `Hujan lebat diperkirakan dalam beberapa hari. Jika datang, air akan naik lagi.` },
        { f: `Tim Medis`, t: `Oksigen di ruang itu turun. Jika mereka tinggal lebih lama, kesehatan anak-anak akan terdampak.` },
        { f: `Instruktur Selam`, t: `Dengan beberapa hari latihan, anak-anak bisa menyelam keluar sendiri.`, why: `Beberapa bagian rute begitu sempit sehingga penyelam harus melepas tabung dari tubuh untuk lewat, dan jarak pandang nyaris nol. Bagi anak tanpa pengalaman menyelam, tetap tenang selagi menyelam berjam-jam di air gelap dan sempit sangatlah sulit.` }
      ],
      inv: `Anda meminta para penyelam menggambarkan rute secara rinci. Lorong sempit terendam tanpa jarak pandang datang satu demi satu. Mereka mengatakan penyelam dewasa yang terampil pun gentar.`,
      adv: {
        c: `Orang seterampil Saman saja meninggal. Kita tak bisa mengirim anak-anak lewat rute itu. Tunggu dulu.`,
        a: `Jika berlatih, anak-anak bisa keluar sendiri. Kita harus bergerak sebelum hujan datang.`,
        d: `Menggabungkan prakiraan hujan dengan tren oksigen, peluang berhasil turun makin lama kita menunggu. Meminta para ahli membawa mereka keluar memiliki nilai harapan tertinggi.`
      },
      flawWhy: `Ares benar bahwa mereka harus bergerak sebelum hujan. Namun ia melewatkan bahaya membiarkan anak-anak menyelam keluar sendiri.`,
      opt: [
        { l: `Tunggu sampai musim hujan berakhir`, d: `Teruskan membawa pasokan dan oksigen, dan tunggu air surut.`,
          ok: `Anak-anak masih bertahan. Namun hujan makin dekat, dan beban penyelam yang mengangkut oksigen terus membesar.`,
          ng: `Hujan lebat menaikkan air. Rute ke ruang itu makin sulit, dan oksigen terus turun.`,
          tl: `Para penyelamat memutuskan menunggu, tetapi hujan menaikkan air dan oksigen terus turun.` },
        { l: `Rencanakan penyelam mengawal tiap anak keluar`, d: `Sebelum hujan datang, tugaskan seorang penyelam mendampingi tiap anak dan membawanya menembus air. Pasang tali pemandu dan tabung di sepanjang rute, dan tempatkan orang di titik penting.`,
          ok: `Keputusan memulai penyelamatan diambil. Para penyelam mulai menempatkan tabung dan orang di titik-titik penting sepanjang rute.`,
          ng: `Rencana ditetapkan. Namun bahkan di antara penyelam, sebagian masih khawatir tidak semua bisa selamat.` },
        { l: `Latih anak-anak agar menyelam keluar sendiri`, d: `Ajarkan dasar menyelam, lalu biarkan anak-anak menyelam keluar sendiri dengan penyelam di depan dan belakang.`,
          ok: `Sebagian anak belajar menyelam. Namun menghadapi lorong sempit, banyak yang membeku ketakutan.`,
          ng: `Saat latihan, seorang anak panik dan nyaris melepas maskernya. Rencana terhenti.`,
          tl: `Setelah latihan singkat, anak-anak mencoba menyelam keluar sendiri dan terancam bahaya di bawah air.` }
      ],
      hist: `Kematian Saman Kunan membawa duka mendalam bagi Thailand dan dunia. Menimbang prakiraan hujan dan oksigen yang menurun, komando penyelamatan memutuskan para penyelam akan membawa anak-anak keluar. Penyelamatan dimulai pada 8 Juli.`,
      lesson: `Pengorbanan yang berharga menunjukkan bahaya sejati sebuah operasi. Bahkan dalam duka, bandingkan dengan tenang bahaya menunggu dengan bahaya bergerak.`,
      histTl: `Saman Kunan gugur dalam tugas. Diputuskan penyelamatan lewat penyelaman.`
    },
    {
      clock: `7 Juli 2018`,
      title: `Dibawa Sambil Tertidur`,
      sit: `Richard Harris, ahli anestesi asal Australia yang juga penyelam gua berpengalaman, telah memeriksa anak-anak jauh di dalam gua. Jika seorang anak panik di air yang gelap dan sempit, penyelam yang mengawalnya pun dalam bahaya. Yang digagas Dr. Harris dan yang lain adalah rencana membius anak-anak, memasangkan masker yang menutupi seluruh wajah, dan meminta penyelam membawa mereka keluar. Ini belum pernah dilakukan sebelumnya.`,
      rep: [
        { f: `Tim Medis`, t: `Jika tertidur, tak akan ada kepanikan. Namun napas mereka bisa melemah di bawah air, dan obat perlu ditambah di tengah jalan.` },
        { f: `Navy SEAL`, t: `Anggota tim Thailand siaga di titik-titik sepanjang rute untuk menerima anak-anak dari para penyelam.` },
        { f: `Suara di Luar Gua`, t: `Anak-anak tenang. Tanpa bius pun mereka tak akan panik jika ada yang mendampingi.`, why: `Tenang di ruang itu adalah satu hal. Dibawa berjam-jam melewati air sempit tanpa jarak pandang adalah hal lain. Melepas masker di bawah air bisa berakibat fatal.` }
      ],
      inv: `Anda bertanya kepada para penyelam. Di bagian sempit, mereka harus mendorong tabung di depan untuk bisa lewat. Jika seorang anak panik di sana, bahkan penyelam pengawal tak bisa menahannya.`,
      adv: {
        c: `Belum pernah dilakukan, tetapi inilah satu-satunya cara menghilangkan bahaya panik. Bawa beberapa orang tiap hari dan jangan terlalu memaksa.`,
        a: `Hujan hampir tiba. Keluarkan semua orang dalam satu hari.`,
        d: `Bius membawa bahaya napas berhenti. Metode tanpa obat seharusnya berpeluang komplikasi lebih kecil.`
      },
      flawWhy: `Laplace hanya menghitung peluang komplikasi dari bius. Ia tidak memasukkan bahaya anak panik di air tanpa jarak pandang.`,
      opt: [
        { l: `Keluarkan tanpa bius, dikawal penyelam`, d: `Biarkan anak-anak tetap sadar, dan suruh penyelam menuntun mereka dengan tangan melewati air.`,
          ok: `Anak pertama berhasil keluar. Namun ia panik dan meronta di bagian sempit, dan penyelam pun nyaris celaka.`,
          ng: `Seorang anak panik di lorong sempit. Penyelam pengawal bersusah payah menahannya dan nyaris tak bisa kembali.`,
          tl: `Anak-anak dibawa keluar tanpa bius, dan satu panik di lorong sempit.` },
        { l: `Bius mereka, penyelam membawa beberapa per hari`, d: `Tidurkan anak-anak, pasangi masker seluruh wajah, dan suruh penyelam terampil membawa mereka. Tempatkan orang di titik penting sepanjang rute, dan keluarkan beberapa orang tiap hari tanpa terlalu memaksa.`,
          ok: `Empat keluar pada 8 Juli, empat pada 9 Juli, dan empat anak terakhir beserta pelatih pada 10 Juli. Ke-13 orang diselamatkan, dan akhirnya para penyelam serta dokter pun keluar dari gua.`,
          ng: `Kadang membawa anak-anak makan waktu lebih lama dari rencana. Meski begitu, satu per satu, mereka dibawa keluar.` },
        { l: `Bawa semua keluar dalam satu hari`, d: `Sebelum hujan datang, kerahkan semua penyelam dan keluarkan ke-13 orang sekaligus.`,
          ok: `Semua keluar dalam sehari. Namun penyelam kehabisan tenaga, dan banyak kejadian nyaris celaka.`,
          ng: `Seorang penyelam yang menyelam tanpa henti jatuh sakit di tengah jalan dan terjebak bersama anak yang dibawanya.`,
          tl: `Penyelamat mencoba mengeluarkan semua dalam sehari, dan penyelam kelelahan menaikkan risiko kecelakaan.` }
      ],
      hist: `Atas usul Dr. Harris, anak-anak dibius dan dibawa keluar oleh penyelam. Penyelamatan dibagi dalam tiga hari: empat anak pada 8 Juli, empat pada 9 Juli, dan empat anak terakhir beserta pelatih pada 10 Juli. Dokter angkatan laut dan anggota tim yang mendampingi anak-anak juga keluar dengan selamat pada akhirnya.`,
      lesson: `Rencana tanpa preseden pun harus ditimbang melawan bahaya rencana lain. Cara yang menghilangkan bahaya terbesar bisa jadi yang paling aman.`,
      histTl: `Dibawa keluar dalam bius. Ke-13 orang diselamatkan dalam tiga hari.`
    }
  ]
};
