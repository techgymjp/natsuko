window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tylenol = {
  title: `Kasus Peracunan Tylenol`,
  sub: `Keputusan 31 Juta Botol`,
  year: `September sampai November 1982`,
  place: `Kantor Pusat Johnson & Johnson, New Brunswick, New Jersey`,
  role: `Ketua Johnson & Johnson`,
  roleNote: `Di posisi James Burke`,
  meters: [`Keselamatan Konsumen`, `Kepercayaan Publik`, `Kelangsungan Perusahaan`],
  intro: [
    `1982. Obat pereda nyeri Tylenol adalah salah satu obat yang paling banyak dipakai di rumah tangga Amerika.`,
    `Obat itu menguasai lebih dari sepertiga pasarnya dan menjadi tiang keuntungan perusahaan.`,
    `Perusahaan punya dokumen bernama “Our Credo,” ditulis oleh seorang anggota keluarga pendiri. Tanggung jawab pertama yang disebutnya adalah kepada orang yang memakai produknya.`,
    `Anda adalah ketua perusahaan. Kabar yang sulit dipercaya baru saja datang dari wilayah Chicago.`
  ],
  endings: [
    { title: `Kepercayaan Pulih`, text: `Tylenol kembali ke rak toko, dan pelanggan pun kembali. Cara Anda menangani krisis memperdalam kepercayaan publik pada perusahaan.` },
    { title: `Nama yang Tercoreng`, text: `Perusahaan bertahan. Namun konsumen lama mengingat bagaimana Anda ragu-ragu.` },
    { title: `Kepercayaan Runtuh`, text: `Nama Tylenol terus melekat dengan racun sampai akhirnya lenyap.` }
  ],
  epilogue: `Dalam sejarah, selama beberapa hari mulai akhir September 1982, tujuh orang di wilayah Chicago meninggal setelah menelan kapsul Tylenol yang dibubuhi sianida. Perusahaan menarik sekitar 31 juta botol di seluruh negeri, dengan biaya yang dilaporkan sekitar 100 juta dolar. Pada November, Tylenol diluncurkan kembali dalam kemasan baru dengan tiga segel, dan pangsa pasarnya pulih kuat dalam waktu sekitar setahun. Insiden itu menjadikan kemasan anti-rusak sebagai standar industri, dan menyusul undang-undang federal yang melarang perusakan produk. Ketika terjadi kasus perusakan lain pada 1986, perusahaan berhenti menjual kapsul sama sekali. Pelaku peracunan 1982 tidak pernah ditemukan.`,
  turns: [
    {
      clock: `30 September 1982`,
      title: `Laporan Pertama`,
      sit: `Dalam dua hari terakhir, beberapa orang di dekat Chicago meninggal mendadak. Di antaranya seorang anak perempuan 12 tahun dan tiga anggota satu keluarga. Petugas yang menyelidiki kematian itu memperhatikan bahwa setiap korban menelan kapsul Extra-Strength Tylenol. Dilaporkan sianida ditemukan di dalam kapsul. Wartawan tak henti menelepon.`,
      rep: [
        { f: `Humas`, t: `Kapsul yang dipersoalkan tampaknya berasal dari nomor lot yang sama. Stasiun TV di seluruh negeri sudah mulai menyiarkan berita ini.` },
        { f: `Penjualan`, t: `Belum pasti Tylenol yang menyebabkan kematian ini. Kemungkinan besar cuma kebetulan. Ribut soal ini hanya akan merusak penjualan.`, why: `Kapsul berisi sianida sudah ditemukan di botol-botol di dekat korban. Sudah jauh terlambat untuk menjelaskannya sebagai kebetulan.` },
        { f: `Urusan Medis`, t: `Sianida dalam jumlah kecil pun bisa membunuh dalam hitungan menit. Jika orang menelan isi botol di rumah mereka sekarang, korban akan bertambah.` }
      ],
      inv: `Anda memeriksa langsung dengan petugas di Chicago. Kapsul berisi sianida ditemukan di botol yang dipakai korban. Ini bukan kebetulan.`,
      adv: {
        c: `Sekalipun penyebabnya belum diketahui, orang sedang meninggal. Beri tahu semua orang untuk berhenti meminumnya, lalu tarik lot itu.`,
        a: `Kita bergerak lebih dulu. Jika perusahaan mengeluarkan peringatan sendiri, kitalah yang mengendalikan ceritanya.`,
        d: `Obat ini terjual puluhan juta botol setahun. Secara statistik, segelintir kematian bisa saja kebetulan. Kita harus menunggu sampai faktanya pasti.`
      },
      flawWhy: `Laplace menghitung peluang dari total penjualan. Ia melewatkan apa yang membuat kasus ini berbeda: para korban menelan produk yang sama di daerah yang sama.`,
      opt: [
        { l: `Keluarkan peringatan dan tarik lot itu`, d: `Bentuk tim krisis. Minta konsumen berhenti memakai produk, tarik lot yang terdampak, dan cabut iklan TV.`,
          ok: `Perusahaan mengeluarkan peringatannya sendiri dan membuka saluran telepon untuk pertanyaan. Pers melaporkan bahwa perusahaan tidak menyembunyikan apa pun.`,
          ng: `Peringatan sudah disampaikan, tetapi informasinya simpang siur, dan toko-toko di banyak tempat jadi kacau.` },
        { l: `Bungkam sampai faktanya pasti`, d: `Tunggu penyelidikan resmi, dan sementara itu hanya jawab “sedang diselidiki.”`,
          ok: `Penyelidikan berjalan. Namun selama itu botol-botol tetap ada di rak rumah orang.`,
          ng: `Sikap bungkam dianggap tanda perusahaan menyembunyikan sesuatu. Konsumen tetap cemas, dan desas-desus menyebar.`,
          tl: `Perusahaan bungkam, dan botol yang tertinggal di rumah tidak ditarik.` },
        { l: `Umumkan bahwa “produk tidak bermasalah”`, d: `Tegaskan bahwa kendali mutu di pabrik sempurna, dan batasi dampak pada penjualan.`,
          ok: `Penjualan bertahan sebentar. Namun laporan kemudian mengkritik pernyataan itu sebagai terlalu dini.`,
          ng: `Tepat setelah pernyataan itu, korban baru dilaporkan. Ucapan perusahaan kehilangan seluruh kredibilitasnya.`,
          tl: `Perusahaan menyatakan produk aman. Korban baru dilaporkan segera sesudahnya.` }
      ],
      hist: `Burke membentuk tim krisis di dalam perusahaan. Perusahaan meminta konsumen berhenti memakai produk, menarik lot yang terdampak, dan mencabut iklan Tylenol. Perusahaan juga menjawab pertanyaan pers dan pihak berwenang.`,
      lesson: `Saat penyebabnya belum diketahui, tutup dulu jalur yang membuat bahaya menyebar. Ada situasi yang tak memberi Anda kesempatan memastikan dulu dan bertindak kemudian.`,
      histTl: `Mengeluarkan peringatan, menarik lot, dan menghentikan iklan`
    },
    {
      clock: `Awal Oktober 1982`,
      title: `Pabrik atau Toko?`,
      sit: `Korban meninggal mencapai tujuh orang. Semua botol berisi kapsul beracun dijual di toko-toko sekitar Chicago. Pertanyaan terbesarnya: di mana racun itu masuk. Jika terjadi di dalam pabrik, botol di seluruh negeri berbahaya. Jika terjadi setelah botol sampai di toko, ada orang yang membelinya, memasukkan racun, dan mengembalikannya ke rak. Konferensi pers sudah dekat.`,
      rep: [
        { f: `Produksi`, t: `Botol beracun itu mencakup yang dibuat di dua pabrik terpisah, satu di Pennsylvania dan satu di Texas.` },
        { f: `Manajer Pabrik`, t: `Di pabrik kami sama sekali tidak ada sianida. Di konferensi pers, Anda bisa menyatakan tegas bahwa racun masuk di luar pabrik.`, why: `Kenyataannya, sejumlah kecil sianida dipakai di laboratorium kendali mutu di pabrik. Bahan itu dijauhkan dari produksi, tetapi klaim “tidak ada sianida sama sekali” keliru, dan perusahaan kemudian harus meralatnya.` },
        { f: `Penasihat Hukum Luar`, t: `Hindari ucapan yang bisa dianggap mengakui bahwa perusahaan bertanggung jawab. Ada risiko gugatan.` }
      ],
      inv: `Anda menyuruh orang memeriksa catatan persediaan pabrik satu per satu. Laboratorium kendali mutu punya sedikit sianida untuk pengujian. Bahan itu dijauhkan dari area produksi.`,
      adv: {
        c: `Katakan hanya yang kita tahu, dan ralat sendiri jika ada kesalahan. Jika satu kebohongan saja ketahuan, setiap kata kita akan diragukan.`,
        a: `Manajer pabrik bilang sama sekali tidak ada. Nyatakan dengan tegas bahwa pabrik tak ada sangkut pautnya, dan lindungi nama perusahaan.`,
        d: `Untuk meminimalkan risiko gugatan, pilihan rasional adalah bicara lebih sedikit. Kita harus diam sampai penyelidikan selesai.`
      },
      flawWhy: `Ares ingin memakai kata-kata manajer pabrik tanpa memeriksanya. Jika “sama sekali tidak ada” ternyata salah, semua pernyataan lain perusahaan juga akan diragukan.`,
      opt: [
        { l: `Nyatakan bahwa pabrik tak terlibat`, d: `Nyatakan tegas di konferensi pers: “Di pabrik kami sama sekali tidak ada sianida. Racun masuk di luar.”`,
          ok: `Konferensi pers tampak meyakinkan. Namun wartawan ingin melihat bagian dalam pabrik dengan mata sendiri.`,
          ng: `Beberapa hari kemudian diberitakan bahwa laboratorium pabrik punya sianida. Perusahaan dituduh berbohong.`,
          tl: `Perusahaan bilang tak ada sianida di pabriknya. Laporan kemudian mengungkap bahan itu disimpan di lab.` },
        { l: `Ungkap fakta dan ralat sendiri kesalahan`, d: `Buka pabrik bagi penyelidik. Jelaskan bahwa produk dari dua pabrik terlibat, dan umumkan sendiri soal sianida di laboratorium.`,
          ok: `Produk berasal dari pabrik terpisah, dan korban hanya di wilayah Chicago. Penyelidikan mengarah pada perusakan setelah botol sampai di toko. Pers memuji keterbukaan perusahaan.`,
          ng: `Berita soal lab sempat menimbulkan kecurigaan. Namun karena perusahaan yang mengumumkannya lebih dulu, itu tidak berubah menjadi ketidakpercayaan mendalam.` },
        { l: `Diam sampai hasil keluar`, d: `Bersiap menghadapi gugatan dan tekan konferensi pers seminimal mungkin.`,
          ok: `Tak ada kesalahan hukum. Namun pers mulai memberitakan bahwa perusahaan tak tampak batang hidungnya.`,
          ng: `Selama diam, beredar desas-desus bahwa pabriklah yang bersalah.`,
          tl: `Perusahaan menghindari pers, dan desas-desus kecelakaan di pabrik menyebar.` }
      ],
      hist: `Perusahaan bekerja sama dengan penyelidikan. Botol beracun dibuat di pabrik yang berbeda, dan korban terpusat di sekitar Chicago. Ini menunjuk pada seseorang yang merusak botol setelah sampai di toko. Dilaporkan perusahaan meralat pernyataan awalnya dan mengungkapkan sendiri bahwa sebuah laboratorium pabrik punya sedikit sianida.`,
      lesson: `Di tengah krisis, ketepatan lebih penting daripada kecepatan dalam meraih kepercayaan. Saat menemukan kesalahan, ralat sendiri sebelum orang lain menunjukkannya.`,
      histTl: `Membuka pabrik bagi penyelidik dan meralat kesalahannya sendiri`
    },
    {
      clock: `5 Oktober 1982`,
      title: `Penarikan Seluruh Negeri`,
      sit: `Perusakan kemungkinan besar terjadi di toko. Semua korban berada di wilayah Chicago. Namun di California, dilaporkan ada perusakan Tylenol yang tampaknya tiruan. Menarik kapsul dari setiap toko di negeri ini berarti sekitar 31 juta botol dan biaya di kisaran 100 juta dolar. Sebagian pejabat dilaporkan waspada terhadap penarikan nasional, dengan alasan itu akan membuat si peracun merasa menang.`,
      rep: [
        { f: `Keuangan`, t: `Penarikan seluruh negeri akan memangkas besar laba tahunan perusahaan. Jika dibatasi pada satu daerah, kerugiannya hanya sebagian kecil.` },
        { f: `Penghubung Pemerintah`, t: `Penarikan nasional itu reaksi berlebihan. Hampir tak ada kemungkinan hal serupa terjadi di luar Chicago.`, why: `Kasus yang tampaknya tiruan sudah dilaporkan di luar Chicago. Setelah caranya diketahui lewat berita, itu bisa terjadi di toko mana pun.` },
        { f: `Saluran Konsumen`, t: `Telepon membanjir dari seluruh negeri menanyakan apakah botol di rumah aman. Banyak orang ingin menukar kapsulnya dengan tablet.` }
      ],
      inv: `Anda menyuruh orang mengumpulkan laporan dari seluruh negeri. Kasus California tampaknya tiruan, dan caranya sudah diketahui luas lewat berita. Tak ada dasar untuk mengatakan bahwa tempat di luar Chicago aman.`,
      adv: {
        c: `Pihak berwenang pun berhati-hati. Tarik hanya di wilayah Chicago, tempat korban berada, dan teruskan peringatan di tempat lain.`,
        a: `Tarik di seluruh negeri dan janjikan menukar kapsul dengan tablet. Langkah setengah hati akan mengorbankan lebih banyak kepercayaan.`,
        d: `Semua korban berada di wilayah Chicago. Dari segi biaya dan manfaat, penarikan regional paling optimal.`
      },
      flawWhy: `Minerva menganggap mengikuti kehati-hatian pihak berwenang sebagai pilihan cermat. Dengan munculnya peniru, botol yang tertinggal di rumah kini menjadi bahaya terbesar.`,
      opt: [
        { l: `Tarik kapsul di seluruh negeri`, d: `Tarik kapsul Tylenol dari setiap toko di negeri ini. Minta orang menukar kapsul di rumah dengan tablet, tanpa biaya.`,
          ok: `Sekitar 31 juta botol ditarik. Kerugiannya sangat besar, tetapi perusahaan dipandang mengutamakan konsumen.`,
          ng: `Penarikan lebih mahal daripada perkiraan, dan harga saham turun. Meski begitu, konsumen tetap aman.` },
        { l: `Tarik hanya di wilayah Chicago`, d: `Tarik produk dari toko di daerah terdampak, dan teruskan peringatan di tempat lain.`,
          ok: `Kerugian ditekan. Namun konsumen di daerah lain memandang botol di toko mereka dengan cemas.`,
          ng: `Perusakan ditemukan di negara bagian lain. Perusahaan ditanyai dengan tajam mengapa tidak menarik secara nasional.`,
          tl: `Penarikan dibatasi di wilayah Chicago. Perusakan ditemukan di negara bagian lain.` },
        { l: `Tanpa penarikan, andalkan peringatan dan cek`, d: `Tingkatkan pemeriksaan di toko dan minta konsumen memeriksa botolnya dengan teliti.`,
          ok: `Untungnya, tak ada korban baru. Namun sikap perusahaan menuai kritik keras.`,
          ng: `Sebuah botol lolos dari pemeriksaan toko, dan korban baru menyusul.`,
          tl: `Tak ada penarikan, hanya pemeriksaan toko. Korban baru menyusul.` }
      ],
      hist: `Sekitar 5 Oktober, perusahaan memutuskan menarik kapsul Tylenol di seluruh negeri. Penarikan itu dilaporkan mencakup sekitar 31 juta botol dengan biaya sekitar 100 juta dolar. Perusahaan meminta orang menukar kapsul di rumah dengan tablet.`,
      lesson: `Saat menimbang nyawa melawan biaya, bandingkan apa yang akan Anda kehilangan dalam kasus terburuk. Dalam krisis yang bisa memunculkan peniru, daerah tempat bahaya terjadi bukan satu-satunya daerah yang berisiko.`,
      histTl: `Menarik sekitar 31 juta botol kapsul di seluruh negeri`
    },
    {
      clock: `Pertengahan Oktober 1982`,
      title: `Buang Mereknya?`,
      sit: `Penarikan sudah selesai. Namun pangsa pasar Tylenol dilaporkan anjlok dari lebih dari sepertiga menjadi di bawah 10 persen. Banyak orang di dunia periklanan mengatakan nama itu tak akan pernah laku lagi. Apakah Anda memulai lagi dengan nama baru, atau kembali sebagai Tylenol? Si peracun belum tertangkap.`,
      rep: [
        { f: `Biro Iklan`, t: `Nama yang terkait dengan racun tak akan pernah pulih. Anda harus mulai lagi dengan nama baru.`, why: `Riset perusahaan menunjukkan banyak konsumen tidak menyalahkan perusahaan, dan banyak yang berkata akan kembali setelah produknya aman. Nyatanya, Tylenol merebut kembali sebagian besar pangsanya tanpa ganti nama.` },
        { f: `Riset Pasar`, t: `Sebagian besar konsumen memandang perusahaan sebagai korban. Banyak yang berkata akan kembali setelah keamanan ditunjukkan.` },
        { f: `Humas`, t: `Program berita TV meminta sang ketua sendiri tampil.` }
      ],
      inv: `Anda menelaah riset pasar dengan cermat. Banyak mantan pengguna mengatakan akan membeli lagi setelah kemasannya aman.`,
      adv: {
        c: `Mempertahankan nama menunjukkan bahwa kita tidak lari. Anda sendiri sebaiknya tampil di depan publik dan menjelaskan.`,
        a: `Jika nama itu kita buang sekarang, si peracun yang menang. Rebut kembali secara frontal.`,
        d: `Tingkat kesukaan terhadap merek turun tajam. Data lampau menunjukkan nama baru pulih lebih cepat.`
      },
      flawWhy: `Laplace hanya melihat penurunan tingkat kesukaan. Ia melewatkan riset yang menunjukkan konsumen memandang perusahaan sebagai korban, bukan pelaku.`,
      opt: [
        { l: `Pertahankan nama Tylenol, bicara ke publik`, d: `Tampil sendiri di TV dan jelaskan apa yang terjadi serta tindakan perusahaan. Pertahankan nama, dan janjikan ia akan kembali dalam bentuk yang aman.`,
          ok: `Burke tampil di program berita dan berbicara terus terang. Di kalangan konsumen tumbuh perasaan bahwa mereka menunggu kembalinya Tylenol.`,
          ng: `Penampilannya disambut baik, tetapi penjualan tidak langsung pulih.` },
        { l: `Mulai lagi dengan nama baru`, d: `Buang nama yang terikat dengan ingatan akan racun.`,
          ok: `Nama baru diterima tanpa kebingungan. Namun banyak pelanggan lama beralih.`,
          ng: `Tak ada yang mengenal nama baru itu, dan yang tersisa hanyalah kesan bahwa perusahaan ganti nama untuk lari.`,
          tl: `Nama Tylenol dibuang demi merek baru.` },
        { l: `Menghilang sampai kegaduhan reda`, d: `Tunggu pers mendingin, lalu kembali diam-diam seiring waktu.`,
          ok: `Kegaduhan mereda. Namun obat pereda nyeri pesaing sudah memenuhi rak.`,
          ng: `Selagi perusahaan diam, pesaing mengambil pelanggan Tylenol.`,
          tl: `Perusahaan bungkam, dan obat pereda nyeri pesaing menguasai rak.` }
      ],
      hist: `Burke tidak melepas nama Tylenol. Ia tampil di program berita TV dan tempat lain untuk menjelaskan tindakan perusahaan. Riset perusahaan sendiri juga menunjukkan banyak konsumen akan kembali setelah keamanan ditunjukkan.`,
      lesson: `“Semua orang bilang begitu” tidak sama dengan apa yang ditunjukkan data. Sebelum memutuskan, periksa apa yang dikatakan pelanggan sendiri.`,
      histTl: `Mempertahankan nama Tylenol. Sang ketua menjelaskan sendiri di TV.`
    },
    {
      clock: `November 1982`,
      title: `Peluncuran Kembali`,
      sit: `Saatnya Tylenol kembali ke toko. Pertanyaannya, bisakah Anda membawanya kembali dalam bentuk yang tak pernah memungkinkan cara yang sama lagi. Membuat kemasan anti-rusak butuh usaha dan uang. Sementara itu, obat pereda nyeri pesaing telah merebut pangsa.`,
      rep: [
        { f: `Insinyur Kemasan`, t: `Lem tutup kotaknya, bungkus leher botol dengan plastik, dan segel mulutnya dengan aluminium foil. Dengan tiga segel, pembukaan apa pun selalu meninggalkan jejak.` },
        { f: `Penjualan`, t: `Konsumen sudah mulai melupakan insiden itu, bahkan tanpa kemasan baru. Segera kembalikan ke rak dalam bentuk lama, dan penjualan akan pulih.`, why: `Konsumen belum lupa. Banyak yang berkata tidak akan membeli kecuali bisa melihat sendiri bahwa produknya aman.` },
        { f: `Pejabat Pemerintah`, t: `Badan Pengawas Obat dan Makanan (FDA) sedang menyiapkan aturan yang mewajibkan kemasan anti-rusak.` }
      ],
      inv: `Anda menyuruh orang mewawancarai pembeli di toko. Sebagian besar mengingat insiden itu dan berkata tidak akan membeli kecuali kemasannya menunjukkan apakah sudah dibuka.`,
      adv: {
        c: `Jadikan keamanan sesuatu yang bisa dilihat. Tiga segel memakan biaya, tetapi itu jalan tercepat meraih kembali kepercayaan.`,
        a: `Pesaing sedang merebut rak kita. Kita harus kembali dalam bentuk lama secepatnya.`,
        d: `Kita sebaiknya menunggu aturan ditetapkan. Jika seluruh industri menanggung biaya yang sama, kerugian daya saing kita nol.`
      },
      flawWhy: `Ares hanya melihat secepat apa rak bisa direbut kembali. Ia melewatkan apa yang akan hilang dari perusahaan jika cara yang sama dipakai lagi.`,
      opt: [
        { l: `Luncurkan lagi dengan kemasan tiga segel`, d: `Kembali dengan kemasan anti-rusak. Bagikan kupon diskon, dan suruh tim penjualan menjelaskan perubahannya langsung kepada dokter dan apotek.`,
          ok: `Tylenol dalam kemasan barunya kembali ke toko, dan pangsanya pulih kuat dalam waktu sekitar setahun. Kemasan yang menunjukkan apakah sudah dibuka segera menjadi standar industri.`,
          ng: `Kemasannya mahal, dan pemulihan butuh waktu. Meski begitu, pelanggan kembali sedikit demi sedikit.` },
        { l: `Segera kembali dengan kemasan lama`, d: `Utamakan merebut kembali rak.`,
          ok: `Rak cepat direbut kembali. Namun banyak pembeli mengambil botol lalu meletakkannya lagi.`,
          ng: `Perusakan tiruan lain tampaknya menimpa sebuah botol dalam kemasan lama.`,
          tl: `Diluncurkan lagi dengan kemasan lama. Perusakan tiruan lain terjadi.` },
        { l: `Tunggu aturan pemerintah`, d: `Kembali setelah standar industri ada, dalam kemasan yang memenuhinya.`,
          ok: `Produk kembali dalam kemasan yang memenuhi standar. Namun kini setara dengan pesaing, dan keterlambatan memulai terasa berat.`,
          ng: `Selagi Anda menunggu, pesaing mengunci pangsa mereka, dan ruang rak Tylenol menyusut.`,
          tl: `Menunggu aturan menunda peluncuran. Pesaing merebut pangsa pasar.` }
      ],
      hist: `Pada November 1982, perusahaan meluncurkan kembali Tylenol dalam kemasan dengan tiga segel: tutup kotak yang dilem, segel di leher botol, dan segel foil di mulut botol. Perusahaan membagikan kupon diskon, dan tim penjualannya mengunjungi tenaga medis untuk menjelaskan. Pangsanya dilaporkan pulih kuat dalam waktu sekitar setahun.`,
      lesson: `Untuk meraih kembali kepercayaan, membuat keamanan terlihat lebih kuat daripada berkata “ini aman.”`,
      histTl: `Diluncurkan kembali dalam kemasan anti-rusak bersegel tiga`
    }
  ]
};
