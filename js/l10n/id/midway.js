window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.midway = {
  title: "Pertempuran Midway",
  sub: "Pagi yang Menentukan",
  year: "Juni 1942",
  place: "Pasifik Utara, anjungan kapal induk Akagi",
  role: "Panglima Armada Udara Pertama",
  roleNote: "Di posisi Laksamana Madya Chuichi Nagumo",
  meters: ["Kekuatan kapal induk", "Tujuan misi", "Pengetahuan tentang musuh"],
  intro: [
    "Juni 1942. Enam bulan setelah Pearl Harbor, Angkatan Laut Kekaisaran Jepang unggul di Pasifik.",
    "Armada Gabungan menyusun rencana merebut Pulau Midway. Tujuannya memancing kapal induk Amerika keluar dan menghancurkannya.",
    "Kido Butai, pasukan pemukul beranggotakan empat kapal induk, harus menghantam pangkalan di pulau itu sekaligus menghantam kapal induk Amerika yang muncul. Ia mengemban dua tujuan sekaligus.",
    "Anda Panglima Armada Udara Pertama. Anda berdiri di anjungan kapal bendera Akagi. Semua waktu adalah waktu setempat."
  ],
  endings: [
    { title: "Kekuatan Terjaga", text: "Tujuan misi tidak tercapai. Namun Anda membawa pulang sebagian besar kapal induk dan awak udara veteran. Perang berlanjut." },
    { title: "Imbang yang Mahal", text: "Anda menderita kerugian berat, tetapi juga memukul Amerika dengan keras. Meski begitu, para veteran yang hilang tidak akan mudah digantikan." },
    { title: "Armada Kapal Induk Hancur", text: "Armada kapal induk menerima pukulan telak. Sejak hari ini, arah perang Pasifik mulai berbalik." }
  ],
  epilogue: "Dalam sejarah, Angkatan Laut Jepang kehilangan empat kapal induk (Akagi, Kaga, Soryu, Hiryu), satu kapal penjelajah berat, serta banyak awak udara dan mekanik veteran. Amerika kehilangan kapal induk Yorktown dan satu kapal perusak. Setelah pertempuran ini, inisiatif dalam Perang Pasifik berpindah ke Amerika Serikat.",
  turns: [
    {
      clock: "4 Juni, 04.30",
      title: "Jaring Pencarian",
      sit: "Anda memimpin empat kapal induk (Akagi, Kaga, Hiryu, Soryu) untuk menyerang Midway. Gelombang serangan pertama sebanyak 108 pesawat mulai lepas landas. Markas Armada Gabungan yakin tidak ada kapal induk Amerika di dekat Midway. Rencananya mengirim satu pesawat pencari di masing-masing dari tujuh jalur pencarian. Namun pesawat apung No. 4 kapal penjelajah berat Tone tertunda karena katapel rusak.",
      rep: [
        { f: "Markas Armada Gabungan", t: "Armada kapal induk Amerika berada dekat Pearl Harbor dan diperkirakan akan keluar setelah serangan ke Midway.", why: "Amerika telah memecahkan sandi angkatan laut Jepang, JN-25, dan mengetahui garis besar rencananya. Tiga kapal induk Amerika (Enterprise, Hornet, Yorktown) sudah menunggu di timur laut Midway." },
        { f: "Perwira Staf Udara", t: "Setiap pesawat yang kita pakai untuk pencarian berarti berkurang satu untuk serangan ke Midway." },
        { f: "Penjelajah berat Tone", t: "Pesawat apung No. 4 tertunda sekitar 30 menit karena gangguan katapel." }
      ],
      inv: "Anda meminta lalu lintas radio musuh diperiksa. Lalu lintasnya lebih ramai dari biasanya di sekitar Midway dan ke arah timur laut.",
      adv: {
        c: "Jaring pencarian terlalu tipis. Meski daya pukul berkurang, kita harus memastikan tidak ada kapal induk musuh.",
        a: "Markas bilang tidak ada kapal induk musuh. Kita harus mengerahkan semuanya untuk menyerang.",
        d: "Rencana yang berlaku telah dioptimalkan dari operasi sebelumnya. Biaya kekacauan akibat mengubahnya lebih besar."
      },
      flawWhy: "Ares memperlakukan keyakinan markas bahwa “tidak ada kapal induk musuh” sebagai fakta yang sudah pasti.",
      opt: [
        { l: "Kirim tujuh pesawat pencari sesuai rencana", d: "Satu pesawat per jalur. Tunggu penundaan pesawat No. 4 Tone.", ok: "Pesawat pencari berangkat di jalur masing-masing. Jaringnya tipis, tetapi daya pukul Anda utuh.", ng: "Jaring pencarian tipis, dan sektor yang ditugaskan kepada pesawat No. 4 Tone yang tertunda dibiarkan kosong." },
        { l: "Kirim dua gelombang untuk merapatkan jaring", d: "Ambil beberapa pesawat dari pasukan pemukul dan kirim gelombang pencari kedua belakangan. Pastikan tidak ada kapal induk musuh.", ok: "Gelombang kedua lebih awal menangkap tanda-tanda armada Amerika di timur laut.", ng: "Jaringnya lebih rapat, tetapi awan tebal menunda penampakan. Meski begitu, Anda mempersempit di mana musuh tidak berada.", tl: "Pencarian dua tahap menemukan armada Amerika lebih awal" },
        { l: "Pangkas pencarian, tambah daya serang", d: "Anggap tidak ada kapal induk musuh dan lemparkan semuanya ke Midway.", ok: "Pukulan terhadap pangkalan Midway lebih berat. Namun laut di sekitar Anda tak terawasi.", ng: "Pesawat serang Amerika muncul dari celah dalam pencarian.", tl: "Pencarian yang lebih kecil membuat armada Amerika sangat terlambat ditemukan" }
      ],
      hist: "Nagumo mengirim tujuh pesawat pencari sesuai rencana. Pesawat No. 4 Tone lepas landas sekitar 30 menit terlambat. Armada kapal induk Amerika berada di sektornya.",
      lesson: "Jika Anda menyusun rencana dengan anggapan “musuh seharusnya tidak ada di sana”, sertakan cara untuk lebih dulu menyadari bila anggapan itu salah.",
      histTl: "Tujuh pesawat pencari dikirim. Pesawat No. 4 Tone terlambat sekitar 30 menit"
    },
    {
      clock: "4 Juni, 07.00",
      title: "Perlu Serangan Kedua",
      sit: "Letnan Joichi Tomonaga, pemimpin serangan ke Midway, mengirim sinyal: “Perlu serangan kedua.” Landasan di pulau itu masih bisa dipakai. Pesawat Amerika dari pulau itu terus menyerang. Di geladak Anda, pesawat serang bersenjata torpedo dan bom penembus lapis baja bersiaga seandainya kapal induk musuh muncul.",
      rep: [
        { f: "Lt. Tomonaga, pemimpin serangan", t: "“Perlu serangan kedua.”" },
        { f: "Pengintai", t: "Pesawat torpedo dan pembom Amerika dari Midway menyerang armada berulang kali. Sejauh ini belum ada yang kena." },
        { f: "Pesawat pencari", t: "“Sejauh ini tidak ada musuh terlihat di jalur mana pun.”", why: "“Tidak terlihat” bukan berarti “tidak ada”. Saat ini, pesawat No. 4 Tone yang terlambat berangkat belum mencapai ujung sektornya." }
      ],
      inv: "Anda memeriksa posisi tiap pesawat pencari. Pesawat No. 4 Tone belum mencapai ujung jalur pencariannya. Timur laut memang belum dilihat.",
      adv: {
        c: "Kita jangan membongkar persenjataan antikapal sebelum pencarian selesai. Itu kartu as kita jika kapal induk musuh muncul.",
        a: "Serangan tak akan berhenti sampai kita menuntaskan pangkalan di pulau. Ganti senjata sekarang dan luncurkan serangan kedua.",
        d: "Saat ketidakpastian tinggi, membagi kekuatan adalah pilihan yang sehat menurut nilai harapan."
      },
      flawWhy: "Laplace menerapkan aturan umum bahwa “membagi mengurangi risiko”. Namun dalam perang kapal induk, serangan setengah ukuran tidak memberi pukulan menentukan pada sasaran mana pun.",
      opt: [
        { l: "Persenjatai ulang dengan bom darat", d: "Utamakan serangan kedua ke pangkalan Midway. Penggantian senjata akan makan waktu lebih dari satu jam.", ok: "Penggantian senjata dimulai di hanggar. Di bawah geladak, bom dan torpedo berserakan di mana-mana.", ng: "Seiring pekerjaan berlanjut, kekacauan mulai menjalar di kapal-kapal." },
        { l: "Pertahankan senjata antikapal", d: "Tetap waspada terhadap kapal induk musuh sampai hasil pencarian masuk.", ok: "Saat kabar armada musuh datang, pasukan pemukul siap diluncurkan seketika.", ng: "Serangan dari pulau berlanjut, tetapi pasukan pemukul antikapal Anda masih ada.", tl: "Senjata antikapal dipertahankan. Siap bertindak begitu kapal induk musuh ditemukan" },
        { l: "Ganti setengah saja dengan bom darat", d: "Siapkan setengah-setengah untuk tiap kemungkinan.", ok: "Anda bersiap untuk keduanya, tetapi tiap kelompok serang terlalu kecil untuk berarti.", ng: "Di tengah kekacauan kerja, kedua kelompok serang lama tak bisa diluncurkan.", tl: "Kekuatan dibagi dua, dan tak satu pun serangan cukup kuat" }
      ],
      hist: "Sekitar pukul 07.15, Nagumo memerintahkan pesawat serang cadangan dipersenjatai ulang dengan bom darat.",
      lesson: "Bedakan “tidak ditemukan” dari “tidak ada”. Selalu ketahui tempat mana yang belum selesai Anda cari.",
      histTl: "Memerintahkan pesawat cadangan dipersenjatai ulang dengan bom darat"
    },
    {
      clock: "4 Juni, 07.40",
      title: "Sepuluh Kapal Musuh",
      sit: "Di tengah penggantian senjata, laporan masuk dari pesawat No. 4 Tone: “Melihat apa yang tampak seperti sepuluh kapal musuh.” Jenis kapalnya tidak diketahui. Ada kapal induk atau tidak? Pekerjaan baru setengah jalan. Hanggar berantakan penuh torpedo yang dilepas dan bom darat.",
      rep: [
        { f: "Pesawat No. 4 Tone", t: "“Melihat apa yang tampak seperti sepuluh kapal musuh. Arah 10 derajat dari Midway, 240 mil.”" },
        { f: "Perwira Staf Udara", t: "Sulit dipercaya armada sepuluh kapal berlayar tanpa kapal induk." },
        { f: "Perwira Komunikasi", t: "Itu pasti pasukan permukaan berisi penjelajah dan perusak. Kalau ada kapal induk, mereka pasti melaporkannya lebih dulu.", why: "Pesawat pencari kesulitan mengenali jenis kapal. Sekitar 40 menit kemudian, laporannya dikoreksi menjadi “satu kapal yang tampak seperti kapal induk”. Kenyataannya ada tiga kapal induk." }
      ],
      inv: "Anda memerintahkan pesawat No. 4 Tone: “Pastikan jenis kapal dan pertahankan kontak.” Waktu terus berjalan selagi Anda menunggu balasan.",
      adv: {
        c: "Kita harus bertindak seolah ada kapal induk. Jika salah, kita hanya kehilangan waktu. Jika benar, kita menyelamatkan armada.",
        a: "Kita jangan goyah oleh pasukan permukaan yang jenisnya saja tidak kita tahu. Hantam pulau sesuai rencana.",
        d: "Keputusan dengan informasi terlalu sedikit berpeluang besar salah. Langkah rasionalnya menunggu informasi lebih banyak."
      },
      flawWhy: "Laplace tidak memasukkan biaya menunggu ke dalam perhitungan. Selagi kita menunggu, pesawat serang Amerika sedang menuju kemari.",
      opt: [
        { l: "Hentikan dan kembali ke senjata antikapal", d: "Bersiap untuk kemungkinan terburuk, yaitu ada kapal induk. Pasang kembali torpedo yang dilepas.", ok: "Pemuatan ulang untuk serangan antikapal dimulai. Persiapan Anda kini menghadapi kemungkinan terburuk.", ng: "Perubahan perintah membuat hanggar makin kacau. Bom darat yang dilepas tergeletak begitu saja di geladak." },
        { l: "Lanjutkan ganti senjata, utamakan Midway", d: "Urus pasukan tak dikenal itu nanti.", ok: "Persiapan serangan Midway berlanjut. Namun armada di timur laut masih belum dikenali.", ng: "Anda melewatkan armada musuh berkapal induk, dan pasukan pemukul Anda hanya bermuatan bom darat.", tl: "Mengabaikan laporan armada musuh dan mengutamakan serangan ulang ke Midway" },
        { l: "Tunggu sampai jenis kapal diketahui", d: "Mengubah perintah berulang kali berdasarkan info tak pasti hanya menambah kekacauan. Tunggu konfirmasi.", ok: "Sekitar 40 menit kemudian datang laporan: “satu kapal yang tampak seperti kapal induk”. Namun pekerjaan sempat terhenti.", ng: "Pekerjaan berhenti selagi Anda menunggu, dan tak satu persiapan pun maju.", tl: "Menunggu jenis kapal dipastikan. Pekerjaan terhenti 40 menit" }
      ],
      hist: "Sekitar pukul 07.45, Nagumo menghentikan penggantian senjata dan memerintahkan persiapan serangan antikapal. Sekitar pukul 08.20, pesawat No. 4 Tone melaporkan: “Musuh disertai apa yang tampak seperti kapal induk di posisi belakang.”",
      lesson: "Saat informasi tidak lengkap, bersiaplah untuk kemungkinan yang paling mahal bila Anda salah. Menunggu juga punya biaya.",
      histTl: "Penggantian senjata dihentikan. Tak lama kemudian: “satu kapal yang tampak seperti kapal induk”"
    },
    {
      clock: "4 Juni, 08.30",
      title: "Sekarang, atau Saat Siap?",
      sit: "Tak diragukan lagi kapal induk Amerika ada di luar sana. Di atas kepala, pasukan serang yang kembali dari Midway berputar-putar, hampir kehabisan bahan bakar. Pesawat Amerika dari pulau masih menyerang, dan pesawat tempur penjaga armada kehabisan bahan bakar dan amunisi. Sinyal datang dari Laksamana Muda Tamon Yamaguchi di Hiryu: “Disarankan segera meluncurkan pasukan serang.”",
      sitIf: [
        "Persiapan Anda membuahkan hasil. Pasukan serang bersenjata antikapal berjajar di geladak. Namun di atas kepala, pasukan serang yang kembali dari Midway berputar-putar, hampir kehabisan bahan bakar. Pesawat Amerika dari pulau masih menyerang. Sinyal datang dari Laksamana Muda Tamon Yamaguchi di Hiryu: “Disarankan segera meluncurkan pasukan serang.”"
      ],
      rep: [
        { f: "Laks. Muda Tamon Yamaguchi (Hiryu)", t: "“Disarankan segera meluncurkan pasukan serang.”" },
        { f: "Perwira Udara", t: "Yang bisa kita luncurkan sekarang hanya sebagian pembom tukik. Kawalan tempur hampir tak bisa diberikan. Pendaratan pesawat yang kembali akan tertunda, dan sebagian akan jatuh ke laut saat bahan bakarnya habis." },
        { f: "Perwira Navigasi", t: "Sekalipun kapal induk Amerika meluncurkan serangan, itu masih dua jam lagi.", why: "Kapal induk Amerika sudah meluncurkan pesawatnya. Kelompok serang dari Hornet dan Enterprise sudah lepas landas sejak sedikit lewat pukul 07.00." }
      ],
      inv: "Anda memerintahkan pengintai dan tim penyadap radio meningkatkan pengawasan. Beberapa transmisi pesawat Amerika masuk. Sangat mungkin kapal induk Amerika sudah meluncurkan pesawatnya.",
      adv: {
        c: "Serangan tanpa kawalan bisa musnah, persis seperti pesawat Amerika pagi ini. Daratkan pesawat dulu, lalu hantam sekaligus dengan kekuatan penuh.",
        a: "Laksamana Yamaguchi benar. Kalau menunggu susunan sempurna, merekalah yang memukul lebih dulu.",
        d: "Perwira Navigasi memperkirakan serangan musuh masih dua jam lagi. Langkah terbaik adalah menjauh dan menata ulang."
      },
      flawWhy: "Laplace memasukkan perkiraan Perwira Navigasi langsung ke dalam perhitungan. Ia tidak pernah memeriksa variabel terpenting: apakah musuh sudah meluncurkan pesawatnya.",
      opt: [
        { l: "Daratkan pesawat, lalu serang penuh", d: "Daratkan pasukan serang di atas dan susun serangan yang layak dengan kawalan tempur.", ok: "Pendaratan selesai, dan persiapan serangan berlanjut. Anda berbelok ke utara untuk mendekati kapal induk Amerika.", ng: "Sedikit lewat pukul 10.20, pembom tukik Amerika muncul dari celah awan. Akagi, Kaga, dan Soryu dihantam satu demi satu dan dilalap api." },
        { l: "Luncurkan yang ada, sekarang juga", d: "Rebut inisiatif meski kawalan sedikit. Terima bahwa sebagian pesawat yang kembali akan jatuh ke laut.", ok: "Pasukan serang yang tidak lengkap lepas landas. Kini ada peluang memukul kapal induk Amerika.", ng: "Pasukan serang kecil dihentikan pesawat tempur Amerika. Di geladak, awak sibuk mendaratkan pesawat, dan armada tak terlindung.", tl: "Segera meluncurkan serangan tanpa kawalan" },
        { l: "Mundur ke utara dan susun ulang", d: "Jauhi musuh dan beli waktu untuk mendaratkan pesawat serta menata ulang.", ok: "Gelombang Amerika pertama menghantam laut kosong. Namun jadwal Midway berantakan parah.", ng: "Mundurnya terlambat. Pembom tukik Amerika menangkap armada di tengah pendaratan.", tl: "Menarik armada ke utara, dan jadwal operasi runtuh" }
      ],
      hist: "Nagumo memilih mendaratkan pesawatnya dulu lalu menyerang setelah siap. Sedikit lewat pukul 10.20, pembom tukik Amerika menyerang Akagi, Kaga, dan Soryu, dan ketiganya terbakar dalam hitungan menit. Peristiwa ini dikenal sebagai “Lima Menit yang Menentukan”, tetapi penelitian terbaru menolak klaim bahwa pasukan serang hampir diluncurkan. Jalan mana pun yang ia pilih, peluangnya mungkin tipis.",
      lesson: "Ada situasi yang punya alasan baik di kedua sisi. Yang penting saat itu bukan hasilnya, melainkan apakah Anda bisa menjelaskan apa yang Anda andaikan dan apa yang Anda dahulukan.",
      histTl: "Akagi, Kaga, dan Soryu dihantam pembom tukik dan terbakar"
    },
    {
      clock: "4 Juni, 11.00",
      title: "Kapal Induk Terakhir",
      sit: "Akagi, Kaga, dan Soryu terbakar. Hanya Hiryu yang belum rusak. Anda telah memindahkan bendera ke kapal penjelajah ringan Nagara. Laksamana Muda Yamaguchi di Hiryu mengirim sinyal: “Sekarang saya mengambil alih komando operasi udara.”",
      sitIf: [
        "Pembom tukik Amerika telah membakar sebagian kapal induk Anda. Keputusan Anda menjaga kerusakan di bawah korban sejarah, tetapi armada terluka parah. Laksamana Muda Yamaguchi di Hiryu mengirim sinyal: “Sekarang saya mengambil alih komando operasi udara.” Apakah Anda membalas dengan kapal induk yang tersisa, atau mundur?"
      ],
      rep: [
        { f: "Laks. Muda Tamon Yamaguchi", t: "“Sekarang saya mengambil alih komando operasi udara.”" },
        { f: "Pengintaian", t: "Setidaknya satu kapal induk Amerika. Mungkin ada yang lain." },
        { f: "Perwira Staf Armada", t: "Amerika tinggal punya satu kapal induk. Serangan balasan dari Hiryu bisa menyamakan kedudukan.", why: "Ada tiga kapal induk Amerika. Kelompok serang Hiryu merusak parah Yorktown, tetapi Hiryu kemudian hilang oleh serangan dari Enterprise dan Hornet." }
      ],
      inv: "Anda memeriksa keterangan penerbang Amerika yang tertawan. Mereka mengatakan ada tiga kapal induk Amerika.",
      adv: {
        c: "Kerugian lebih lanjut akan membahayakan seluruh perang. Kita harus membawa pulang kapal dan orang yang tersisa.",
        a: "Tinggal satu kapal induk musuh. Jika Hiryu saling pukul dengannya, kita kembali seimbang.",
        d: "Angkatan laut kita unggul dalam keterampilan tempur malam. Mendekat dengan kapal permukaan pada malam hari memberi nilai harapan tertinggi."
      },
      flawWhy: "Ares mengandaikan laporan yang belum dipastikan bahwa “hanya tersisa satu kapal induk musuh”. Dorongan untuk merebut kembali yang hilang juga mengaburkan penilaiannya.",
      opt: [
        { l: "Balas serang dengan Hiryu", d: "Serahkan operasi udara kepada Laksamana Yamaguchi dan balas pukul kapal induk Amerika dengan kapal induk yang tersisa.", ok: "Pasukan serang Hiryu mengenai Yorktown. Namun kapal induk Amerika lainnya utuh, dan Hiryu diburu.", ng: "Pasukan serang Hiryu merusak Yorktown. Namun pada sore hari, Hiryu pun dihantam pembom tukik dan terbakar." },
        { l: "Perintahkan semua kapal mundur", d: "Bawa pulang kapal dan orang yang tersisa.", ok: "Hiryu, banyak kapal lain, dan awak udaranya pulang. Mempertahankan para veteran ini akan sangat berarti dalam pertempuran mendatang.", ng: "Anda dikejar saat mundur, tetapi kekuatan utama lolos.", tl: "Mundur bersama Hiryu. Sebagian besar awak udara veteran selamat" },
        { l: "Cari pertempuran malam dengan kapal permukaan", d: "Dekati kapal induk Amerika pada malam hari dan bertempur jarak dekat.", ok: "Laut malam tak menampakkan armada Amerika. Amerika menjaga jarak dan menghindari pertempuran malam.", ng: "Saat fajar, armada sudah terlalu dekat dan terpapar serangan pesawat Amerika.", tl: "Kapal permukaan menerjang mencari pertempuran malam, tetapi armada Amerika menjauh" }
      ],
      hist: "Dua serangan Hiryu membuat Yorktown rusak parah. Namun sekitar pukul 17.00, Hiryu pun dihantam pembom tukik dan terbakar. Laksamana Muda Yamaguchi tenggelam bersama kapalnya. Sebelum fajar hari berikutnya, Laksamana Isoroku Yamamoto, Panglima Armada Gabungan, membatalkan operasi.",
      lesson: "Keputusan yang bertujuan merebut kembali kerugian cenderung memperbesar kerugian. Pikirkan hanya langkah terbaik berikutnya dari sini.",
      histTl: "Hiryu juga terbakar. Keesokan harinya, Laksamana Yamamoto membatalkan operasi"
    }
  ]
};
