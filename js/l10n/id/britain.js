window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.britain = {
  title: `Pertempuran Britania`,
  sub: `Pertahankan Langit Britania`,
  year: `Mei sampai September 1940`,
  place: `Markas Komando Pesawat Tempur, Bentley Priory, Inggris`,
  role: `Panglima Komando Pesawat Tempur RAF`,
  roleNote: `Di posisi Marsekal Udara Kepala Hugh Dowding`,
  meters: [`Pesawat Tempur dan Pilot`, `Jaringan Pertahanan Udara`, `Kepercayaan Pemerintah dan Publik`],
  intro: [
    `Mei 1940. Pasukan Jerman menyerbu Belanda, Belgia, dan Prancis sekaligus.`,
    `Langit Britania dijaga oleh Komando Pesawat Tempur RAF. Panglimanya telah memegang jabatan itu sekitar empat tahun dan membangun sistem yang memandu pesawat tempur lewat radar dan telepon.`,
    `Namun pesawat tempur tidak cukup. Spitfire dan Hurricane baru datang hanya sedikit demi sedikit.`,
    `Anda adalah Panglima Komando Pesawat Tempur. Panggilan menghadiri rapat Kabinet Perang baru saja tiba.`
  ],
  endings: [
    { title: `Langit Bertahan`, text: `Luftwaffe tak mampu merebut langit Britania. Pesawat dan pilot yang Anda selamatkan menutup jalan bagi invasi.` },
    { title: `Pertahanan yang Tipis`, text: `Langit Britania berhasil dipertahankan, nyaris saja. Namun Komando Pesawat Tempur terluka parah, dan kepercayaan pemerintah goyah.` },
    { title: `Langit Jatuh`, text: `Komando Pesawat Tempur telah menghabiskan kekuatannya. Langit Britania jatuh ke tangan Luftwaffe.` }
  ],
  epilogue: `Dalam sejarah, Luftwaffe tak pernah menguasai langit Britania, dan pada 17 September Hitler menunda invasi ke Britania tanpa batas waktu. Pada Agustus, Perdana Menteri Churchill memuji para pilot tempur: “Belum pernah dalam sejarah konflik manusia begitu banyak orang berutang begitu besar kepada begitu sedikit orang.” Dowding meninggalkan komandonya pada November, tetapi kelak diakui sebagai orang yang memenangkan pertempuran itu.`,
  turns: [
    {
      clock: `15 Mei 1940`,
      title: `Prancis Minta Lebih`,
      sit: `Pada 10 Mei, pasukan Jerman menyerang di barat. Tank Jerman menembus hutan Ardennes dan mendobrak pertahanan Prancis. Pada tanggal 15, Perdana Menteri Prancis Paul Reynaud menelepon Perdana Menteri Churchill dan berkata, “Kami sudah kalah.” Prancis meminta Britania mengirim jauh lebih banyak pesawat tempur. Banyak Hurricane sudah hilang di Benua. Kabinet Perang cenderung menyetujui.`,
      rep: [
        { f: `Operasi Komando Pesawat Tempur`, t: `Pertahanan dalam negeri diperkirakan memerlukan 52 skuadron. Kita kini tinggal setara 36.` },
        { f: `Perwira Penghubung AD Prancis`, t: `Dengan 10 skuadron tempur lagi, kami bisa menghentikan terobosan Jerman.`, why: `Tank Jerman sudah menembus jauh ke dalam garis Prancis dan menuju Selat Inggris. Pesawat tempur tak bisa menghentikan terobosan di darat. Prancis menyerah pada Juni. Banyak pesawat tempur yang berperang di Benua tak pernah kembali. Mereka ditembak jatuh atau ditinggalkan saat mundur.` },
        { f: `Kementerian Luar Negeri`, t: `Jika kita menolak membantu sekarang, aliansi dengan Prancis mungkin tak bertahan.` }
      ],
      inv: `Anda mengumpulkan laporan dari garis depan. Tank Jerman sudah menyeberangi Meuse dan menuju Selat Inggris. Berapa pun skuadron tempur yang dikirim, terobosan di darat tampaknya tak bisa dihentikan.`,
      adv: {
        c: `Jika pertahanan dalam negeri dilemahkan, negeri ini berikutnya. Tunjukkan angkanya dan hentikan pengiriman skuadron lagi.`,
        a: `Jika Prancis jatuh, kita berikutnya. Kerahkan semuanya di sana dan hentikan mereka di Benua.`,
        d: `Mengirim setengah dari permintaan menjaga kerugian harapan tetap rendah bagi aliansi maupun pertahanan dalam negeri.`
      },
      flawWhy: `Ares bergantung pada laporan bahwa mengirim pesawat tempur bisa menghentikan terobosan. Pertempuran di darat sebenarnya sudah hampir diputuskan.`,
      opt: [
        { l: `Kirim 10 skuadron yang diminta Prancis`, d: `Jangan tinggalkan sekutu. Kerahkan segalanya di Benua.`,
          ok: `Prancis berterima kasih. Namun skuadron-skuadron itu hilang satu demi satu di Benua, dan pertahanan dalam negeri jelas menipis.`,
          ng: `Skuadron-skuadron itu lenyap bersama pangkalannya dalam kekacauan penarikan mundur. Keruntuhan Prancis tak berhenti.`,
          tl: `Britania mengirim 10 skuadron tempur lagi ke Prancis. Sebagian besar hilang di Benua.` },
        { l: `Tulis angkanya, minta pengiriman dihentikan`, d: `Tuliskan berapa skuadron yang dibutuhkan pertahanan dalam negeri dan berapa yang tersisa. Tunjukkan garis yang jika dilewati pertahanan akan runtuh. Jangan kirim Spitfire ke Prancis.`,
          ok: `Kabinet Perang mengurangi. Banyak pesawat tempur yang mendukung Prancis akan terbang menyeberangi Selat dari pangkalan di Inggris.`,
          ng: `Arus pengiriman dikurangi, tetapi Prancis geram, dan tersisa sedikit gesekan dengan Perdana Menteri.` },
        { l: `Kirim setengah dari permintaan Prancis`, d: `Jaga muka terhadap sekutu sambil menahan sebagian pertahanan di rumah.`,
          ok: `Prancis menerimanya dengan berat hati. Sebagian skuadron berhasil pulang selama penarikan mundur.`,
          ng: `Skuadron-skuadron itu tak bisa menyelamatkan Prancis, dan banyak yang tak pernah kembali. Pertahanan dalam negeri juga melemah.`,
          tl: `Britania mengirim 5 skuadron tempur lagi. Prancis tak terselamatkan, dan pertahanan dalam negeri melemah.` }
      ],
      hist: `Pada 15 Mei, Dowding menghadiri Kabinet Perang dan menentang pengiriman pesawat tempur tambahan. Keesokan harinya, tanggal 16, ia menulis kepada Kementerian Udara. Pertahanan dalam negeri dinilai memerlukan 52 skuadron, tulisnya, dan ia tinggal setara 36. Jika lebih banyak dikirim, ia memperingatkan, pertahanan negeri akan hilang. Sesudah itu, pesawat baru yang dikirim ke Prancis berkurang, dan tak ada Spitfire yang dikirim ke Benua.`,
      lesson: `Pisahkan keinginan menolong sekutu dari garis yang harus Anda pertahankan. Saat Anda menunjukkan dengan angka di mana semuanya akan patah, perdebatan menjauh dari emosi.`,
      histTl: `Menulis kepada Kementerian Udara menentang tambahan pesawat tempur untuk Prancis`
    },
    {
      clock: `Pertengahan Juli 1940`,
      title: `Jaring Tak Terlihat`,
      sit: `Prancis menyerah pada Juni. Pada Juli, Luftwaffe mulai menyerang konvoi yang melintasi Selat Inggris. Stasiun radar bernama Chain Home berjajar di pantai selatan. Mereka bisa mendeteksi formasi lebih dari 100 km jauhnya, tetapi pembacaan ketinggian dan jumlahnya tidak pasti. Laporan mengalir ke markas di Bentley Priory, dipilah di atas peta, lalu diteruskan ke ruang kendali grup dan sektor. Setelah pesawat musuh melewati pantai, Korps Pengamat melacaknya dengan mata dan telinga. Angkatan Laut ingin pesawat tempur selalu berjaga di atas konvoi.`,
      rep: [
        { f: `Stasiun Radar`, t: `Kami bisa melihat pesawat musuh membentuk formasi di atas pantai Prancis. Itu memberi kita waktu menerbangkan pesawat tempur.` },
        { f: `Angkatan Laut`, t: `Jaga pesawat tempur di atas konvoi sepanjang hari, dan musuh tak bisa menyentuhnya. Bahan bakar dan pilot Anda pasti cukup untuk itu.`, why: `Patroli tanpa henti menguras bahan bakar, pesawat, dan terutama pilot. Pilot Komando Pesawat Tempur terbatas. Musuh juga bisa menunggu patroli kehabisan bahan bakar dan pulang.` },
        { f: `Markas Grup No. 11`, t: `Jika bertempur di atas Selat, pilot kita yang tertembak akan jatuh ke laut. Penyelamatan laut kita masih lemah.` }
      ],
      inv: `Anda memeriksa daftar pilot dan jam terbang. Jika patroli tanpa henti terus berjalan, banyak skuadron akan kehabisan tenaga dalam waktu kurang dari sebulan. Pilot baru yang datang belum terlatih penuh.`,
      adv: {
        c: `Pilot muda yang hilang di atas Selat tak tergantikan. Percayai radar dan terbangkan mereka hanya saat perlu.`,
        a: `Sekarang musuh keluar ke atas Selat, inilah saatnya menghantam mereka dengan kekuatan besar.`,
        d: `Dengan patroli tanpa henti, peluang bertemu musuh di atas konvoi mendekati 100%.`
      },
      flawWhy: `Laplace hanya memaksimalkan peluang bertemu musuh. Ia mengabaikan bahan bakar, pesawat, dan kelelahan pilot, hal-hal yang terkikis sedikit demi sedikit setiap hari.`,
      opt: [
        { l: `Terus patroli tetap di atas konvoi`, d: `Terbangkan pesawat tempur secara bergiliran agar langit di atas konvoi tak pernah kosong.`,
          ok: `Kerugian konvoi menurun, dan Angkatan Laut puas. Namun kelelahan pilot menumpuk dengan jelas.`,
          ng: `Musuh menyerang di celah antar patroli. Konvoi terkena, dan Anda ditinggali pilot yang kelelahan.`,
          tl: `Komando Pesawat Tempur memulai patroli tetap di atas konvoi. Pilot segera kehabisan tenaga.` },
        { l: `Andalkan radar, terbang hanya saat perlu`, d: `Beri konvoi hanya sedikit pesawat tempur. Lepas landas setelah radar menemukan musuh, dan hemat kekuatan utama.`,
          ok: `Dipandu radio dari ruang kendali, pesawat tempur berkali-kali muncul di depan formasi musuh. Kekuatan utama terhemat.`,
          ng: `Sebagian konvoi menderita kerugian berat, dan Angkatan Laut memprotes bahwa “RAF telah meninggalkan kapal-kapal.”` },
        { l: `Hadang musuh di Selat dengan formasi besar`, d: `Saat musuh keluar ke atas Selat, hantam dengan kekuatan utama sekaligus.`,
          ok: `Anda memukul musuh di atas Selat. Namun banyak pilot Anda yang tertembak tak pernah kembali dari laut.`,
          ng: `Pesawat tempur musuh sudah menunggu. Anda kehilangan banyak pesawat dan pilot di atas Selat.`,
          tl: `Formasi besar RAF mencari pertempuran menentukan di atas Selat. Banyak pilot hilang di laut.` }
      ],
      hist: `Dowding menolak mengerahkan kekuatan utamanya untuk menjaga konvoi di Selat. Radar, Korps Pengamat, ruang operasi markas, dan pengendali sektor semuanya terhubung lewat telepon dan radio. Jaringan ini kelak dikenal sebagai “Sistem Dowding.” Pesawat tempur lepas landas hanya setelah posisi musuh diketahui, sehingga kekuatan terbatas bisa menjaga langit yang luas.`,
      lesson: `Pertahanan yang pasti bertemu musuh mengikis Anda sedikit demi sedikit setiap hari. Jika Anda punya cara menemukan musuh, simpan tenaga untuk saat dibutuhkan.`,
      histTl: `Menghemat kekuatan utama dengan pencegatan lewat radar dan kendali darat`
    },
    {
      clock: `Pertengahan Agustus 1940`,
      title: `Jebakan Angka`,
      sit: `Pada Agustus, Luftwaffe meningkatkan serangan ke pangkalan udara dan stasiun radar di selatan. Setiap malam, skuadron mengirimkan klaim tembakan jatuh. Jika dijumlahkan, Luftwaffe seharusnya sudah menderita kerugian sangat besar. Grup No. 11, yang menjaga tenggara, kelelahan. Sementara itu, Grup No. 13, yang menjaga Inggris utara dan Skotlandia, menjalani hari-hari yang cukup tenang.`,
      rep: [
        { f: `Markas Grup No. 11`, t: `Pertempurannya terlalu berat. Kami ingin menukar skuadron yang lelah dengan skuadron dari daerah tenang.` },
        { f: `Intelijen`, t: `Jika klaim dijumlahkan, kekuatan Luftwaffe tinggal sedikit. Mereka tak mampu menyerang utara. Semua skuadron utara bisa kita kirim ke selatan.`, why: `Dalam pertempuran udara, beberapa pilot sering mengklaim pesawat musuh yang sama. Kedua pihak menghitung jauh lebih banyak tembakan jatuh daripada yang sebenarnya terjadi. Pada 15 Agustus, Luftwaffe menyerang Inggris timur laut dari pangkalan di Norwegia dan Denmark.` },
        { f: `Pertahanan Udara Utara`, t: `Di seberang Laut Utara, ada juga satuan Luftwaffe di Norwegia dan Denmark.` }
      ],
      inv: `Anda membandingkan klaim dengan jumlah bangkai pesawat musuh yang ditemukan di darat. Bangkai yang ditemukan jauh lebih sedikit daripada klaim. Klaim itu sangat mungkin terlalu tinggi.`,
      adv: {
        c: `Pilot muda di selatan sudah di batasnya. Turunkan skuadron dari utara yang tenang dan biarkan mereka beristirahat.`,
        a: `Musuh sudah lemah. Perbanyak sorti dan selesaikan dalam satu pukulan.`,
        d: `Membandingkan klaim dengan bangkai, klaimnya mungkin beberapa kali lipat terlalu tinggi. Angkanya harus kita diskon.`
      },
      flawWhy: `Minerva begitu memikirkan pilot di selatan sehingga menelan mentah-mentah laporan bahwa “musuh tak mampu menyerang utara.” Laporan itu dibangun di atas klaim yang dibesar-besarkan.`,
      opt: [
        { l: `Kirim semua skuadron utara ke selatan`, d: `Tarik kekuatan dari utara yang tenang dan kumpulkan di Grup No. 11.`,
          ok: `Skuadron selatan bisa bernapas. Namun langit utara kosong, dan Anda hanya beruntung musuh tidak datang.`,
          ng: `Pada 15 Agustus, pengebom dari Norwegia dan Denmark menghantam pabrik dan pangkalan di timur laut yang pertahanannya tipis.`,
          tl: `Skuadron utara dipindahkan ke selatan. Pada 15 Agustus, timur laut yang lemah pertahanannya dibom.` },
        { l: `Jaga utara, gilir skuadron`, d: `Tinggalkan kekuatan tetap di setiap wilayah. Kirim skuadron lelah ke utara dan bawa skuadron utara ke selatan. Diskon klaim tembakan jatuh.`,
          ok: `Pada 15 Agustus, pengebom Luftwaffe datang dari Norwegia dan Denmark ke timur laut. Skuadron utara sudah menunggu, dan musuh berbalik setelah menderita kerugian berat.`,
          ng: `Pertahanan utara berhasil, tetapi Grup No. 11 di selatan makin kelelahan.` },
        { l: `Percayai klaim, serang lebih gencar di selatan`, d: `Musuh sudah lemah. Perbanyak sorti dan selesaikan dalam satu pukulan.`,
          ok: `Anda memperbanyak sorti dan melukai musuh. Namun keesokan harinya, formasi musuh datang lagi dalam jumlah yang sama.`,
          ng: `Kekuatan musuh tidak berkurang. Pilot yang terbang sorti demi sorti hilang satu per satu.`,
          tl: `Percaya pada klaim, RAF memperbanyak sorti. Musuh tak terkikis, dan perang berubah menjadi adu daya tahan.` }
      ],
      hist: `Dowding menahan sebagian kekuatan di utara dan menukar skuadron lelah dengan skuadron dari daerah tenang. Pada 15 Agustus, Luftwaffe menyerang Inggris timur laut dari pangkalan di Norwegia dan Denmark. Mereka disambut di udara dan menderita kerugian berat. Sepanjang sisa pertempuran, Luftwaffe tak pernah lagi melancarkan serangan besar siang hari ke utara. Kedua pihak sama-sama mengklaim jauh lebih banyak tembakan jatuh daripada kenyataan.`,
      lesson: `Makin sebuah angka menyenangkan hati, makin perlu dicek dengan angka lain. Susun rencana seolah laporan mungkin lebih besar daripada kenyataan.`,
      histTl: `Menjaga utara tetap terlindung dan menghalau serangan 15 Agustus di timur laut`
    },
    {
      clock: `Awal September 1940`,
      title: `Pangkalan Terbakar`,
      sit: `Sejak akhir Agustus, Luftwaffe menghajar pangkalan-pangkalan sektor Grup No. 11. Biggin Hill, Kenley, Hornchurch, dan yang lain dibom berkali-kali, serta ruang operasi dan saluran telepon rusak. Pesawat baru terus keluar dari pabrik, tetapi pilot berpengalaman tidak cukup. Banyak pilot baru tiba di garis depan setelah latihan singkat.`,
      rep: [
        { f: `Markas Grup No. 11`, t: `Pangkalan babak belur, tetapi kami menimbun lubang di landasan dan bekerja dari ruang operasi darurat.` },
        { f: `Personalia Komando Pesawat Tempur`, t: `Makin kurang pengalaman seorang pilot, makin besar kemungkinan ia tertembak dalam beberapa sorti pertamanya.` },
        { f: `Komandan Skuadron Garis Depan`, t: `Pilot baru pun bisa bertempur jika jumlahnya cukup. Persingkat latihan dan kirim semuanya ke selatan sekarang.`, why: `Pada musim panas 1940, pilot baru dengan latihan singkat sering tertembak dalam beberapa sorti pertama. Jumlah tanpa pengalaman tidak membentuk kekuatan tempur.` }
      ],
      inv: `Anda memeriksa kerugian skuadron demi skuadron. Sebagian besar yang hilang adalah pilot yang baru saja tiba di garis depan. Makin singkat latihannya, makin banyak yang hilang.`,
      adv: {
        c: `Kita tak bisa terus kehilangan anak muda bersama pangkalan. Mundur ke utara Thames dan susun kembali.`,
        a: `Inilah saat penentuan. Kirim semua yang bisa terbang ke selatan, termasuk yang masih dalam latihan.`,
        d: `Membandingkan kerugian dan pengalaman per skuadron, kerugian terendah terjadi saat pilot berpengalaman dipusatkan di garis depan.`
      },
      flawWhy: `Ares mengukur kekuatan hanya dengan jumlah. Pilot tanpa pengalaman mengisi barisan di atas kertas tetapi cepat hilang.`,
      opt: [
        { l: `Persingkat latihan, kirim semua ke selatan`, d: `Kumpulkan semua yang bisa terbang, termasuk pilot yang masih dalam latihan, di front tenggara.`,
          ok: `Skuadron garis depan terisi penuh. Namun kerugian di antara pilot baru terus naik.`,
          ng: `Pilot baru tertembak satu demi satu. Bahkan generasi berikutnya yang seharusnya dilatih ikut hilang.`,
          tl: `Pilot yang masih berlatih dilempar ke garis depan. Kerugian melonjak, dan Komando Pesawat Tempur nyaris runtuh.` },
        { l: `Bagi skuadron tiga tingkat, veteran di depan`, d: `Skuadron penuh pilot berpengalaman menjaga tenggara. Skuadron di daerah lain melatih pilot baru dan mengirim mereka maju setelah siap.`,
          ok: `Skuadron garis depan bertahan. Pada 7 September, Luftwaffe mengalihkan sasaran utamanya ke London, dan pangkalan mendapat waktu untuk pulih.`,
          ng: `Beban pilot berpengalaman makin berat. Meski begitu, garis depan tidak patah.` },
        { l: `Mundur ke pangkalan di utara Thames`, d: `Tinggalkan pangkalan selatan yang babak belur dan susun kembali di utara, yang sulit dijangkau pesawat tempur musuh.`,
          ok: `Pilot sempat beristirahat. Namun di tenggara, kini butuh waktu lebih lama untuk mencapai pengebom musuh.`,
          ng: `Pangkalan dan stasiun radar di tenggara dibom nyaris tanpa pertahanan.`,
          tl: `Grup No. 11 mundur ke utara Thames. Langit dan pangkalan tenggara diserahkan kepada Luftwaffe.` }
      ],
      hist: `Pada awal September, Dowding membuat skema yang membagi skuadron menjadi tiga tingkat: A, B, dan C. Skuadron A menjaga front tenggara. Skuadron C melatih pilot baru di daerah yang lebih tenang, dan pilot berpengalamannya dikirim ke garis depan. Pada 7 September, Luftwaffe mengalihkan sasaran utamanya ke London. Warga London membayar mahal, tetapi pangkalan Grup No. 11 mendapat waktu untuk pulih.`,
      lesson: `Saat orang kurang, jangan terlalu memikirkan cara mengisi jumlah; pikirkan di mana menempatkan yang berpengalaman.`,
      histTl: `Membagi skuadron menjadi A, B, dan C serta menempatkan pilot berpengalaman di depan`
    },
    {
      clock: `Pertengahan September 1940`,
      title: `Sayap Besar`,
      sit: `Pengeboman London telah dimulai. Wakil Marsekal Udara Keith Park dari Grup No. 11 dengan cepat menerbangkan formasi kecil berisi satu atau dua skuadron untuk menghantam musuh sebelum bom jatuh. Wakil Marsekal Udara Trafford Leigh-Mallory dari Grup No. 12, tepat di utara, membentuk formasi besar berisi tiga sampai lima skuadron di Duxford, “Sayap Besar” (Big Wing). Ia berpendapat pukulan besar harus diberikan sekaligus. Sayap Besar butuh waktu untuk berkumpul, dan saat Grup No. 11 memintanya menjaga pangkalan mereka, ia kadang tiba terlambat. Pertikaian kedua perwira itu sudah sampai ke Kementerian Udara. Laporan terus berdatangan bahwa Jerman menyiapkan invasi di pelabuhan-pelabuhan Selat.`,
      rep: [
        { f: `Markas Grup No. 11`, t: `Musuh bisa mencapai London dari pantai Prancis dalam waktu singkat. Tak ada waktu membentuk formasi besar.` },
        { f: `Markas Grup No. 12`, t: `Sayap Besar menembak jatuh pesawat musuh beberapa kali lipat lebih banyak daripada formasi kecil.`, why: `Klaim Sayap Besar sangat rawan membengkak, karena banyak pilot melaporkan mengenai pesawat musuh yang sama. Penelitian kemudian menemukan hasil nyatanya jauh lebih kecil daripada klaim.` },
        { f: `Kementerian Udara`, t: `Sebagian orang di Kementerian mengatakan Panglima membiarkan pertikaian kedua perwira itu berlarut-larut.` }
      ],
      inv: `Anda membandingkan laporan tempur Sayap Besar dengan bangkai pesawat musuh. Banyak tembakan jatuh yang diklaim tak bisa dipastikan. Sayap Besar butuh waktu lama untuk berkumpul, dan sering baru menjumpai musuh dalam perjalanan pulang setelah bom dijatuhkan.`,
      adv: {
        c: `Cara Grup No. 11 sedang menahan garis depan. Anda harus menyatakan jelas bahwa tugas Sayap Besar adalah menjaga tempat yang diminta Grup No. 11.`,
        a: `Kepalan besar memukul paling keras. Alihkan Grup No. 11 ke formasi besar juga.`,
        d: `Kedua cara menunjukkan hasil. Sebelum ada data untuk membandingkannya, pilihan rasional adalah tidak mengubah apa pun.`
      },
      flawWhy: `Laplace memperlakukan “menunggu data” sebagai netral. Padahal tidak memutuskan juga sebuah keputusan, dan pertikaian itu terus merusak kerja sama di garis depan.`,
      opt: [
        { l: `Terapkan Sayap Besar di mana-mana`, d: `Semua pesawat tempur, termasuk Grup No. 11, membentuk formasi besar sebelum bertempur.`,
          ok: `Formasi besar melukai musuh. Namun selagi mereka berkumpul, bom sudah dijatuhkan.`,
          ng: `Sebelum formasi besar terkumpul, pengebom musuh menghantam London dan pangkalan lalu terbang pulang.`,
          tl: `Komando Pesawat Tempur beralih sepenuhnya ke formasi besar. Pencegatan terlambat, dan pengebom mencapai London tanpa hambatan.` },
        { l: `Panggil keduanya, tetapkan peran dengan jelas`, d: `Formasi kecil Grup No. 11 memimpin pencegatan. Sayap Besar Grup No. 12 menjaga pangkalan dan London utara saat diminta Grup No. 11. Keluarkan sebagai perintah tertulis.`,
          ok: `Grup No. 12 mulai menjaga langit di atas pangkalan Grup No. 11. Pada 15 September, kedua grup bekerja sama menghadapi musuh di atas London.`,
          ng: `Leigh-Mallory menaati perintah, tetapi tidak senang. Kritik terhadap Panglima di Kementerian Udara menguat.`,
          tl: `Panglima menetapkan peran kedua grup lewat perintah. Kerja sama membaik, dan pertikaian mereda.` },
        { l: `Biarkan masing-masing dengan caranya`, d: `Tiap komandan grup mengenal frontnya sendiri. Biarkan masing-masing bertempur dengan caranya.`,
          ok: `Pada 15 September, Grup No. 11 menghadang musuh dengan formasi kecil demi formasi kecil, dan sore harinya Sayap Besar Duxford juga muncul di atas London. Luftwaffe kehilangan sekitar 60 pesawat, dan menjadi jelas bahwa mereka tak bisa merebut langit Britania.`,
          ng: `Pertempuran 15 September dimenangkan. Namun pertikaian terus membara, dan Kementerian Udara mulai meragukan kepemimpinan Panglima.` }
      ],
      hist: `Dowding tidak turun tangan dengan tegas untuk menyelesaikan pertikaian itu. Pada 15 September, Luftwaffe melancarkan dua serangan besar siang hari ke London. Formasi kecil Grup No. 11 menghadang mereka berkali-kali, dan Sayap Besar Duxford ikut bergabung. Saat itu, Britania mengumumkan 185 tembakan jatuh, tetapi kerugian nyata Jerman sekitar 60 pesawat. Meski begitu, jelas bahwa Luftwaffe tak bisa merebut langit Britania. Hari itu kini diperingati sebagai “Hari Pertempuran Britania.” Pertikaian berlanjut, dan Dowding meninggalkan komandonya pada November. Park juga meninggalkan Grup No. 11 pada Desember.`,
      lesson: `Jika Anda menyelesaikan pertikaian bawahan dengan “serahkan pada garis depan,” organisasi akan terluka sekalipun Anda menang. Menetapkan peran adalah tugas komandan.`,
      histTl: `Memenangkan pertempuran udara besar di atas London pada 15 September`
    }
  ]
};
