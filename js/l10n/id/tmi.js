window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tmi = {
  title: `Kecelakaan Three Mile Island`,
  sub: `Katup yang Seharusnya Tertutup`,
  year: `Maret 1979`,
  place: `PLTN Three Mile Island, Unit 2, Pennsylvania, Amerika Serikat`,
  role: `Supervisor Sif Unit 2`,
  roleNote: `Dalam posisi para operator yang sedang bertugas. Kemudian, dalam posisi Gubernur Thornburgh dan Komisi Regulasi Nuklir (NRC)`,
  meters: [`Keselamatan Teras`, `Keselamatan Publik`, `Kepercayaan pada Informasi`],
  intro: [
    `28 Maret 1979, pukul 04.00 dini hari. Sebuah pulau di Sungai Susquehanna, dekat Harrisburg, ibu kota Pennsylvania.`,
    `Unit 2 di PLTN Three Mile Island adalah reaktor air bertekanan. Unit ini baru mulai beroperasi komersial sekitar tiga bulan lalu.`,
    `Di ruang kendali, para operator sif malam sedang memantau alat ukur.`,
    `Anda adalah supervisor sif Unit 2. Malam yang tenang ini akan segera pecah.`
  ],
  endings: [
    { title: `Bencana Terburuk Tercegah`, text: `Teras reaktor rusak, tetapi gedung pengungkung bertahan. Bahkan di tengah kekacauan, keputusan demi keputusan, Anda melindungi warga di sekitar pembangkit.` },
    { title: `Kepercayaan yang Goyah`, text: `Lepasan besar berhasil dicegah. Namun teras rusak parah, dan ketakutan serta ketidakpercayaan publik bertahan selama bertahun-tahun.` },
    { title: `Lepas Kendali`, text: `Keputusan demi keputusan, Anda menempatkan teras dan warga di sekitarnya dalam bahaya yang lebih besar.` }
  ],
  epilogue: `Dalam sejarah, sekitar separuh teras Unit 2 meleleh, tetapi gedung pengungkung tidak jebol, dan bahan radioaktif yang lolos terbatas. Penyelidikan resmi, termasuk Komisi Presiden (Komisi Kemeny), menyimpulkan bahwa dosis rata-rata bagi warga di dekat pembangkit sangat kecil dan bahwa dampak kesehatan yang diperkirakan sangat sedikit, bahkan mungkin tidak ada. Studi epidemiologi selanjutnya tidak menemukan peningkatan kanker yang jelas akibat kecelakaan ini, meskipun beberapa studi berpendapat lain. Komisi menyebut tekanan mental berat yang dirasakan warga sebagai dampak kesehatan terbesar. Kecelakaan ini mendorong perubahan besar dalam pelatihan operator, desain ruang kendali, dan perencanaan darurat. Unit 2 tidak pernah beroperasi lagi.`,
  turns: [
    {
      clock: `28 Maret, sekitar pukul 04.00`,
      title: `Pompa Air Umpan Berhenti`,
      sit: `Pompa air umpan utama di gedung turbin berhenti. Tanpa air yang mengalir ke generator uap, turbin trip. Tekanan pendingin primer naik, dan katup pelepas yang dioperasikan pilot (PORV) pada pressurizer terbuka secara otomatis. Sesaat kemudian, reaktor mati secara otomatis. Begitu tekanan turun, katup pelepas seharusnya menutup sendiri. Lampu indikator di panel kendali menunjukkan “tertutup”.`,
      rep: [
        { f: `Sistem Air Umpan Darurat`, t: `Pompa air umpan darurat sudah menyala. Tetapi tidak ada air yang sampai ke generator uap.` },
        { f: `Termometer Saluran Keluar Katup Pelepas`, t: `Pipa di hilir katup pelepas masih panas. Tetapi katup ini memang sudah sedikit bocor sejak lama.` },
        { f: `Lampu Indikator Panel Kendali`, t: `Katup pelepas: tertutup.`, why: `Lampu ini hanya menunjukkan bahwa “perintah” untuk menutup katup telah dikirim. Lampu ini tidak mengukur posisi katup itu sendiri. Kenyataannya, katup itu macet dalam keadaan terbuka, dan pendingin primer terus mengalir keluar.` }
      ],
      inv: `Anda memeriksa suhu di hilir katup pelepas dan tekanan di tangki yang menampung buangannya. Suhunya tetap tinggi dan tidak turun. Tekanan tangki juga naik. Katup itu mungkin belum menutup.`,
      adv: {
        c: `Saya terganggu karena pipa setelah katup yang tertutup masih panas. Menutup katup blok hampir tidak ada ruginya.`,
        a: `Memulihkan air umpan yang hilang adalah yang utama. Mari kita pulihkan air umpan darurat.`,
        d: `Lampu menunjukkan “tertutup”. Suhu di hilir bisa dijelaskan oleh kebocoran lama. Memercayai indikator adalah pilihan rasional.`
      },
      flawWhy: `Laplace memperlakukan lampu indikator seolah-olah menunjukkan posisi katup yang sebenarnya. Ia tidak pernah memeriksa apa yang diukur lampu itu, dan ia mengabaikan suhu yang bertentangan sebagai “kebocoran lama”.`,
      opt: [
        { l: `Percayai indikator dan tangani masalah lain`, d: `Anggap katup pelepas sudah menutup dan beralih ke masalah lain, seperti air umpan darurat.`,
          ok: `Anda menyadari katup air umpan darurat dibiarkan tertutup, lalu membukanya. Air kembali sampai ke generator uap. Tetapi pemeriksaan katup pelepas ditunda.`,
          ng: `Selama Anda memercayai indikator, pendingin primer terus mengalir keluar lewat katup yang terbuka.` },
        { l: `Periksa suhu hilir dan tutup katup blok katup pelepas`, d: `Indikator dan suhu tidak cocok. Untuk amannya, tutup katup blok di hulu katup pelepas.`,
          ok: `Saat Anda menutup katup blok, tekanan berhenti turun. Hilangnya pendingin berhasil dihentikan sejak dini.`,
          ng: `Butuh sedikit waktu untuk menutup katup blok. Meski begitu, kebocoran berhasil dihentikan sejak dini.`,
          tl: `Katup pelepas yang macet terbuka terdeteksi sejak dini dan katup blok ditutup. Hilangnya pendingin berhenti.` },
        { l: `Reaktor sudah mati. Terus pantau`, d: `Reaktor mati secara otomatis. Jangan terburu-buru. Terus awasi alat ukur.`,
          ok: `Alat ukur tampak tenang. Tetapi pendingin terus hilang selama itu.`,
          ng: `Selama pemeriksaan ditunda, pendingin primer terus mengalir keluar.`,
          tl: `Pemeriksaan ditunda, dan pendingin terus mengalir keluar.` }
      ],
      hist: `Para operator memercayai lampu indikator dan yakin katup pelepas sudah menutup. Mereka menyadari pipa di hilir panas, tetapi menganggapnya akibat kebocoran lama. Sekitar delapan menit kemudian, mereka menyadari katup air umpan darurat dibiarkan tertutup, lalu membukanya. Katup pelepas tetap terbuka, dan pendingin primer terus mengalir keluar.`,
      lesson: `Ketahuilah apa yang sebenarnya ditunjukkan oleh indikator. “Perintah menutup telah dikirim” tidak sama dengan “sudah tertutup”.`,
      histTl: `Memercayai lampu indikator dan tidak menyadari katup pelepas yang macet terbuka`
    },
    {
      clock: `Tak lama setelah pukul 04.00`,
      title: `Ketinggian Air Pressurizer`,
      sit: `Karena tekanan pendingin primer turun, injeksi tekanan tinggi dari sistem pendinginan teras darurat mulai bekerja secara otomatis. Tetapi alat ukur ketinggian air pressurizer terus naik dan hampir penuh. Para operator dilatih dengan ketat agar pressurizer tidak terisi penuh oleh air, yang disebut “going solid”. Jika itu terjadi, kendali tekanan hilang dan pipa bisa rusak.`,
      rep: [
        { f: `Alat Ukur Tekanan Sistem Primer`, t: `Tekanan terus turun. Jika airnya bertambah, tekanan seharusnya tidak turun.` },
        { f: `Termometer Sistem Primer`, t: `Pendingin primer mendekati titik didih untuk tekanannya.` },
        { f: `Alat Ukur Ketinggian Air Pressurizer`, t: `Ketinggian air terus naik. Air di sistem primer cukup banyak. Jika injeksi tidak dikurangi, pressurizer akan penuh.`, why: `Ketinggian air naik karena pendingin mendidih di dekat teras, dan gelembung uap mendorong air naik ke pressurizer. Air masih terus hilang lewat katup pelepas yang terbuka. Alat ukur ketinggian air tidak menunjukkan berapa banyak air yang sebenarnya ada di teras.` }
      ],
      inv: `Anda membandingkan tekanan dan suhu. Pendingin primer mendekati titik didih untuk tekanannya. Pendidihan mungkin terjadi di dekat teras. Ketinggian air yang naik belum tentu berarti airnya bertambah.`,
      adv: {
        c: `Alat ukur ketinggian air dan alat ukur tekanan tidak cocok. Jika keduanya bertentangan, kita sebaiknya condong ke menjaga teras tetap dingin.`,
        a: `Jika pressurizer penuh, kita kehilangan kendali. Kurangi injeksi, persis seperti yang kita latih.`,
        d: `Mengambil nilai tengah dari kedua alat ukur meminimalkan kesalahan. Kurangi injeksi hingga separuh.`
      },
      flawWhy: `Ares hanya melihat bahaya yang ia dilatih untuk takuti. Tanpa memeriksa, ia mengabaikan kontradiksi bahwa alat ukur ketinggian air dan alat ukur tekanan bergerak ke arah berlawanan.`,
      opt: [
        { l: `Kurangi injeksi tekanan tinggi agar pressurizer tidak penuh`, d: `Sesuai pelatihan, jadikan pencegahan pressurizer terisi penuh sebagai prioritas utama.`,
          ok: `Ketinggian air pressurizer naik lebih lambat. Tetapi air di teras terus berkurang perlahan.`,
          ng: `Dengan injeksi dikurangi, air yang sampai ke teras tidak cukup.` },
        { l: `Pertahankan injeksi tekanan tinggi penuh`, d: `Percayai tekanan dan suhu, bukan alat ukur ketinggian air. Terima risiko pressurizer penuh, dan terus alirkan air ke teras.`,
          ok: `Pressurizer hampir penuh, tetapi teras tetap terendam air.`,
          ng: `Pressurizer terisi penuh, dan kendali tekanan makin sulit. Meski begitu, teras tetap terdinginkan.`,
          tl: `Injeksi tekanan tinggi dipertahankan penuh, dan teras tetap terdinginkan.` },
        { l: `Kurangi injeksi separuh dan pantau`, d: `Jangan abaikan salah satu alat ukur. Ambil jalan tengah.`,
          ok: `Air di teras berkurang lebih lambat. Tetapi kebocorannya sendiri tidak berhenti.`,
          ng: `Air di teras terus berkurang perlahan.`,
          tl: `Injeksi tekanan tinggi dikurangi separuh. Air di teras berkurang perlahan.` }
      ],
      hist: `Para operator memercayai alat ukur ketinggian air pressurizer dan mengurangi injeksi tekanan tinggi secara drastis agar pressurizer tidak penuh. Di teras, pendingin terus berkurang. Komisi Presiden (Komisi Kemeny) kemudian menyebut keputusan ini sebagai salah satu alasan utama kecelakaan menjadi begitu parah. Namun komisi juga menunjuk masalah bukan hanya pada operator, tetapi juga pada pelatihan, prosedur, dan desain instrumen mereka.`,
      lesson: `Jika dua alat ukur saling bertentangan, carilah penjelasan yang membuat keduanya benar sebelum Anda membuang salah satunya.`,
      histTl: `Memercayai alat ukur ketinggian air pressurizer dan mengurangi injeksi tekanan tinggi`
    },
    {
      clock: `Sekitar pukul 06.00`,
      title: `Banjir Alarm`,
      sit: `Sejak kecelakaan dimulai, lebih dari seratus alarm berbunyi di ruang kendali, dan lampu indikator terus berkedip. Printer yang mencatat alarm sudah sangat tertinggal. Antara pukul 05.00 dan 06.00, pompa pendingin reaktor mulai bergetar hebat, dan para operator mematikannya. Tidak ada yang yakin apa yang terjadi di dalam reaktor. Tak lama setelah pukul 06.00, supervisor untuk sif berikutnya tiba di ruang kendali.`,
      rep: [
        { f: `Printer Alarm`, t: `Printer tidak bisa mengejar. Catatan yang keluar sekarang berasal dari cukup lama yang lalu.` },
        { f: `Gedung Pengungkung`, t: `Tekanan dan suhu di dalam gedung pengungkung sedikit naik.` },
        { f: `Operator Sif`, t: `Sebagian besar alarm ini adalah kesalahan instrumen. Jika kita menuntaskannya satu per satu sesuai prosedur, keadaan akan tenang.`, why: `Alarm-alarm itu bukan kesalahan. Alarm itu menunjukkan bahwa pendingin masih terus hilang. Sibuk mengejar lebih dari seratus alarm satu per satu, kru kehilangan gambaran keseluruhan.` }
      ],
      inv: `Anda membandingkan suhu di hilir katup pelepas dengan suhu di pipa katup pengaman di dekatnya. Hanya pipa katup pelepas yang jelas panas. Katup itu terbuka.`,
      adv: {
        c: `Kita harus menangani setiap alarm dengan cermat, satu per satu. Terburu-buru menggerakkan katup bisa menimbulkan masalah baru.`,
        a: `Nyalakan kembali pompa dan paksa air masuk ke teras.`,
        d: `Suhu di hilir katup pelepas sudah tinggi sejak awal kecelakaan. Satu fakta itu menjelaskan banyak masalah lainnya.`
      },
      flawWhy: `Minerva mengira kehati-hatian sama dengan menjalankan prosedur selangkah demi selangkah. Menghadapi lebih dari seratus alarm, mundur sejenak untuk meninjau semuanya dari awal adalah pilihan yang benar-benar hati-hati.`,
      opt: [
        { l: `Minta mata segar meninjau semuanya, dan tutup katup blok katup pelepas`, d: `Minta staf yang baru tiba melihat semua alat ukur, bukan alarm. Curigai katup pelepas dan tutup katup bloknya.`,
          ok: `Pukul 06.22, katup blok ditutup. Hilangnya pendingin akhirnya berhenti. Tetapi teras sudah rusak parah.`,
          ng: `Menutup katup blok menghentikan kebocoran. Tetapi suhu teras lambat turun.` },
        { l: `Tangani alarm satu per satu sesuai prosedur`, d: `Periksa setiap alarm yang berbunyi secara berurutan, dari atas.`,
          ok: `Beberapa alarm berhasil dituntaskan. Tetapi katup pelepas tetap terbuka.`,
          ng: `Selama kru sibuk dengan alarm, air di teras makin berkurang.`,
          tl: `Sibuk dengan alarm, kru membiarkan waktu berlalu tanpa menyadari katup pelepas yang macet terbuka.` },
        { l: `Nyalakan kembali pompa pendingin reaktor`, d: `Jalankan pompa yang Anda matikan dan alirkan air melalui teras.`,
          ok: `Pompa mengalirkan air untuk sementara. Tetapi penyebab kebocoran masih ada.`,
          ng: `Pompa bergetar hebat, dan Anda harus segera mematikannya lagi.`,
          tl: `Pompa pendingin reaktor dinyalakan kembali tanpa penyebab yang diketahui. Getaran hebat terus berlanjut.` }
      ],
      hist: `Pukul 06.22, katup blok katup pelepas ditutup. Konon para supervisor yang tiba untuk sif berikutnya menyadari bahwa katup pelepas mungkin macet terbuka. Sekitar dua jam dua puluh menit telah berlalu sejak kecelakaan dimulai. Penyelidikan kemudian menemukan bahwa sekitar separuh teras telah meleleh.`,
      lesson: `Jika alarm terlalu banyak, setiap alarm menjadi kebisingan, bukan informasi. Pastikan Anda menghadirkan mata yang akan meninjau semuanya dari awal.`,
      histTl: `Sif berikutnya menemukan katup pelepas yang macet terbuka dan menutup katup blok`
    },
    {
      clock: `30 Maret (Jumat), pagi`,
      title: `Ibu Hamil dan Anak-Anak`,
      sit: `Ini hari ketiga kecelakaan. Reaktor masih didinginkan, tetapi belum stabil. Pagi ini, untuk menurunkan tekanan, gas radioaktif dari sebuah tangki dibuang ke luar. Sebuah helikopter mengukur tingkat radiasi tinggi tepat di atas cerobong pembuangan. Saat angka itu menyebar, desakan untuk mengevakuasi warga mulai menguat. Mulai sekarang, Anda memutuskan dalam posisi Gubernur Thornburgh.`,
      rep: [
        { f: `Petugas Radiasi Negara Bagian`, t: `Tingkat yang diukur di luar pembangkit jauh lebih rendah daripada angka tepat di atas cerobong.` },
        { f: `Pakar NRC`, t: `Ibu hamil dan anak kecil lebih peka terhadap radiasi. Sebagai langkah pencegahan, sebaiknya mereka menjauh dari daerah ini.` },
        { f: `Pejabat Kantor Pusat NRC`, t: `Berdasarkan pengukuran, warga dalam radius 10 mil (sekitar 16 km) dari pembangkit harus dievakuasi.`, why: `Angka itu diukur tepat di atas cerobong pembuangan. Itu bukan dosis yang akan diterima warga di sekitar pembangkit. Rekomendasi itu dibuat tanpa memeriksa sepenuhnya apa arti angka tersebut.` }
      ],
      inv: `Petugas negara bagian mengumpulkan angka yang benar-benar diukur di sekitar pembangkit. Tingkat di luar pembangkit jauh lebih rendah. Angka dari helikopter diukur tepat di atas cerobong pembuangan.`,
      adv: {
        c: `Mari lindungi yang paling rentan lebih dulu. Itu jauh lebih sedikit menimbulkan kekacauan daripada memindahkan semua orang.`,
        a: `Kantor pusat NRC merekomendasikan evakuasi. Tidak ada waktu untuk ragu. Kita harus bergerak lebih dulu dan memindahkan seluruh wilayah.`,
        d: `Tingkat terukur di sekitar pembangkit rendah. Secara statistik, risiko kecelakaan lalu lintas selama evakuasi lebih besar.`
      },
      flawWhy: `Karena terburu-buru ingin “bergerak lebih dulu”, Ares tidak pernah memeriksa di mana angka itu diukur. Memindahkan banyak orang berdasarkan premis yang salah berarti evakuasi itu sendiri bisa mencelakai orang.`,
      opt: [
        { l: `Imbau ibu hamil dan anak prasekolah dalam radius 5 mil untuk pergi, dan minta warga dalam radius 10 mil tetap di dalam rumah`, d: `Minta hanya mereka yang paling peka terhadap radiasi untuk menjauh. Minta warga lain tetap di dalam rumah.`,
          ok: `Sekolah-sekolah di dekatnya ditutup, dan tempat penampungan dibuka. Jauh lebih banyak warga daripada yang dicakup imbauan pergi meninggalkan daerah itu atas kemauan sendiri.`,
          ng: `Imbauan tersampaikan, tetapi orang yang tidak dicakupnya juga mulai meninggalkan kota secara serentak. Jalanan macet, dan ketakutan menyebar.` },
        { l: `Perintahkan evakuasi semua orang dalam radius 10 mil`, d: `Ikuti rekomendasi kantor pusat NRC dan pindahkan seluruh wilayah sekaligus.`,
          ok: `Evakuasi berjalan. Tetapi ketika angka di baliknya ternyata salah paham, kepercayaan pada negara bagian goyah.`,
          ng: `Jalanan macet total. Sebagian orang jatuh sakit saat dipindahkan dari rumah sakit dan panti jompo.`,
          tl: `Perintah evakuasi mencakup radius 10 mil. Kemacetan dan kekacauan menyulitkan pemindahan rumah sakit dan panti jompo.` },
        { l: `Nyatakan tidak ada bahaya dan jangan keluarkan imbauan`, d: `Tingkat terukur di sekitar pembangkit rendah. Tunggu dan lihat, agar tidak memicu ketakutan.`,
          ok: `Tidak ada kekacauan besar. Tetapi begitu pelepasan gas diberitakan, tidak ada yang memercayai pengumuman negara bagian.`,
          ng: `Kabar pelepasan gas menyebar lebih dulu, dan warga marah atas diamnya negara bagian.`,
          tl: `Negara bagian tidak mengeluarkan imbauan. Saat pelepasan gas terungkap kemudian, kepercayaan runtuh.` }
      ],
      hist: `Gubernur Thornburgh mengimbau ibu hamil dan anak prasekolah dalam radius 5 mil (sekitar 8 km) dari pembangkit untuk pergi, dan sekolah-sekolah di dekatnya ditutup. Ia meminta warga dalam radius 10 mil tetap di dalam rumah. Imbauan itu hanya mencakup kelompok kecil, tetapi konon jauh lebih dari seratus ribu orang meninggalkan daerah itu atas kemauan sendiri.`,
      lesson: `Sebelum memakai sebuah angka, periksa di mana angka itu diukur dan apa yang diukurnya. Keputusan yang menyasar siapa yang perlu dilindungi bisa melindungi orang lebih baik daripada memindahkan semua orang.`,
      histTl: `Gubernur Thornburgh mengimbau ibu hamil dan anak prasekolah untuk pergi`
    },
    {
      clock: `31 Maret (Sabtu)`,
      title: `Gelembung Hidrogen`,
      sit: `Sebuah gelembung hidrogen besar ditemukan di bagian atas bejana reaktor. Gelembung ini terbentuk saat kelongsong bahan bakar yang terlalu panas bereaksi dengan air. Pada sore hari pertama, hidrogen terbakar di dalam gedung pengungkung, dan tekanan melonjak sesaat. Sebagian pakar NRC khawatir jika oksigen menumpuk di dalam gelembung, gelembung itu bisa meledak. Media gencar memberitakan kekhawatiran ini, dan kecemasan di sekitar pembangkit mencapai puncaknya.`,
      rep: [
        { f: `Insinyur Pembangkit`, t: `Jika kita menyesuaikan tekanan dan aliran air sedikit demi sedikit, kita bisa mengecilkan gelembung.` },
        { f: `Laboratorium Riset Luar`, t: `Ada perhitungan yang menunjukkan bahwa hidrogen yang terlarut dalam air bergabung dengan oksigen, sehingga oksigen kecil kemungkinannya menumpuk di dalam gelembung.` },
        { f: `Perkiraan NRC`, t: `Oksigen di dalam gelembung terus bertambah. Dalam beberapa hari, konsentrasinya akan mencapai tingkat yang bisa meledak.`, why: `Air reaktor mengandung banyak hidrogen terlarut, dan oksigen yang dihasilkan radiasi dengan cepat bergabung dengannya menjadi air lagi. Oksigen tidak mungkin menumpuk di dalam gelembung, dan tidak ada bahaya ledakan. Dalam beberapa hari, NRC sampai pada kesimpulan yang sama.` }
      ],
      inv: `Anda meminta beberapa lembaga riset memeriksa perhitungannya. Oksigen tidak mungkin menumpuk di dalam gelembung. Kesimpulan mereka: hampir tidak ada bahaya ledakan.`,
      adv: {
        c: `Kita harus memindahkan warga untuk berjaga-jaga jika gelembung itu benar-benar meledak.`,
        a: `Kita harus menyingkirkan gelembung itu sekarang. Makin lama kita menunggu, makin besar bahayanya.`,
        d: `Menurut perkiraan, konsentrasi oksigen akan memasuki rentang mudah meledak dalam beberapa hari. Langkah rasionalnya adalah mempercepat persiapan evakuasi.`
      },
      flawWhy: `Perkiraan Laplace melewatkan fakta kimia dasar: hidrogen yang terlarut dalam air bergabung dengan oksigen. Sekalipun hitungannya benar, premis yang salah menghasilkan jawaban yang salah.`,
      opt: [
        { l: `Periksakan perhitungannya dan kecilkan gelembung sedikit demi sedikit`, d: `Bandingkan perhitungan dari beberapa lembaga. Sementara itu, kecilkan gelembung dengan menyesuaikan tekanan secara bertahap. Pertahankan satu pintu informasi.`,
          ok: `Kesimpulan datang: tidak ada bahaya ledakan. Dalam beberapa hari, gelembung menyusut drastis. Pada 1 April, Presiden Carter mengunjungi pembangkit.`,
          ng: `Gelembung menyusut. Tetapi sampai kekhawatiran itu terbantahkan, pemberitaan terus menyebarkan kecemasan.` },
        { l: `Umumkan bahaya ledakan dan siapkan evakuasi dalam radius 20 mil`, d: `Untuk berjaga-jaga, bertindaklah dengan asumsi terburuk.`,
          ok: `Rencana evakuasi sudah siap. Tetapi begitu jelas tidak pernah ada bahaya, pengumuman itu dianggap alarm palsu.`,
          ng: `Setelah pengumuman, banyak orang dalam radius 20 mil mulai bergerak serentak. Kekacauan menyebar.`,
          tl: `Bahaya ledakan hidrogen diumumkan. Evakuasi massal dalam radius 20 mil dimulai, dan kekacauan menyebar.` },
        { l: `Turunkan tekanan dengan cepat dan singkirkan gelembung sekaligus`, d: `Sebelum gelembung membesar, turunkan tekanan secara drastis untuk menyingkirkannya.`,
          ok: `Gelembung mengecil. Tetapi penurunan tekanan yang cepat sempat menaikkan suhu teras.`,
          ng: `Penurunan tekanan yang cepat membuat gelembung mengembang, dan sebagian teras kembali tidak terendam.`,
          tl: `Penurunan tekanan yang cepat membuat gelembung mengembang, dan teras kembali tidak terendam.` }
      ],
      hist: `Harold Denton dari NRC datang ke lokasi, dan informasi dari pembangkit serta pemerintah federal disatukan melalui satu pintu. Perhitungan dari beberapa lembaga menunjukkan tidak ada bahaya gelembung itu meledak. Dalam beberapa hari, gelembung menyusut drastis. Pada 1 April, Presiden Carter mengunjungi pembangkit.`,
      lesson: `Makin menakutkan sebuah perhitungan, makin perlu Anda meminta orang lain memeriksa premisnya. Selama diperiksa, pertahankan satu pintu informasi.`,
      histTl: `Gelembung hidrogen dinyatakan tidak berbahaya meledak. Presiden Carter mengunjungi lokasi.`
    }
  ]
};
