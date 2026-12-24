window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.london = {
  title: `Kebakaran Besar London`,
  sub: `Empat hari kobaran api`,
  year: `September 1666`,
  place: `Istana Whitehall, London, Inggris`,
  role: `Raja Inggris`,
  roleNote: `Di posisi Charles II. Anda juga dapat menyerahkan komando pemadaman kepada adik Anda, James, Adipati York.`,
  meters: [`Pembatasan Kerusakan`, `Keselamatan Warga`, `Ketertiban dan Kepercayaan`],
  intro: [
    `September 1666. London baru saja mulai pulih dari Wabah Besar tahun sebelumnya.`,
    `Di dalam tembok tua City, rumah-rumah kayu dan plester berjejal di sepanjang gang sempit. Setelah musim panas yang kering, seluruh kota kering kerontang.`,
    `Inggris sedang berperang dengan Belanda dan Prancis, dan warga London makin curiga pada orang asing.`,
    `Anda adalah Raja Charles II. Pada Minggu, 2 September, datang kabar bahwa kebakaran pecah di bagian timur City.`
  ],
  endings: [
    { title: `Bangkit dari Abu`, text: `Banyak rumah hilang. Namun api berhasil dihentikan, dan rakyat, yang percaya pada kata-kata Raja, mulai bangkit dari puing.` },
    { title: `Ibu Kota dalam Abu`, text: `Api akhirnya padam. Namun kerugiannya sangat besar, dan ketakutan serta amarah rakyat masih membara.` },
    { title: `Kepercayaan yang Hangus`, text: `Api meratakan kota dengan tanah. Yang tersisa di hati para penyintas hanyalah kecurigaan terhadap Raja dan tetangga mereka.` }
  ],
  epilogue: `Dalam sejarah, kebakaran pecah pada dini hari 2 September dan sebagian besar padam sekitar tanggal 6. Kira-kira 13.000 rumah, 87 gereja paroki, dan Katedral St Paul terbakar. Konon sekitar 70.000 orang kehilangan rumah. Kematian yang tercatat sangat sedikit, tetapi kematian orang miskin jarang dituliskan, sehingga jumlah sebenarnya tidak diketahui. Saat kota dibangun kembali, aturan baru mewajibkan rumah dibangun dari bata atau batu. Katedral St Paul dibangun ulang menurut rancangan Christopher Wren.`,
  turns: [
    {
      clock: `Minggu, 2 September, pagi`,
      title: `Api di Pudding Lane`,
      sit: `Sekitar pukul 01.00, api berkobar di toko pembuat roti Thomas Farriner di Pudding Lane, dekat London Bridge. Wali Kota (Lord Mayor), Sir Thomas Bloodworth, datang ke lokasi. Konon ia meremehkan api itu dan enggan merobohkan rumah untuk menahan penyebarannya. Merobohkan rumah bisa berarti harus membayar pemiliknya. Didorong angin timur yang kencang, api menjalar ke gudang-gudang di sepanjang Sungai Thames. Menurut kebiasaan, kebakaran di City adalah urusan Lord Mayor dan para pejabat City.`,
      rep: [
        { f: `Pejabat Dewan Angkatan Laut`, t: `Api sudah menjalar hampir sampai London Bridge. Kecuali rumah-rumah di arah angin dirobohkan untuk memotong jalurnya, api tak akan berhenti.` },
        { f: `Pejabat City`, t: `Lord Mayor bilang tidak seberapa. Serahkan urusan City kepada City, dan api akan padam menjelang siang.`, why: `Lord Mayor Bloodworth dikabarkan meremehkan api itu. Namun di antara rumah-rumah kayu yang kering dan dalam angin timur yang kencang, api sudah terlalu besar untuk dihentikan pompa tangan dan ember.` },
        { f: `Perwira Pasukan Pengawal`, t: `Jika Anda mengirim Pasukan Pengawal, mereka bisa membantu merobohkan rumah. Tetapi itu berarti melangkahi wewenang City.` }
      ],
      inv: `Anda menyuruh seseorang mengamati langit timur dari tempat tinggi di istana. Asap membentang jauh di sepanjang sungai, dan api telah menyebar ke beberapa jalan. Ini tidak tampak seperti api yang akan padam menjelang siang.`,
      adv: {
        c: `Hormati wewenang City, tetapi sebagai Raja, perintahkan rumah-rumah dirobohkan. Bijak untuk menghindari bentrokan dengan City.`,
        a: `Lord Mayor tak bisa diandalkan. Serahkan pemadaman kepada Adipati York dan Pasukan Pengawal sekarang juga.`,
        d: `Para pejabat di lokasi memperkirakan api padam menjelang siang. Tampaknya Kerajaan tak perlu bertindak.`
      },
      flawWhy: `Laplace memakai optimisme para pejabat sebagai perkiraannya tanpa mempertanyakannya. Ia melewatkan kekhususan kebakaran ini: kota berisi rumah kayu kering dan angin kencang.`,
      opt: [
        { l: `Perintahkan robohkan rumah, tawarkan prajurit`, d: `Kirim utusan untuk memerintahkan perobohan rumah atas nama Raja. Tawarkan prajurit untuk membantu, tetapi biarkan komando di tangan Lord Mayor.`,
          ok: `Perintah Raja sampai ke Lord Mayor. Rumah mulai dirobohkan, tetapi tenaganya kurang, dan pekerjaan terlalu lambat.`,
          ng: `Lord Mayor mengeluh bahwa orang tidak mau menurutinya. Perobohan tak mampu mengejar api.` },
        { l: `Serahkan komando kepada Adipati York sekarang`, d: `Kirim Pasukan Pengawal dan suruh mereka merobohkan rumah di jalur api di bawah komando Adipati York. Minta para pejabat City bekerja sama.`,
          ok: `Pasukan Pengawal ikut merobohkan, dan upaya memotong jalur api dimulai sejak hari pertama.`,
          ng: `Pejabat City tak senang dengan campur tangan kerajaan. Komando terbelah dua, dan terjadi kebingungan di lokasi.`,
          tl: `Adipati York memegang komando sejak hari pertama. Pasukan Pengawal mulai merobohkan rumah.` },
        { l: `Serahkan pada City, amati dari istana`, d: `Kebakaran di City adalah urusan City. Tunggu laporan.`,
          ok: `Api masih berkobar lewat tengah hari. Kerajaan baru bertindak setelah api menyebar luas.`,
          ng: `Dalam semalam, api menelan bagian timur City. Orang-orang mulai berbisik, “Apa yang dilakukan Raja?”`,
          tl: `Raja hanya mengamati tindakan City. Api menyebar luas dalam semalam.` }
      ],
      hist: `Charles II mendengar tentang kebakaran dari Samuel Pepys, pejabat Dewan Angkatan Laut yang datang ke istana. Lewat Pepys, Raja memerintahkan Lord Mayor merobohkan rumah untuk menghentikan api dan mengatakan akan mengirim prajurit. Namun pada hari pertama, penanganannya diserahkan kepada Lord Mayor. Konon Lord Mayor mengeluh bahwa orang tidak mau menurutinya, dan perobohan tak mampu mengejar api.`,
      lesson: `Menjaga wilayah wewenang dan preseden bisa memperlambat tanggapan pertama terhadap krisis. Biarkan kecepatan api, bukan garis kewenangan, yang menentukan irama.`,
      histTl: `Memerintahkan Lord Mayor merobohkan rumah, tetapi komando hari pertama diserahkan kepada City`
    },
    {
      clock: `Senin, 3 September`,
      title: `Satu Komando`,
      sit: `Api menyebar semalaman. Minyak, lemak hewan, dan kayu di gudang-gudang sepanjang Thames terbakar, dan angin timur yang kencang membawa percikan api ke barat. Komando Lord Mayor telah runtuh, dan jalan-jalan macet oleh orang yang berusaha mengangkut harta benda. Anda telah memutuskan menyerahkan pemadaman kepada adik Anda, James, Adipati York. Pertanyaannya, bagaimana cara menghentikan api.`,
      rep: [
        { f: `Perwira Pasukan Pengawal`, t: `Jalan-jalan penuh gerobak bermuatan barang. Orang yang seharusnya merobohkan rumah tak bisa sampai ke lokasi.` },
        { f: `Tukang Perahu`, t: `Sungai penuh sesak perahu bermuatan barang warga. Harga sewa perahu melonjak.` },
        { f: `Juru Bicara Pemilik Rumah`, t: `Siapa yang akan membayar rumah yang Anda robohkan? Api akan berhenti sebelum sampai ke sini. Robohkan hanya rumah yang hampir terbakar.`, why: `Api melompati gang-gang sempit. Celah yang dibuat tepat di depan api sering tersusul sebelum perobohan selesai.` }
      ],
      inv: `Anda menyuruh orang memeriksa tempat-tempat yang dirobohkan kemarin. Celah yang dibuat tepat di depan api sudah diseberangi percikan sebelum perobohan selesai.`,
      adv: {
        c: `Merobohkan rumah akan membuat penghuninya membenci kita. Batasi pada rumah yang hampir terbakar saja.`,
        a: `Kita harus menyatukan komando di bawah Adipati York, mengumpulkan pekerja, dan merobohkan rumah sekaligus.`,
        d: `Jalan yang padat menghambat pekerjaan. Jika orang dipindahkan lebih dulu, pekerjaan juga akan lebih cepat.`
      },
      flawWhy: `Minerva mengutamakan menghindari amarah pemilik rumah. Ia melewatkan bahaya bahwa perobohan tak bisa mengimbangi kecepatan api.`,
      opt: [
        { l: `Dirikan pos api, kumpulkan pekerja perobohan`, d: `Di bawah Adipati York, dirikan pos pemadaman di sekeliling kota. Tempatkan pejabat istana dan pejabat di sana, dan tarik pekerja dengan makanan dan upah.`,
          ok: `Adipati York terus berkuda dari pos ke pos. Usaha warga yang tercerai-berai mulai menyatu.`,
          ng: `Pos-pos sudah berdiri, tetapi api begitu ganas sehingga melompati celah demi celah.` },
        { l: `Robohkan hanya rumah yang hampir terbakar`, d: `Hindari membuat pemilik rumah marah dan batasi pekerjaan pada rumah tepat di depan api.`,
          ok: `Keluhan pemilik rumah teredam. Namun api berkali-kali menyeberangi celah sempit.`,
          ng: `Api menyusul sebelum celah selesai dibuat. Rumah yang dirobohkan maupun yang dibiarkan sama-sama terbakar.`,
          tl: `Perobohan ditekan seminimal mungkin, tetapi api melompati celah demi celah.` },
        { l: `Evakuasi dulu, robohkan rumah kemudian`, d: `Gunakan prajurit dan pejabat untuk membersihkan jalan serta membawa orang dan barangnya ke luar tembok.`,
          ok: `Kemacetan di jalan terurai, dan banyak orang lolos dengan selamat. Namun sementara itu, api bergerak lebih jauh ke barat.`,
          ng: `Evakuasi berjalan, tetapi penundaan perobohan membiarkan api makin kuat.`,
          tl: `Evakuasi didahulukan dan perobohan ditunda. Api menyebar lebih jauh ke barat.` }
      ],
      hist: `Pada 3 September, Charles II menyerahkan pemadaman kepada James, Adipati York. Pos-pos pemadaman didirikan di sekeliling kota, dan pekerja dikumpulkan. Konon sang Adipati sendiri berkeliling di lokasi. Meski begitu, api tidak berhenti, dan Royal Exchange terbakar habis hari itu.`,
      lesson: `Saat komando terbelah, satukan dulu. Sistem yang menarik pekerja menggerakkan orang lebih kuat daripada perintah.`,
      histTl: `Adipati York memegang komando pemadaman dan mendirikan pos-pos api`
    },
    {
      clock: `Selasa, 4 September`,
      title: `Mesiu`,
      sit: `Api bergerak ke bagian barat City dan mengancam Katedral St Paul. Merobohkan rumah dengan tangan tidak cukup cepat. Di timur, api mendekati Menara London, tempat tersimpan persediaan mesiu dalam jumlah besar. Di hilir Thames, galangan Angkatan Laut punya pekerja yang tahu cara menangani mesiu.`,
      rep: [
        { f: `Mandor Galangan Angkatan Laut`, t: `Jika kita meledakkan rumah dengan mesiu, kita bisa membuat celah lebar berkali-kali lebih cepat daripada merobohkannya dengan tangan.` },
        { f: `Garnisun Menara London`, t: `Jika api mencapai gudang mesiu Menara, seluruh daerah sekitarnya akan hancur berkeping-keping.` },
        { f: `Anggota Dewan City`, t: `Meledakkan rumah akan menghancurkan rumah yang bahkan tidak terbakar. Biaya ganti ruginya akan luar biasa besar. Teruskan merobohkan dengan tangan, dan api akan segera berhenti.`, why: `Hari itu api makin ganas di barat City, dan malamnya Katedral St Paul terbakar. Merobohkan rumah dengan tangan tak lagi mampu mengimbangi kecepatan api.` }
      ],
      inv: `Anda menyuruh pekerja galangan meledakkan satu rumah sebagai percobaan. Celah yang perlu setengah hari untuk dibersihkan dengan tangan terbuka sekaligus.`,
      adv: {
        c: `Kita mungkin sudah tak bisa menghentikan api. Kerahkan seluruh tenaga untuk mengeluarkan warga.`,
        a: `Pakai mesiu. Jika daerah sekitar Menara kita ledakkan lebih dulu, gudang mesiu juga terlindungi.`,
        d: `Jika biaya peledakan dan ganti rugi dihitung, merobohkan rumah dengan tangan memberi kerugian lebih kecil.`
      },
      flawWhy: `Laplace hanya membandingkan biaya ganti rugi yang terlihat. Ia tidak menghitung rumah yang akan terbakar karena perobohan terlambat.`,
      opt: [
        { l: `Ledakkan rumah dengan mesiu Angkatan Laut`, d: `Panggil pekerja dan mesiu dari galangan Angkatan Laut, lalu ledakkan rumah di sekitar Menara London dan di jalur api. Raja dan Adipati York hadir di lokasi.`,
          ok: `Api tak mampu menyeberangi celah lebar hasil ledakan. Menara London selamat.`,
          ng: `Ledakan pertama menghasilkan celah yang terlalu sempit, dan api menyeberanginya. Meski begitu, daerah sekitar Menara bertahan.` },
        { l: `Teruskan merobohkan rumah dengan tangan`, d: `Tetap dengan cara yang ada, supaya rumah yang tidak terbakar tidak dihancurkan.`,
          ok: `Perobohan berlanjut, tetapi nyaris tak bisa mengimbangi api.`,
          ng: `Api menyusul sebelum perobohan selesai, dan celah demi celah ditembus.`,
          tl: `Mesiu tidak dipakai, dan perobohan dengan tangan berlanjut. Api terus menyebar ke barat.` },
        { l: `Tinggalkan kota, bawa warga ke luar tembok`, d: `Menyerah menghentikan api dan gunakan prajurit serta pejabat untuk memandu evakuasi.`,
          ok: `Banyak orang lolos dengan selamat. Namun tanpa ada yang menghentikannya, api merasuk jauh ke dalam kota.`,
          ng: `Barisan pengungsi kacau, dan sementara itu api mencapai pinggiran barat.`,
          tl: `Pemadaman ditinggalkan demi evakuasi semata. Api menyebar melampaui City.` }
      ],
      hist: `Sekitar masa ini, peledakan dengan mesiu mulai digunakan. Di sekitar Menara London, pekerja galangan Angkatan Laut meledakkan rumah dan menyelamatkan gudang mesiu. Konon Charles II dan Adipati York turun ke lokasi, ikut mengoper ember, dan menyemangati para pekerja. Malam itu Katedral St Paul terbakar. Lalu angin timur mereda, dan celah pemisah api mulai menahan kobaran.`,
      lesson: `Jika Anda hanya membandingkan kerugian yang terlihat, Anda melewatkan kerugian akibat berdiam diri. Timbanglah sakitnya meruntuhkan dan sakitnya terbakar pada neraca yang sama.`,
      histTl: `Meledakkan rumah dengan mesiu Angkatan Laut untuk membuat celah pemisah api`
    },
    {
      clock: `Rabu, 5 September`,
      title: `Orang-Orang di Padang`,
      sit: `Api mulai melemah. Namun puluhan ribu orang yang kehilangan rumah berjejal di Moorfields, tepat di utara tembok, dan di ladang-ladang yang lebih utara di Islington dan Highgate. Tenda dan makanan tidak cukup. Oven roti dan pasar juga terbakar. Malam musim gugur terasa dingin.`,
      rep: [
        { f: `Hakim Perdamaian`, t: `Jika kita mendatangkan makanan dari desa dan kota sekitar, kita bisa membuka pasar di luar tembok.` },
        { f: `Pendeta Paroki`, t: `Gereja-gereja yang selamat menawarkan diri untuk menyimpan barang warga.` },
        { f: `Perwira Pasukan Pengawal`, t: `Kerumunan di padang hampir rusuh. Satu-satunya cara meredam mereka adalah mengepungnya dengan prajurit.`, why: `Sebagian besar orang di padang hanya berjuang menjaga barang mereka dan berdesakan. Ada ketakutan dan kemarahan, tetapi sebagian besar timbul karena tak ada makanan dan tempat tidur.` }
      ],
      inv: `Anda mengirim orang ke padang untuk melihat keadaan. Orang-orang duduk di tanah, kelelahan. Mereka gelisah karena tak punya makanan dan tempat tidur.`,
      adv: {
        c: `Yang kurang bagi mereka adalah makanan. Datangkan roti dari daerah sekitar dan buka pasar.`,
        a: `Kerumunan yang bingung bisa memicu bencana berikutnya. Tempatkan prajurit dulu dan jaga ketertiban.`,
        d: `Gudang kerajaan cukup untuk beberapa hari. Membagikannya langsung adalah cara tercepat menyampaikan makanan.`
      },
      opt: [
        { l: `Buka pasar di sekitar, datangkan roti`, d: `Suruh daerah sekitar mengirim roti, dan buka pasar sementara di luar tembok. Perintahkan kota-kota lain menampung tunawisma dan mengizinkan mereka bekerja di bidangnya.`,
          ok: `Roti datang dari pedesaan, dan antrean terbentuk di pasar. Wajah orang-orang tampak sedikit tenang.`,
          ng: `Makanan tiba, tetapi sistem pembagiannya kewalahan, dan orang berebut di padang.` },
        { l: `Buka gudang kerajaan, bagikan makanan`, d: `Suruh pejabat membagikan makanan dari gudang istana kepada orang-orang di padang.`,
          ok: `Orang berterima kasih atas makanan dari Raja. Namun jumlahnya terbatas dan tak akan tahan lama.`,
          ng: `Kerumunan menyerbu tempat pembagian, dan orang terluka. Kemarahan atas kekurangan tetap ada.`,
          tl: `Kerajaan membagikan makanan langsung, tetapi tidak cukup, dan terjadi kekacauan.` },
        { l: `Kepung kerumunan di padang dengan prajurit`, d: `Untuk mencegah kerusuhan, lingkari padang dengan prajurit dan batasi keluar-masuk orang.`,
          ok: `Tak ada kerusuhan. Namun di padang yang tak kebagian makanan, orang makin lemah.`,
          ng: `Kemarahan orang yang dikepung prajurit meluap, dan perkelahian pecah di sana-sini.`,
          tl: `Tunawisma dipagari prajurit. Kemarahan dan penyakit menyebar.` }
      ],
      hist: `Raja memerintahkan daerah-daerah sekitar mengirim roti dan membuka pasar di luar tembok. Ia juga mengizinkan warga menyimpan barang di gereja dan bangunan lain. Ia meminta kota-kota lain menampung tunawisma dan mengizinkan mereka bekerja di bidangnya. Meski begitu, banyak orang lama tinggal di padang atau di gubuk darurat.`,
      lesson: `Saat orang dalam jumlah besar membutuhkan, penuhi dulu yang kurang sebelum mencoba mengendalikan mereka. Sebagian besar kemarahan lahir dari kekurangan.`,
      histTl: `Mendatangkan roti dari pedesaan dan membuka pasar sementara`
    },
    {
      clock: `Rabu, 5 September hingga Kamis, 6 September`,
      title: `Desas-desus`,
      sit: `Api hampir padam. Namun desas-desus menyebar di kota: “Orang Prancis dan Belanda yang membakar.” “Ini komplotan Katolik.” Orang asing diserang massa di jalan, dan sebagian konon nyaris terbunuh. Anda hendak berangkat ke Moorfields, tempat para tunawisma berkumpul.`,
      rep: [
        { f: `Hakim Perdamaian Westminster`, t: `Orang asing diserang massa. Para pejabat menahan sebagian dari mereka demi keselamatan.` },
        { f: `Kapten Milisi`, t: `Pasti ada komplotan orang asing yang menyalakan api. Jika kita tangkap semua orang asing sekaligus, kita bisa mencegah kebakaran berikutnya.`, why: `Tidak ditemukan bukti pembakaran. Penyelidikan Parlemen kemudian juga tidak menemukan bukti komplotan. Kebakaran diyakini bermula secara tidak sengaja di toko roti.` },
        { f: `Kedutaan Asing`, t: `Para pedagang kami mengurung diri di rumah, gemetar ketakutan. Kami memohon perlindungan Raja.` }
      ],
      inv: `Anda menyuruh orang memeriksa interogasi terhadap mereka yang ditangkap karena dicurigai membakar. Dalam setiap kasus tidak ada bukti. Semuanya nyaris diserahkan kepada massa.`,
      adv: {
        c: `Raja sendiri harus berdiri di hadapan rakyat dan mengatakan tak ada komplotan. Lindungi orang asing yang diserang.`,
        a: `Tangkap semua orang asing sekaligus. Jika ada pelakunya, itu akan mencegah kebakaran berikutnya.`,
        d: `Desas-desus cenderung mereda dalam beberapa hari jika dibiarkan. Jika Raja bertindak, desas-desus justru makin berbobot.`
      },
      flawWhy: `Ares memperlakukan kata “pasti” dari kapten milisi seolah-olah itu bukti. Menangkap orang tak bersalah hanya akan memberi desas-desus cap resmi.`,
      opt: [
        { l: `Temui tunawisma, tegaskan tak ada komplotan`, d: `Di Moorfields, katakan kepada kerumunan bahwa kebakaran adalah kehendak Tuhan dan bukan komplotan. Janjikan perlindungan Raja, dan lindungi orang asing yang diserang.`,
          ok: `Kata-kata Raja melunakkan suasana kerumunan. Serangan terhadap orang asing perlahan mereda.`,
          ng: `Kata-kata Raja didengar, tetapi desas-desus tidak hilang. Omongan soal komplotan berlanjut bertahun-tahun.` },
        { l: `Tangkap semua orang asing sekaligus`, d: `Untuk menjaring pembakar, tahan dan interogasi orang asing di kota.`,
          ok: `Kerumunan tenang sementara. Namun orang tak bersalah dijebloskan ke penjara, dan hubungan dengan negara asing mendingin.`,
          ng: `Penangkapan memberi desas-desus cap resmi, dan serangan di jalan justru bertambah.`,
          tl: `Semua orang asing ditahan sekaligus. Orang tak bersalah dipenjara.` },
        { l: `Abaikan desas-desus, tunggu reda sendiri`, d: `Raja tetap diam dan berfokus pada pemadaman serta pasokan makanan.`,
          ok: `Desas-desus perlahan memudar. Namun luka orang asing yang diserang tetap membekas.`,
          ng: `Diamnya Raja dianggap “menyembunyikan sesuatu,” dan desas-desus makin membesar.`,
          tl: `Raja tetap diam. Serangan terhadap orang asing berlanjut.` }
      ],
      hist: `Pada 5 September, Charles II dikabarkan berbicara kepada para tunawisma di Moorfields dan mengatakan bahwa kebakaran itu kehendak Tuhan, bukan komplotan. Sebagian orang asing yang diserang ditahan para pejabat demi perlindungan mereka. Meski begitu, teori komplotan terus hidup. Robert Hubert, pembuat jam asal Prancis, mengaku menyalakan api dan digantung. Belakangan diketahui bahwa ia bahkan belum tiba di London saat api berkobar.`,
      lesson: `Sesudah krisis, orang menjerit mencari kambing hitam. Jangan beri nama pada kemarahan yang tak punya bukti. Itu juga tugas pemimpin.`,
      histTl: `Berbicara kepada tunawisma di Moorfields dan membantah teori komplotan`
    }
  ]
};
