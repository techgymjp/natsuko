window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.shackleton = {
  title: "Endurance",
  sub: "Bawa Pulang Ke-28 Orang Hidup-Hidup",
  year: "1915–1916",
  place: "Laut Weddell, Antarktika",
  role: "Pemimpin Ekspedisi",
  roleNote: "Di posisi Ernest Shackleton",
  meters: ["Semangat tim", "Makanan dan perbekalan", "Kekuatan fisik"],
  intro: [
    "Pada Agustus 1914, Ekspedisi Trans-Antarktika Kekaisaran yang dipimpin Ernest Shackleton berangkat dari Inggris.",
    "Tujuannya: penyeberangan pertama benua Antarktika.",
    "Namun sebelum mencapai daratan, kapal ekspedisi Endurance terjebak dalam es padat di Laut Weddell.",
    "Anda pemimpin 28 orang. Tidak ada kontak dengan dunia luar. Tidak ada yang akan datang menolong."
  ],
  endings: [
    { title: "Semua Pulang", text: "Ke-28 orang pulang. Tak satu pun hilang. Tujuan tidak tercapai, tetapi Anda telah menunaikan tugas sebagai pemimpin mereka." },
    { title: "Pulang, Tetapi Ada Harganya", text: "Banyak orang pulang dengan selamat. Namun Anda meninggalkan kehilangan yang tak akan pernah tergantikan di tanah beku itu." },
    { title: "Kesunyian Putih", text: "Saat kapal penyelamat akhirnya tiba, hampir tak ada yang tersisa di pulau." }
  ],
  epilogue: "Dalam sejarah, seluruh 28 orang rombongan Endurance pulang hidup-hidup. Tak satu pun hilang. Penyeberangan benua tidak pernah terjadi, tetapi Shackleton tetap dikenang sebagai teladan kepemimpinan dalam kondisi ekstrem. Namun di sisi lain benua, tiga anggota rombongan Laut Ross, yang menempatkan depot perbekalan, kehilangan nyawa.",
  turns: [
    {
      clock: "27 Oktober 1915",
      title: "Tinggalkan Kapal?",
      sit: "Endurance sudah sembilan bulan terjebak dalam es padat Laut Weddell. Tekanan es meremukkan lambung kapal, dan air akhirnya mulai masuk. Ada 28 orang. Daratan terdekat berjarak ratusan kilometer. Tidak ada cara menghubungi dunia luar.",
      rep: [
        { f: "Kapten Frank Worsley", t: "Lunas kapal terpuntir, dan air terus mengalir masuk di buritan. Pompa tidak sanggup mengimbangi." },
        { f: "Seorang awak", t: "Kalau sekat-sekatnya kita perkuat, kapal masih bisa bertahan sedikit lebih lama.", why: "Kapal sedang diremukkan oleh tekanan es. Sekitar sebulan kemudian, pada 21 November, Endurance tenggelam sepenuhnya." },
        { f: "Ahli meteorologi", t: "Musim semi sudah datang dan es mulai pecah. Namun pecahan es itu menekan kapal makin keras." }
      ],
      inv: "Anda memeriksa kapal bersama Kapten Worsley. Lambung terpuntir oleh es. Perkuatan sebanyak apa pun tidak akan sanggup mengimbangi.",
      adv: {
        c: "Kapal ini tidak akan bertahan. Kita harus pergi selagi masih bisa mengeluarkan perbekalan dan sekoci.",
        a: "Duduk-duduk di atas es tidak akan mendatangkan pertolongan. Mari mulai berjalan menuju daratan sekarang juga.",
        d: "Kapal punya kehangatan dan gudang makanan. Waktu bertahan hidup paling lama ada di atas kapal."
      },
      flawWhy: "Laplace menghitung waktu bertahan dengan anggapan kapal tetap seperti adanya. Waktu sampai kapal tenggelam tidak ada dalam modelnya.",
      opt: [
        { l: "Tinggalkan kapal, pindah ke atas es", d: "Keluarkan tiga sekoci penyelamat, makanan, dan tenda, lalu dirikan perkemahan di atas es.", ok: "Para awak memindahkan perbekalan dengan cepat dan efisien. Shackleton konon berkata, “Kapal dan perbekalan sudah hilang, jadi sekarang kita pulang.”", ng: "Perbekalan berhasil dikeluarkan tepat waktu. Namun para awak murung setelah kehilangan kapal yang menjadi rumah mereka." },
        { l: "Tetap di kapal, terus perkuat dan pompa", d: "Kapal masih mengapung. Bertahanlah selama mungkin.", ok: "Kapal bertahan beberapa lama, tetapi beberapa hari kemudian tak ada pilihan selain lari. Hanya sedikit perbekalan yang terselamatkan.", ng: "Pada malam hari lambung remuk sekaligus, dan para awak lari ke atas es, meninggalkan sebagian besar perbekalan.", tl: "Terlalu lama bertahan di kapal dan lolos setelah kehilangan sebagian besar perbekalan" },
        { l: "Langsung seberangi es menuju daratan", d: "Naikkan sekoci ke atas kereta luncur dan mulai berjalan menuju daratan terdekat.", ok: "Perjalanan dimulai, tetapi punggungan es yang bertumpuk menghalangi jalan. Dalam tiga hari mereka hanya menempuh beberapa kilometer.", ng: "Menyeret sekoci yang berat menguras tenaga para awak dalam hitungan hari. Kekuatan mereka terkuras parah.", tl: "Memaksakan perjalanan menyeberangi es ke daratan dan menguras tenaga awak" }
      ],
      hist: "Shackleton meninggalkan kapal pada 27 Oktober dan mendirikan perkemahan di atas es. Endurance tenggelam pada 21 November. Ia juga mencoba berjalan menuju daratan, tetapi menyerah ketika punggungan es menghalangi jalan.",
      lesson: "Periksa apakah alasan Anda untuk berpikir “kita masih aman” hanya bertumpu pada anggapan bahwa keadaan akan tetap seperti sekarang.",
      histTl: "Meninggalkan kapal dan berkemah di atas es"
    },
    {
      clock: "30 Oktober 1915",
      title: "Apa yang Dibawa",
      sit: "Untuk bergerak membawa sekoci di atas kereta luncur, muatan harus dipangkas seminimal mungkin. Makanan, tenda, peralatan masak, sekoci. Barang pribadi para awak juga menambah berat.",
      rep: [
        { f: "Wakil pemimpin Frank Wild", t: "Barang pribadi para awak jumlahnya mencapai beberapa ratus kilogram." },
        { f: "Dokter Macklin", t: "Jika hanyutan ini berlarut, semangat yang patah akan lebih berbahaya daripada cedera apa pun." },
        { f: "Seorang awak", t: "Barang mewah tidak akan menyelamatkan nyawa siapa pun. Kita buang semuanya.", why: "Dalam kondisi ekstrem, semangat berkaitan langsung dengan kelangsungan hidup. Shackleton meminta banjo disimpan sebagai “obat mental yang penting”." }
      ],
      inv: "Anda membahasnya dengan dokter. Ia berkata bahwa bila kejenuhan dan keputusasaan berlarut, susah tidur dan pertengkaran mudah menyebar.",
      adv: {
        c: "Pangkas beratnya, tetapi jangan pangkas apa yang menyatukan para awak.",
        a: "Beri satu pengecualian saja dan disiplin akan runtuh. Aturan yang sama untuk semua.",
        d: "Berat optimal untuk barang yang tidak membantu kelangsungan hidup adalah nol."
      },
      flawWhy: "Laplace mendefinisikan “hal yang membantu bertahan hidup” hanya sebagai kebutuhan fisik. Ia mengabaikan semangat, sumber daya yang tak terlihat.",
      opt: [
        { l: "Batasi 2 pon, kecuali demi semangat", d: "Pemimpin membuang koin emasnya sendiri lebih dulu. Namun banjo Hussey ikut dibawa sebagai “obat mental”.", ok: "Shackleton yang pertama melemparkan koin emasnya ke salju. Para awak mengikuti teladannya. Pada malam hari, denting banjo bergema di perkemahan.", ng: "Sebagian menggerutu, tetapi melihat pemimpin membuang barangnya sendiri, sebagian besar awak ikut." },
        { l: "Serahkan pada masing-masing orang", d: "Percayai para awak sebagai orang dewasa.", ok: "Barang pribadi lebih banyak, tetapi keluhan sedikit. Muatannya berat.", ng: "Rasa tidak adil tumbuh antara yang banyak barang dan yang sedikit, dan pertengkaran pun pecah.", tl: "Menyerahkan kemasan pada tiap orang, lalu menanggung muatan berat dan rasa iri" },
        { l: "Minimum untuk semua, tanpa barang mewah", d: "Tanpa pengecualian. Tegas soal keadilan dan muatan yang ringan.", ok: "Muatan jadi ringan. Namun malam-malam panjang di perkemahan menjadi sunyi, dan para awak makin jarang berbicara.", ng: "Tanpa hiburan apa pun, para awak makin mudah tersinggung dan makin sering bertengkar.", tl: "Melarang semua barang mewah. Semangat merosot selama hanyutan panjang" }
      ],
      hist: "Shackleton membatasi barang pribadi sekitar 2 pon (sekitar 900 g), lalu membuang koin emasnya sendiri dan halaman-halaman Alkitab sebagai teladan. Namun ia meminta banjo milik ahli meteorologi Leonard Hussey dibawa sebagai “obat mental yang penting”.",
      lesson: "Saat memutuskan, catat sumber daya tak terlihat seperti semangat dan kepercayaan dalam buku yang sama dengan yang terlihat.",
      histTl: "Membatasi barang pribadi sekitar 2 pon. Banjo menjadi pengecualian"
    },
    {
      clock: "9 April 1916",
      title: "Es Pecah",
      sit: "Hanyutan sudah berlangsung lima bulan. Es di bawah perkemahan mulai terbelah. Saatnya turun ke laut dengan tiga sekoci: James Caird, Dudley Docker, dan Stancomb Wills. Anda harus memutuskan pulau mana yang dituju.",
      rep: [
        { f: "Kapten Frank Worsley", t: "Melihat arus dan angin, Pulau Elephant di utara paling mudah dicapai. Namun pulau itu tak berpenghuni, dan kapal penyelamat hampir tak pernah lewat." },
        { f: "Wakil pemimpin Frank Wild", t: "Pulau Deception di barat mungkin punya pondok dan perbekalan untuk pemburu paus. Namun jauh." },
        { f: "Seorang awak", t: "Di atas es, setidaknya kita tidak akan tenggelam. Melaut lebih berbahaya.", why: "Es di bawah kaki terus pecah menjadi potongan makin kecil. Tetap di atasnya berarti cepat atau lambat terlempar ke laut." }
      ],
      inv: "Anda dan Worsley mengukur arus sekali lagi. Arus ke barat lemah. Mencapai Pulau Deception akan sangat sulit.",
      adv: {
        c: "Kita harus menuju daratan yang pasti bisa dicapai. Soal penyelamatan bisa dipikirkan setelahnya.",
        a: "Sampai di pulau tak berpenghuni tidak akan menyelamatkan kita. Mari bertaruh pada Pulau Deception, yang mungkin punya perbekalan.",
        d: "Jika peluang diselamatkan diperhitungkan, Pulau Deception, yang disinggahi pemburu paus, punya nilai harapan lebih tinggi."
      },
      flawWhy: "Laplace hanya membandingkan peluang diselamatkan jika sekoci sampai. Ia tidak mengalikannya dengan peluang para awak tumbang sebelum tiba.",
      opt: [
        { l: "Menuju Pulau Elephant yang dekat", d: "Pertama, pastikan menginjak daratan. Penyelamatan diatur dari sana.", ok: "Setelah tujuh hari di laut, rombongan mendarat di Pulau Elephant. Itu daratan pertama yang mereka pijak dalam 497 hari.", ng: "Banyak awak terkena radang dingin dalam pelayaran yang membekukan. Meski begitu, semuanya mendarat di Pulau Elephant." },
        { l: "Menuju Pulau Deception yang jauh", d: "Bertaruh pada perbekalan dan peluang diselamatkan.", ok: "Setelah pelayaran yang kejam, mereka mencapai pulau itu. Namun isi pondoknya sedikit.", ng: "Arus mendorong mereka mundur, dan sekoci terombang-ambing di laut ganas berhari-hari. Para awak hampir sampai batas.", tl: "Menuju Pulau Deception tetapi terdorong mundur oleh arus" },
        { l: "Tetap di atas es", d: "Tunggu kesempatan yang lebih baik di atas es daripada melaut.", ok: "Es bertahan beberapa lama, tetapi pada akhirnya tak ada pilihan selain melaut.", ng: "Pada malam hari es terbelah, dan beberapa awak nyaris jatuh ke laut bersama tenda mereka.", tl: "Tetap di atas es dan nyaris tak lolos saat es pecah" }
      ],
      hist: "Rombongan naik ke sekoci pada 9 April. Setelah tujuh hari di laut, mereka mendarat di Pulau Elephant pada 15 April. Itu pertama kalinya mereka berdiri di daratan dalam 497 hari.",
      lesson: "Jangan hanya membandingkan peluang hasil terbaik. Kalikan juga dengan peluang gagal sebelum sampai ke sana.",
      histTl: "Mendarat di Pulau Elephant. Daratan pertama dalam 497 hari"
    },
    {
      clock: "24 April 1916",
      title: "Memilih Enam Orang",
      sit: "Tidak akan ada pertolongan ke Pulau Elephant. Sekitar 1.300 km jauhnya, di Georgia Selatan ada stasiun perburuan paus. Satu-satunya jalan adalah menyeberangi laut terganas di dunia dengan James Caird, sekoci sepanjang sekitar 7 m. Anda bisa membawa lima orang. Nyawa 22 orang yang ditinggalkan juga bergantung pada pilihan Anda.",
      rep: [
        { f: "Wakil pemimpin Frank Wild", t: "Saya yang akan memimpin mereka yang tinggal." },
        { f: "Kapten Frank Worsley", t: "Hanya saya yang bisa bernavigasi dengan bintang." },
        { f: "Seorang awak", t: "McNish si tukang kayu pernah membantah perintah Bos. Dia jangan ikut.", why: "McNish tukang kayu yang terampil, dan ia sangat diperlukan untuk memodifikasi sekoci. Shackleton diduga ingin menjaga orang-orang yang tidak puas di dekatnya, untuk mencegah masalah di antara mereka yang tinggal." }
      ],
      inv: "Anda memeriksa mereka yang akan tinggal di pulau. Jika para penggerutu berkumpul, tampaknya Wild akan sulit menjaga ketertiban.",
      adv: {
        c: "Jika Anda tinggal, 22 orang di pulau akan merasa tenang. Serahkan pelayaran kepada Worsley, ahlinya.",
        a: "Pelayaran ini kejam. Bawa hanya orang kuat yang patuh pada perintah.",
        d: "Kombinasi yang memaksimalkan peluang sukses pelayaran dan kestabilan mereka yang tinggal adalah membawa orang-orang yang tidak puas."
      },
      flawWhy: "Minerva berfokus pada ketenangan 22 orang di pulau. Namun ia meremehkan risiko pemimpin tidak ikut dalam pelayaran paling berbahaya, yang menuntut tekad paling kuat.",
      opt: [
        { l: "Bawa yang terampil dan para penggerutu", d: "Worsley sang navigator, Tom Crean yang setia, McNish si tukang kayu, Vincent, dan McCarthy. Jaga yang tidak puas di dekat Anda.", ok: "McNish menutup geladak sekoci dan memodifikasinya agar tahan ombak besar. Di pulau, 22 orang tetap tertib di bawah Wild.", ng: "Pelayaran itu kejam tak terkatakan. Meski begitu, mereka yang tadinya menggerutu bekerja sekeras siapa pun." },
        { l: "Pilih hanya orang kuat dan penurut", d: "Pada pelayaran berbahaya, mudah diatur adalah yang terpenting.", ok: "Pelayaran dimulai dengan baik. Namun mereka yang tidak puas di pulau merusak suasana kelompok.", ng: "Sekoci tidak dimodifikasi dengan baik, dan mereka terus melawan air yang masuk. Di pulau, pertengkaran pecah.", tl: "Berlayar hanya dengan orang penurut. Perselisihan menyebar di antara yang tinggal" },
        { l: "Tinggal di pulau, serahkan pelayaran", d: "Kehadiran pemimpin akan menjadi penopang terbesar bagi 22 orang itu.", ok: "Worsley mengemudikan sekoci dengan cemerlang. Namun mengatur penyelamatan membutuhkan daya bujuk sang pemimpin.", ng: "Rombongan sekoci ragu pada tiap keputusan sulit dan memilih tempat mendarat yang salah.", tl: "Pemimpin tinggal di pulau dan mempercayakan pelayaran kepada anak buahnya" }
      ],
      hist: "Shackleton ikut dalam pelayaran itu. Bersamanya Worsley, Crean, McNish, Vincent, dan McCarthy. Membawa McNish dan Vincent, yang sempat menunjukkan ketidakpuasan, diduga sebagian bertujuan mencegah perselisihan di pulau. Di pulau, Wild menjaga 22 orang tetap bersatu.",
      lesson: "Saat memilih orang, lihat lebih dari kemampuan. Pikirkan apa yang terjadi pada kelompok yang ditinggalkan jika Anda mengambil orang itu.",
      histTl: "James Caird berlayar. Enam orang memulai pelayaran sekitar 1.300 km"
    },
    {
      clock: "10 Mei 1916",
      title: "Sisi Pulau yang Salah",
      sit: "Setelah pelayaran 16 hari, mereka mencapai Georgia Selatan. Namun mereka mendarat di Teluk King Haakon di pantai selatan, berseberangan dengan pantai utara tempat stasiun perburuan paus berada. Sekoci sudah rusak, dan dua orang terlalu lemah untuk bergerak. Di antara mereka dan stasiun Stromness menjulang gletser dan pegunungan yang belum pernah diseberangi siapa pun.",
      rep: [
        { f: "Kapten Frank Worsley", t: "Mengitari pulau lewat laut sekitar 240 km. Sekoci ini sudah tidak sanggup." },
        { f: "Peta", t: "Bagian dalam pulau hampir kosong di peta." },
        { f: "Seorang awak", t: "Pemburu paus pasti juga masuk ke teluk ini. Kalau menunggu, mereka akan menemukan kita.", why: "Pantai selatan berada di luar rute pemburu paus. Musim dingin segera tiba, dan hampir tak ada peluang ditemukan hanya dengan menunggu." }
      ],
      inv: "Anda memeriksa sekitar teluk. Tidak ada tanda manusia, dan tak ada jejak pemburu paus pernah singgah di sini.",
      adv: {
        c: "Menantang pegunungan tak dikenal dalam keadaan kelelahan itu nekat. Mari pulihkan tenaga dan tunggu pertolongan.",
        a: "Yang masih bisa bergerak harus menyeberangi pegunungan. Tidak ada jalan lain.",
        d: "Peluang menyeberangi pegunungan tak dikenal tidak bisa diperkirakan. Rute laut yang sudah dikenal adalah risiko yang bisa dihitung."
      },
      flawWhy: "Laplace mengira “risiko yang bisa dihitung” sama dengan “risiko kecil”. Melayarkan sekoci rusak 240 km mengitari pulau di laut ganas memang bisa dihitung, tetapi sangat berbahaya.",
      opt: [
        { l: "Seberangi pegunungan bertiga", d: "Anda, Worsley, dan Crean berangkat dengan perlengkapan seadanya. Yang lemah tinggal di teluk.", ok: "Setelah berjalan 36 jam, mereka mendengar peluit uap stasiun perburuan paus Stromness. Ketiganya mencapai stasiun.", ng: "Di tengah jalan, agar turun sebelum gelap, ketiganya duduk di atas gulungan tali dan meluncur menuruni lereng. Babak belur, mereka mencapai stasiun." },
        { l: "Berlayar mengitari pulau", d: "Tambal sekoci yang rusak dan menuju stasiun paus lewat laut.", ok: "Secara ajaib cuaca bertahan, dan mereka mencapai stasiun paus dalam beberapa hari.", ng: "Badai menerjang begitu mereka sampai di laut lepas, dan mereka terpaksa kembali ke teluk.", tl: "Mencoba melayarkan sekoci rusak mengitari pulau dan dihadang badai" },
        { l: "Tunggu pertolongan di teluk", d: "Beristirahat dan pulihkan diri sambil menunggu kapal lewat.", ok: "Beberapa minggu kemudian, sebuah kapal yang kebetulan lewat menemukan mereka. Namun 22 orang di Pulau Elephant harus menunggu sepanjang musim dingin.", ng: "Tak ada kapal datang. Musim dingin mendekat, dan makanan habis.", tl: "Terus menunggu pertolongan di teluk. Musim dingin mendekat" }
      ],
      hist: "Pada 19 Mei, Shackleton, Worsley, dan Crean berangkat menyeberangi pegunungan. Mereka berjalan 36 jam dan mencapai stasiun paus Stromness pada 20 Mei. Es padat menghalangi penyelamatan 22 orang di Pulau Elephant, dan baru percobaan keempat yang berhasil. Pada 30 Agustus 1916, kapal Yelcho milik Angkatan Laut Cile membawa mereka semua keluar.",
      lesson: "Diam di tempat juga sebuah pilihan. Ukur peluang menunggu dan peluang bergerak dengan tolok ukur yang sama.",
      histTl: "Yelcho menyelamatkan 22 orang di Pulau Elephant. Semua pulang hidup-hidup"
    }
  ]
};
